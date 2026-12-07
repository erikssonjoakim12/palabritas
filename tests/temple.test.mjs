// The Templo del Jaguar's puzzles (plans/region5-jungle.md): a stone door over each floor's stairs up, opened by the
// legend in the past tense. Wrong answers are explained and crossed out, wrong stones pop back up, so it always ends
// solved. Old saves already above a floor have its door open.
import { start } from './lib.mjs';

const t = await start('temple');
const party = [['volcasaurio', 45], ['huracan', 45]];
const yes = { choose: (opts) => (opts.includes('Sí') ? 'Sí' : undefined) };
// Everyone on the floors already beaten, so nobody steps in.
const beaten = Object.fromEntries(['silenciosa12', 'buscatesoros_leo', 'silencioso13', 'arqueologo_tito', 'silenciosa14', 'silencioso15', 'buscatesoros_vero'].map((id) => [`beat:${id}`, true]));
// A save inside the temple counts the floors below as open (the migration): mark it done so each floor starts shut.
const flags = { ...beaten, temploPuertas: true };

// Floor 1: the carved door. A wrong verb is explained and crossed out; then the right one opens it.
await t.fromSave({ map: 'templo1', x: 2, y: 1, dir: 'left', party, flags });
let r = await t.talk('templo1', 2, 1, 'left', { choices: ['rugió', 'rugía'] });
let s = await t.save();
t.check('a wrong verb on the door is explained', r.said.some((x) => x.includes('«Rugió» cuenta algo que pasó una vez')), r.said);
t.check('…and the right one opens it', s.flags.templo1Abierta, r.said.slice(-2));
await t.walk('left', 1);
t.check('the stairs behind it lead up', (await t.pos())[0] === 'templo2', await t.pos());

// Floor 2: the stones, in the legend's order. A wrong one pops back up; every second miss, the archaeologist helps.
await t.fromSave({ map: 'templo2', x: 8, y: 12, dir: 'up', party, flags });
r = await t.talk('templo2', 8, 12, 'up', yes);
for (const x of [12, 19]) r.said.push(...(await t.talk('templo2', x, 12, 'up', yes)).said);
s = await t.save();
t.check('a stone out of order comes back up', !s.flags['piedraHistoria:2'] && r.said.some((x) => x.includes('No es su turno')), r.said);
t.check('…and after two misses, a hint', r.said.some((x) => x.includes('primero, después, luego, al final')), r.said);
for (const x of [17, 8, 19, 12]) await t.talk('templo2', x, 12, 'up', yes);
s = await t.save();
t.check('pressed in order, the stones open the door far away', s.flags.templo2Abierta, s.flags);

// Floor 3: dark until the torches burn; each asks for the right past tense (a wrong one is crossed out).
await t.fromSave({ map: 'templo3', x: 17, y: 8, dir: 'right', party, flags: { ...flags, templo1Abierta: true, templo2Abierta: true } });
const dark = () => t.game(() => window.__game.MAPS.templo3.dark());
const before = await dark();
r = await t.talk('templo3', 17, 8, 'right', { choices: ['jugó', 'jugaba'] });
const after = await dark();
t.check('the third floor is dark, and a torch lights more of it', before > 0 && after > before, [before, after, r.said.slice(-2)]);
await t.talk('templo3', 10, 2, 'left', { choices: ['vio'] });
await t.talk('templo3', 2, 6, 'left', { choices: ['estaba'] });
await t.talk('templo3', 4, 2, 'right', { choices: ['llegaron'] });
s = await t.save();
t.check('with every torch burning, the hall is lit and the door opens', s.flags.templo3Abierta && (await dark()) === 0, s.flags);

// An old save on the third floor (before the puzzles) has the doors below it open, and floor 3's still shut.
await t.fromSave({ map: 'templo3', x: 18, y: 10, dir: 'up', party, flags: beaten });
s = await t.save();
t.check('an old save inside the temple keeps its way down open', s.flags.templo1Abierta && s.flags.templo2Abierta && !s.flags.templo3Abierta, s.flags);
await t.end();
