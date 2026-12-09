// The lighthouse in the storm (plans/silencio-finale.md, part 1): after gym 7 the light goes out, the channel south of
// Puerto Rayo opens onto the dark lake (currents sweep you back), the fisherman's hut heals, the generator lights the
// ground floor, Callada runs off with the machine, and the radio call in the future tense ends it back in town.
import { start } from './lib.mjs';

const t = await start('lighthouse');
const medals = ['Brisa', 'Barro', 'Ola', 'Chispa', 'Espina', 'Nube', 'Rayo'];
const party = [['espadon', 90], ['volcasaurio', 90], ['huracan', 90]];
const done = { 'beat:trueno': true };
const lake = ['silencioso16', 'silenciosa17', 'silencioso18', 'silenciosa19', 'silencioso20', 'silenciosa21', 'silencioso22', 'silenciosa23', 'silencioso24', 'silencioso25', 'silenciosa26'];
const beaten = Object.fromEntries(lake.map((id) => [`beat:${id}`, true]));

// The channel is shut by the waves before the light goes out.
await t.fromSave({ map: 'rayo', x: 63, y: 43, dir: 'down', surfing: true, party, medals, flags: {} });
await t.walk('down', 1);
let r = await t.talk('rayo', 63, 43, 'down');
t.check('before, the waves block the channel', r.said.some((x) => x.includes('olas son enormes')) && (await t.pos())[0] === 'rayo', [r.said, await t.pos()]);

// Out of Trueno's house with the medal: the light goes out and Marisol's radio call.
await t.fromSave({ map: 'rayo', x: 45, y: 30, dir: 'down', party, medals, flags: done });
await t.walk('down', 1);
r = await t.play();
let s = await t.save();
t.check('after gym 7 the lighthouse goes out', s.flags.faroApagado && r.said.some((x) => x.includes('Marisol')), r.said);

// Now the channel leads out onto the lake.
await t.fromSave({ map: 'rayo', x: 63, y: 43, dir: 'down', surfing: true, party, medals, flags: { ...done, faroApagado: true } });
await t.walk('down', 1);
await t.play();
t.check('the channel leads to the lake', (await t.pos())[0] === 'lago_faro', await t.pos());

// From the channel you can swim all the way to the lighthouse's door: every band of currents has a calm gap you can
// reach (a current carries you on until something stops it, as in the game).
const way = await t.game(() => {
  const { MAPS, TILES } = window.__game;
  const m = MAPS.lago_faro;
  const D = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const people = new Set((m.npcs ?? []).filter((n) => !n.show).map((n) => n.x + ',' + n.y));
  const free = (x, y) => m.rows[y]?.[x] !== undefined && !TILES[m.rows[y][x]].solid && !people.has(x + ',' + y);
  const swim = (x, y) => free(x, y) || (m.rows[y]?.[x] !== undefined && TILES[m.rows[y][x]].kind === 'water');
  const seen = new Set(['15,1']);
  const q = [[15, 1]];
  while (q.length) {
    const [x, y] = q.shift();
    for (const [dx, dy] of Object.values(D)) {
      let [nx, ny] = [x + dx, y + dy];
      if (!swim(nx, ny) || people.has(nx + ',' + ny)) continue;
      for (let c = TILES[m.rows[ny][nx]].current; c; c = TILES[m.rows[ny][nx]].current) {
        const [cx, cy] = D[c];
        if (!swim(nx + cx, ny + cy) || people.has(nx + cx + ',' + (ny + cy))) break;
        [nx, ny] = [nx + cx, ny + cy];
      }
      if (!seen.has(nx + ',' + ny)) (seen.add(nx + ',' + ny), q.push([nx, ny]));
    }
  }
  return ['15,20', '18,37'].filter((d) => !seen.has(d));
});
t.check('from the channel, the hut and the lighthouse can be reached', way.length === 0, way);

// A band of currents sweeps you back to the side; the calm gap lets you through.
await t.fromSave({ map: 'lago_faro', x: 10, y: 3, dir: 'down', surfing: true, repel: 200, party, medals, flags: { ...done, faroApagado: true, ...beaten } });
await t.walk('down', 1);
// The current carries you a tile at a time: wait until you stop.
for (let last = '', i = 0; i < 20; i++) {
  await new Promise((ok) => setTimeout(ok, 400));
  const now = String(await t.pos());
  if (now === last) break;
  last = now;
}
t.check('a current sweeps you off to the side', String(await t.pos()) === 'lago_faro,1,4', await t.pos());

// Halfway, the fisherman lets you rest.
r = await t.talk('choza_faro', 3, 3, 'up');
t.check('the fisherman’s hut heals', r.said.some((x) => x.includes('descansaron')), r.said);

// The ground floor is dark until the generator runs.
const dark = () => t.game(() => window.__game.MAPS.faro1.dark());
await t.fromSave({ map: 'faro1', x: 1, y: 2, dir: 'up', party, medals, flags: { ...done, faroApagado: true, ...beaten } });
const before = await dark();
await t.talk('faro1', 1, 2, 'up');
t.check('the lever starts the generator and the lights come on', before > 0 && (await dark()) === 0, [before, await dark()]);

// The lamp room: Callada sees you, battles, and runs off with the machine; then the lamp.
await t.fromSave({ map: 'faro2', x: 6, y: 4, dir: 'left', party, medals, flags: { ...done, faroApagado: true, faroLuz: true, ...beaten } });
await t.walk('left', 2);
r = await t.play();
s = await t.save();
t.check('Callada battles and runs off with the machine', s.flags['beat:callada2'] && r.said.some((x) => x.includes('se lleva la máquina')), r.said);
r = await t.talk('faro2', 3, 2, 'up');
s = await t.save();
t.check('the lamp lights up and shows the black boat', s.flags.faroEncendido && r.said.some((x) => x.includes('bote negro')), r.said);

// Marisol's radio call (the future), then morning in town: Trueno's thanks.
r = await t.talk('faro1', 7, 2, 'right', { choices: ['pudieron', 'podrán', 'llegarán'] });
s = await t.save();
t.check('a wrong tense on the radio is explained', r.said.some((x) => x.includes('«Pudieron» es pasado')), r.said);
t.check('the boats come home, and Trueno thanks you in town', s.flags.faroTerminado && s.bag.revivir === 3 && (await t.pos())[0] === 'rayo', [s.flags.faroTerminado, s.bag, await t.pos()]);
await t.end();
