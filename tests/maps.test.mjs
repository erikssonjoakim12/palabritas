// Every map, checked without playing (fast, and it catches most mistakes in new maps):
// rows, tiles, doors, exits, connections (both ways, lined up), NPCs (looks, scripts, standing on
// open ground), gates, encounter tables, and that every way out can be reached from every way in
// (ledges are one-way). Run it after adding or changing any map.
import { start } from './lib.mjs';
import { BASE } from '../tools/browser.mjs';

const t = await start('maps');
await t.page.goto(BASE + '/', { waitUntil: 'networkidle0' });
await t.page.waitForFunction(() => window.__game?.MAPS);

const report = await t.game(() => {
  const g = window.__game;
  const { MAPS, TILES, LOOKS, ANIMALS, OBJECTS_ART, SCRIPTS, SPECIES, TRAINERS } = g;
  const D = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const OPP = { up: 'down', down: 'up', left: 'right', right: 'left' };
  const out = {};
  const size = (m) => [m.rows[0].length, m.rows.length];
  const inside = (m, x, y) => x >= 0 && y >= 0 && y < m.rows.length && x < m.rows[0].length;
  const tile = (m, x, y) => (inside(m, x, y) ? m.rows[y][x] : m.border ?? (m.outdoor ? 'T' : ' '));
  const open = (m, x, y) => inside(m, x, y) && TILES[tile(m, x, y)] && !TILES[tile(m, x, y)].solid;
  const water = (m, x, y) => inside(m, x, y) && TILES[tile(m, x, y)]?.kind === 'water';

  /** The tiles along an edge that has a connection, and where each one lands in the other map. */
  function seam(m, dir, conn) {
    const n = MAPS[conn.to];
    const [w, h] = size(m);
    const [w2, h2] = size(n);
    const pairs = [];
    if (dir === 'up' || dir === 'down') {
      for (let x = 0; x < w; x++) pairs.push([[x, dir === 'up' ? 0 : h - 1], [x + conn.offset, dir === 'up' ? h2 - 1 : 0]]);
    } else {
      for (let y = 0; y < h; y++) pairs.push([[dir === 'left' ? 0 : w - 1, y], [dir === 'left' ? w2 - 1 : 0, y + conn.offset]]);
    }
    return pairs;
  }

  for (const m of Object.values(MAPS)) {
    const problems = [];
    const say = (s) => problems.push(s);
    const [w, h] = size(m);
    m.rows.forEach((r, i) => r.length !== w && say(`row ${i} is ${r.length} wide, not ${w}`));
    m.rows.forEach((r, y) => [...r].forEach((ch, x) => !TILES[ch] && say(`unknown tile '${ch}' at ${x},${y}`)));

    // Connections: the other map connects back, and at least part of the edge is walkable on both sides
    // (scenery connections are only for the view: nothing lines up to walk across).
    for (const [dir, conn] of Object.entries(m.connections ?? {})) {
      const n = MAPS[conn.to];
      if (!n) { say(`connection ${dir} to missing map ${conn.to}`); continue; }
      const back = n.connections?.[OPP[dir]];
      if (!back || back.to !== m.id || back.offset !== -conn.offset || !back.scenery !== !conn.scenery) say(`${conn.to} doesn't connect back ${OPP[dir]} with offset ${-conn.offset}`);
      const pairs = seam(m, dir, conn);
      const both = pairs.filter(([[x, y], [x2, y2]]) => open(m, x, y) && open(n, x2, y2));
      const dead = pairs.filter(([[x, y], [x2, y2]]) => open(m, x, y) && inside(n, x2, y2) && !open(n, x2, y2));
      if (conn.scenery) {
        if (both.length) say(`scenery connection ${dir} to ${conn.to}: walkable tiles line up`);
        continue;
      }
      if (!both.length) say(`connection ${dir} to ${conn.to}: no walkable tile lines up`);
      if (dead.length) say(`connection ${dir} to ${conn.to}: open edge tiles face a wall at ${dead.map(([[x, y]]) => `${x},${y}`).join(' ')}`);
    }
    for (const d of m.doors ?? []) {
      const n = MAPS[d.to];
      if (!inside(m, d.x, d.y)) say(`door at ${d.x},${d.y} is outside the map`);
      if (!n) say(`door at ${d.x},${d.y} to missing map ${d.to}`);
      // A door on the water (the lighthouse's channel) lands you on the water: you're swimming.
      else if (!open(n, d.tx, d.ty) && !(water(m, d.x, d.y) && water(n, d.tx, d.ty))) say(`door at ${d.x},${d.y} lands on a wall in ${d.to} (${d.tx},${d.ty})`);
    }
    if (m.exit && (!MAPS[m.exit.to] || !open(MAPS[m.exit.to], m.exit.x, m.exit.y))) say(`exit lands on a wall in ${m.exit.to} (${m.exit.x},${m.exit.y})`);

    // People and objects.
    for (const n of m.npcs ?? []) {
      if (!inside(m, n.x, n.y)) { say(`${n.id} is outside the map`); continue; }
      // People need open ground; objects may sit on tables and counters (the starter balls).
      // Swimmers (the swim body) are in the water and look across it.
      const swims = LOOKS[n.look]?.body === 'swim';
      const free = (x, y) => open(m, x, y) || (swims && TILES[tile(m, x, y)]?.kind === 'water');
      if (n.look && !free(n.x, n.y)) say(`${n.id} stands on a wall (${n.x},${n.y})`);
      if (n.look && !LOOKS[n.look] && !ANIMALS[n.look]) say(`${n.id} has an unknown look '${n.look}'`);
      if (n.object && !OBJECTS_ART[n.object]) say(`${n.id} is an unknown object '${n.object}'`);
      // Objects without a script are decoration (museum pieces); people always have one.
      if ((n.look || n.script) && !SCRIPTS[n.script]) say(`${n.id} has no script '${n.script}'`);
      // You see 4 tiles around you on screen: no trainer may spot you from further than that.
      if (n.sight > 4) say(`${n.id} sees ${n.sight} tiles: more than the 4 you can see around you`);
      if (n.sight) {
        const [dx, dy] = D[n.dir ?? 'down'];
        // Trainers see across water (world.ts checkTrainers), not through walls.
        for (let i = 1; i <= n.sight; i++) if (!free(n.x + dx * i, n.y + dy * i) && !water(m, n.x + dx * i, n.y + dy * i)) say(`${n.id} looks into a wall within its sight (${n.sight})`);
        // Trainers stand on open ground, not in a gap in a wall of trees, where a tree should be (the user).
        let trees = 0;
        for (let y = n.y - 1; y <= n.y + 1; y++) for (let x = n.x - 1; x <= n.x + 1; x++) if ('TtIJY'.includes(tile(m, x, y))) trees++;
        if (m.outdoor && trees >= 5) say(`${n.id} stands in a gap in the trees (${n.x},${n.y}): ${trees} trees around`);
      }
      const tr = TRAINERS[n.id];
      if (tr) for (const [sp] of tr.team) !SPECIES[sp] && say(`trainer ${n.id} has unknown species ${sp}`);
    }
    for (const tr of m.triggers ?? []) !SCRIPTS[tr.script] && say(`trigger at ${tr.x},${tr.y} has no script '${tr.script}'`);
    for (const s of m.signs ?? []) !inside(m, s.x, s.y) && say(`sign at ${s.x},${s.y} is outside the map`);
    for (const gt of m.gates ?? []) {
      for (const [x, y] of [gt.at, gt.aside, ...gt.road]) if (!open(m, x, y)) say(`gate ${gt.id}: ${x},${y} isn't open ground`);
    }
    for (const e of m.encounters?.table ?? []) {
      if (!SPECIES[e.sp]) say(`encounter: unknown species ${e.sp}`);
      if (e.min > e.max) say(`encounter: ${e.sp} min ${e.min} > max ${e.max}`);
    }

    // Ways in and out.
    const arrivals = [];
    for (const o of Object.values(MAPS)) {
      for (const d of o.doors ?? []) if (d.to === m.id) arrivals.push([d.tx, d.ty]);
      if (o.exit?.to === m.id) arrivals.push([o.exit.x, o.exit.y]);
    }
    if (m.id === 'casa') arrivals.push([5, 2]); // a new game starts here
    const exits = [];
    for (const d of m.doors ?? []) exits.push([d.x, d.y]);
    for (const [dir, conn] of Object.entries(m.connections ?? {})) {
      if (!MAPS[conn.to] || conn.scenery) continue;
      for (const [[x, y]] of seam(m, dir, conn)) if (open(m, x, y)) { exits.push([x, y]); arrivals.push([x, y]); }
    }
    if (m.exit) m.rows.forEach((r, y) => [...r].forEach((ch, x) => TILES[ch]?.kind === 'mat' && exits.push([x, y])));

    // NPCs that are always there block their tile (gate guards and item balls come and go; Strength pushes boulders).
    const blocked = new Set((m.npcs ?? []).filter((n) => !n.show && !n.boulder).map((n) => `${n.x},${n.y}`));
    // On a map you swim (the lighthouse's lake), the water is a way through too.
    const swim = !!m.surf;
    const reach = (from) => {
      const seen = new Set([from.join()]);
      const q = [from];
      while (q.length) {
        const [x, y] = q.shift();
        for (const [dir, [dx, dy]] of Object.entries(D)) {
          let [nx, ny] = [x + dx, y + dy];
          if (TILES[tile(m, nx, ny)]?.ledge === dir) [nx, ny] = [nx + dx, ny + dy];
          const free = (x, y) => (open(m, x, y) || (swim && water(m, x, y))) && !blocked.has(`${x},${y}`);
          if (!free(nx, ny)) continue;
          // A current carries you on until the next tile is blocked (world.ts): you only stop where it ends.
          for (let c = TILES[tile(m, nx, ny)]?.current, i = 0; c && i < 99; c = TILES[tile(m, nx, ny)]?.current, i++) {
            const [cx, cy] = D[c];
            if (!free(nx + cx, ny + cy)) break;
            [nx, ny] = [nx + cx, ny + cy];
          }
          const at = `${nx},${ny}`;
          if (seen.has(at)) continue;
          seen.add(at);
          q.push([nx, ny]);
        }
      }
      return seen;
    };
    const anyIn = new Set();
    for (const a of arrivals) {
      if (!open(m, ...a)) continue;
      const r = reach(a);
      r.forEach((k) => anyIn.add(k));
      if (exits.length && !exits.some((e) => r.has(e.join()))) say(`arriving at ${a} you can't reach any way out`);
    }
    if (arrivals.length) for (const e of exits) if (!anyIn.has(e.join())) say(`the way out at ${e} can't be reached from any way in`);
    out[m.id] = problems;
  }

  // The world: each map is placed once (from Pueblo Amanecer), so a loop of connections that doesn't close puts
  // a neighbor somewhere else than its connection says. And no two maps may overlap (except where one has a hole:
  // a space outdoors, art/tiles.ts isHole).
  const L = g.worldLayout();
  const world = [];
  for (const [id, p] of Object.entries(L)) {
    const m = MAPS[id];
    const [w, h] = size(m);
    for (const [dir, conn] of Object.entries(m.connections ?? {})) {
      const q = L[conn.to];
      const [w2, h2] = size(MAPS[conn.to]);
      const want = { up: [p.x - conn.offset, p.y - h2], down: [p.x - conn.offset, p.y + h], left: [p.x - w2, p.y - conn.offset], right: [p.x + w, p.y - conn.offset] }[dir];
      if (q && (q.x !== want[0] || q.y !== want[1])) world.push(`${id} → ${conn.to} (${dir}): the loop doesn't close, it's at ${q.x},${q.y} instead of ${want}`);
    }
    for (const [id2, q] of Object.entries(L)) {
      const [w2, h2] = size(MAPS[id2]);
      if (id >= id2 || !(p.x < q.x + w2 && q.x < p.x + w && p.y < q.y + h2 && q.y < p.y + h)) continue;
      const n = MAPS[id2];
      let both = 0;
      for (let y = Math.max(p.y, q.y); y < Math.min(p.y + h, q.y + h2); y++)
        for (let x = Math.max(p.x, q.x); x < Math.min(p.x + w, q.x + w2); x++) if (m.rows[y - p.y][x - p.x] !== ' ' && n.rows[y - q.y][x - q.x] !== ' ') both++;
      if (both) world.push(`${id} and ${id2} overlap (${both} tiles)`);
    }
  }
  out['(the world)'] = world;
  return out;
});

for (const [id, problems] of Object.entries(report)) t.check(`map ${id}`, problems.length === 0, problems.join('; '));
await t.end();
