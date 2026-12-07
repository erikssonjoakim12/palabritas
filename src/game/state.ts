import type { Dir } from '../engine/input';
import type { Gloss } from '../lang/gloss';
import { ITEMS, itemBySpanish } from '../data/content';

export interface Mon {
  uid: string;
  sp: string;
  level: number;
  hp: number;
  /** When it reached its current level (the review before the next level counts from here). */
  since?: number;
}

export interface ItemProg {
  /** Old saves only (the points system was replaced by good answers). */
  pts?: number;
  seen: number;
  right: number;
  wrong: number;
  learned: boolean;
  /** Spaced-repetition box: 1 = review in 1 day, 2 = 2 days, 3 = 4 days... */
  box: number;
  due: number;
  last: number;
  /** Good answers (without help) toward mastery. */
  good?: number;
  /** Days (YYYY-MM-DD) with a good answer: higher levels need two different days. */
  goodDays?: string[];
  /** Time of the latest good answer (used for the level-up review). */
  lastGood?: number;
}

export interface Settings {
  textScale: number;
  /** Read normal dialog aloud automatically (challenges and listening moments always speak). */
  dialogVoice: boolean;
  slowVoice: boolean;
  /** Music volume in percent: 0 (off), 20, 40, 60, 80 or 100. Sound effects stay either way. */
  musicLevel: number;
  /** The translation shown with the EN/SV button and in challenges (src/lang/gloss.ts). Kept until you change it. */
  gloss: Gloss;
}

export interface SaveData {
  v: 1;
  name: string;
  map: string;
  x: number;
  y: number;
  dir: Dir;
  party: Mon[];
  /** The Caja de Palabritas (storage box, at any Palacentro computer): no limit. */
  box: Mon[];
  flags: Record<string, boolean>;
  /** You, as chosen at the start: changes your look and how people talk to you («listo/lista»). */
  gender: 'boy' | 'girl';
  /** Córdobas (C$), earned by beating trainers. */
  money: number;
  /** Items by id (data/items.ts) → how many. */
  bag: Record<string, number>;
  /** Swimming on a Palabrita (Surf): water is the way, land ends it. */
  surfing?: boolean;
  /** Someone walking behind you (world.ts setFollower): how they look, and what they say when you talk to them. */
  follower?: { look: string; script: string };
  /** While you're in the fog (world/region6.ts): how far along the dog's road or the way back you are. */
  fogWalk?: Record<string, unknown>;
  /** Steps left on a Repelente (no wild Palabritas while > 0). */
  repel?: number;
  /** The starter you picked, while Professor Ceiba's training is still going on. */
  starterChoice?: string;
  /** The starter you took (Lucas takes the one strong against it). */
  starterPicked?: string;
  /** The day you lent the shell fossil to the museum (it wakes up the next day). */
  fossilDay?: string;
  /** Rematch trainers: the day of your last battle with each (they ask again on a later day), and how many levels
   * above the first battle they were then (game/rematch.ts). */
  rematch: Record<string, { day: string; up: number }>;
  /** El Pelícano Feliz: today's shift as a waiter (which round, which orders, whether you heard the order). */
  restaurante?: { round: number; orders: number[]; heard: boolean };
  /** The day of your last full shift at the restaurant (one a day after the first time). */
  restauranteDia?: string;
  /** Private classes once were one a day: the day of the last one at each school (no longer used; kept for old saves). */
  lessons: Record<string, string>;
  medals: string[];
  /** The towns you've been to: where Fly can take you (world/fly.ts). */
  visited: string[];
  /** Boulders pushed with Strength, by their id: where they are now on their map. */
  boulders: Record<string, [number, number]>;
  prog: Record<string, ItemProg>;
  seen: string[];
  caught: string[];
  heal: { map: string; x: number; y: number };
  settings: Settings;
  playMs: number;
  answers: number;
  correct: number;
}

const KEY = 'palabritas.save.v1';

/** Your look (key in LOOKS), boy or girl. */
export const playerLook = () => (G.save.gender === 'girl' ? 'playerGirl' : 'player');

export function newSave(): SaveData {
  return {
    v: 1,
    name: 'Tú',
    map: 'casa',
    x: 5,
    y: 2,
    dir: 'down',
    party: [],
    box: [],
    flags: { amanecerWide: true, ruta5East: true, rutasCortas: true, sinEstacion: true, canonCascada: true, ruta2Nueva: true, palancaJunto: true, craterDerrumbe: true, oesteCorto: true, selvaLaberinto: true, ruta10Curvas: true, flyTowns: true, volcanZigzag: true, ruta9Pasto: true, cenizaCiudad: true, rayoSur: true, ruta1Ancha: true, ruta11Pantano: true, rocasCosta: true },
    gender: 'boy',
    money: 0,
    bag: {},
    rematch: {},
    lessons: {},
    medals: [],
    visited: [],
    boulders: {},
    prog: {},
    seen: [],
    caught: [],
    heal: { map: 'casa', x: 2, y: 4 },
    settings: { textScale: 6, dialogVoice: false, slowVoice: false, musicLevel: 60, gloss: 'en' },
    playMs: 0,
    answers: 0,
    correct: 0,
  };
}

/** Global game state. `lock` > 0 while a script, menu or battle owns the controls. */
export const G = {
  save: newSave(),
  lock: 0,
  /** A demo (title.ts, ?demo=...): nothing is saved, so the real game stays as it was. */
  demo: false,
};

export function hasSave(): boolean {
  try {
    return !!localStorage.getItem(KEY);
  } catch {
    return false;
  }
}

export function loadGame(): boolean {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    useSave(JSON.parse(raw) as SaveData);
    return true;
  } catch {
    return false;
  }
}

/** Play from this save (from storage, or a file from another device), brought up to date. */
export function useSave(data: SaveData) {
  G.save = { ...newSave(), ...data, settings: { ...newSave().settings, ...data.settings } };
  migrate(G.save);
}

/** Each medal's town (for older saves' visited towns). */
const MEDAL_TOWNS: Record<string, string> = { Brisa: 'brisa', Barro: 'ocote', Ola: 'carey', Chispa: 'chispa', Espina: 'jaguar', Nube: 'bruma', Rayo: 'rayo', Ceniza: 'ceniza' };

/** Palabritas that were renamed between versions: old id -> new id. */
const RENAMED: Record<string, string> = { perrito: 'salchichita' };

/** Bring older saves up to date so they never break after an update. */
function migrate(s: SaveData) {
  const fix = (id: string) => RENAMED[id] ?? id;
  // "Esferas" were renamed to "Palabolas".
  // Palabolas (once called esferas) used to be a plain counter; now they're in the bag.
  const old = s as unknown as { esferas?: number; palabolas?: number };
  s.bag ??= {};
  s.box ??= [];
  s.rematch ??= {};
  // Rematches used to remember only the day; now also how much they've grown (from nothing: they start again slowly).
  for (const [id, v] of Object.entries(s.rematch)) if (typeof v === 'string') s.rematch[id] = { day: v, up: 0 };
  // Fly (the 6th medal) needs the towns you've been to: older saves get home, Villa Limón, each medal's town and the
  // town of the Palacentro you last rested at.
  if (!s.flags.flyTowns) {
    s.visited = [...new Set([...(s.visited ?? []), 'amanecer', 'limon', ...s.medals.map((m) => MEDAL_TOWNS[m]).filter(Boolean), s.heal.map.replace(/^centro_/, '')])];
    s.flags.flyTowns = true;
  }
  s.lessons ??= {};
  s.gender ??= 'boy';
  // Music was on/off; now it has levels (the user found 100% too loud: 60 is the default).
  const st = s.settings as Settings & { music?: boolean };
  st.musicLevel ??= st.music === false ? 0 : 60;
  delete st.music;
  // Pueblo Amanecer grew 6 columns to the west (the plateau): keep you where you were.
  if (!s.flags.amanecerWide) {
    if (s.map === 'amanecer') s.x += 6;
    s.flags.amanecerWide = true;
  }
  // Ruta 4's tunnel moved east (up and to the right of the cave's way in): anyone saved by the old one
  // stands outside the new one.
  if (!s.flags.ruta5East) {
    if (s.map === 'ruta5' && s.y >= 13 && s.x >= 20 && s.x <= 26) Object.assign(s, { x: 90, y: 4, dir: 'up' });
    s.flags.ruta5East = true;
  }
  // Rutas 3 and 7 (then called 8) got shorter (the world map's rework, 2026-10-22): anyone saved below Ruta 3's cave plateau stands at its
  // Brisa end, and anyone on Ruta 7 at its Carey end.
  if (!s.flags.rutasCortas) {
    if (s.map === 'ruta3' && s.y >= 13) Object.assign(s, { x: 62, y: 28, dir: 'left' });
    if (s.map === 'ruta8') Object.assign(s, { x: 1, y: 12, dir: 'right' });
    s.flags.rutasCortas = true;
  }
  // The rangers' station on the volcano is gone (Elsa stands outside): stand where its door was, and rest at
  // Ciudad Chispa's Palacentro instead. The slopes lost rows too, so anyone below the station's terrace
  // stands at the foot of the trail.
  if (!s.flags.sinEstacion) {
    if (s.map === 'estacion') Object.assign(s, { map: 'laderas', x: 18, y: 15, dir: 'down' });
    else if (s.map === 'laderas' && s.y >= 13) Object.assign(s, { x: 20, y: 25, dir: 'up' });
    if (s.heal.map === 'estacion') s.heal = { map: 'centro_chispa', x: 4, y: 3 };
    s.flags.sinEstacion = true;
  }
  // The canyon grew 6 rows north (the waterfall): stay where you were.
  if (!s.flags.canonCascada) {
    if (s.map === 'canon') s.y += 6;
    s.flags.canonCascada = true;
  }
  // Ruta 2 was redrawn (the user's sketch): anyone saved on it starts again at the Limón end.
  if (!s.flags.ruta2Nueva) {
    if (s.map === 'ruta2') Object.assign(s, { x: 10, y: 39, dir: 'up' });
    s.flags.ruta2Nueva = true;
  }
  // The mine's lever room moved next to the gate (the user): anyone saved in the old one stands in the new one.
  if (!s.flags.palancaJunto) {
    if (s.map === 'mina1' && s.y <= 7 && s.x <= 13) Object.assign(s, { x: 18, y: 3, dir: 'down' });
    s.flags.palancaJunto = true;
  }
  // Fallen rock closes the crater's west walkway (the user): anyone saved where it lies stands just south of it.
  if (!s.flags.craterDerrumbe) {
    if (s.map === 'crater' && s.x <= 5 && s.y >= 8 && s.y <= 12) Object.assign(s, { x: 3, y: 13, dir: 'down' });
    s.flags.craterDerrumbe = true;
  }
  // The west side, shorter (the user): Villa Ocote lost 3 rows, Ruta 5 half its length, Ruta 9 grew 8 rows on top,
  // Ruta 7 became a diagonal. Anyone saved there stands where they were, or close to it.
  if (!s.flags.oesteCorto) {
    const { x, y } = s;
    if (s.map === 'ocote') s.y = y <= 10 ? y : y <= 16 ? y - 1 : y <= 18 ? 15 : y - 3;
    else if (s.map === 'ruta6') {
      if (y <= 21) Object.assign(s, { x: 16, y: 2, dir: 'down' });
      else if (y <= 39) s.y = Math.min(y, 37) - 16;
      else if (y <= 44) s.y = y - 18;
      else Object.assign(s, { x: 20, y: 31, dir: 'down' });
    } else if (s.map === 'ruta10') Object.assign(s, { x: y === 21 || y === 22 ? Math.max(x, 1) : x, y: y + 8 });
    else if (s.map === 'ruta8') Object.assign(s, x < 22 ? { x: 2, y: 20 } : { x: 38, y: 56 }, { dir: 'right' });
    s.flags.oesteCorto = true;
  }
  // The Selva del Jaguar became a labyrinth (the user): anyone saved in it starts again at its gateway.
  if (!s.flags.selvaLaberinto) {
    if (s.map === 'selva') Object.assign(s, { x: 28, y: 20, dir: 'up' });
    s.flags.selvaLaberinto = true;
  }
  // The Volcán Chocoyo became a cone, its front path a switchback (plans/volcano.md): anyone saved on the old
  // terraces starts again at the foot of the path.
  if (!s.flags.volcanZigzag) {
    if (s.map === 'laderas') Object.assign(s, { x: 20, y: 25, dir: 'up' });
    s.flags.volcanZigzag = true;
  }
  // Ruta 9 and the river's land below the volcano became plain grass, closed from Ruta 5 by a thin tree (the user):
  // anyone saved there starts again on Ruta 5's road, just outside.
  if (!s.flags.ruta9Pasto) {
    if (s.map === 'ruta10' || (s.map === 'rio' && s.x >= 42 && s.y >= 37)) Object.assign(s, { map: 'ruta6', x: 34, y: 29, dir: 'left' });
    s.flags.ruta9Pasto = true;
  }
  // Boulders go back to their places when you leave a map now, and Ciudad Ceniza's pier boulder moved into a grid (the
  // user): forget where any were pushed.
  if (!s.flags.rocasCosta) {
    s.boulders = {};
    s.flags.rocasCosta = true;
  }
  // Ruta 11 became a swamp of islands and bridges (the user): anyone saved on it starts again where it begins.
  if (!s.flags.ruta11Pantano) {
    if (s.map === 'ruta12') Object.assign(s, { map: 'ruta12', x: 1, y: 10, dir: 'right' });
    s.flags.ruta11Pantano = true;
  }
  // Ruta 1 grew 6 tiles to the west (the user): everything on it moved right.
  if (!s.flags.ruta1Ancha) {
    if (s.map === 'ruta1') s.x += 6;
    s.flags.ruta1Ancha = true;
  }
  // Ruta 11 grew 16 rows longer, so Puerto Rayo lies further south (the user): its south path and Ruta 3's old trail
  // are gone, and anyone there starts again on the lake's new south-west shore.
  if (!s.flags.rayoSur) {
    if (s.map === 'ruta12' && s.y >= 28) s.y += 16;
    if ((s.map === 'rayo' && s.y >= 37 && s.x <= 27) || (s.map === 'ruta3' && s.x >= 54 && s.y <= 21)) Object.assign(s, { map: 'rayo', x: 20, y: 35, dir: 'up' });
    s.flags.rayoSur = true;
  }
  // Ruta 9 and the river's land became Ciudad Ceniza, closed by boulders (plans/region7-8.md): anyone saved there
  // starts again on Ruta 5's road, just outside.
  if (!s.flags.cenizaCiudad) {
    if (s.map === 'ruta10' || (s.map === 'rio' && s.x >= 42 && s.y >= 39)) Object.assign(s, { map: 'ruta6', x: 34, y: 29, dir: 'left' });
    s.flags.cenizaCiudad = true;
  }
  // Ruta 10 became a longer climb in switchbacks (the user): anyone saved on it starts again at its foot.
  if (!s.flags.ruta10Curvas) {
    if (s.map === 'ruta11') Object.assign(s, { x: 14, y: 52, dir: 'up' });
    s.flags.ruta10Curvas = true;
  }
  if (s.flags.starter && !s.flags.lucasSeFue) Object.assign(s.flags, { lucasEligio: true, lucasSeFue: true });
  // Don Sigilo now escapes on a board after his battle (plans/volcano.md): beaten before that, he's long gone.
  if (s.flags['beat:sigilo']) s.flags.sigiloSeFue = true;
  s.money ??= 0;
  s.starterPicked ??= ['salchichita', 'gotita', 'aguacatito'].find((sp) => s.caught.includes(sp));
  // The Ruta 2 potion became a general item ball.
  if (s.flags.pocionRuta2) Object.assign(s.flags, { 'item:pocion_ruta2': true, itemTip: true });
  delete s.flags.pocionRuta2;
  const balls = Math.max(old.palabolas ?? 0, old.esferas ?? 0);
  if (balls) s.bag.palabola = (s.bag.palabola ?? 0) + balls;
  delete old.esferas;
  delete old.palabolas;
  if (s.flags.esferas) s.flags.palabolas = true;
  delete s.flags.esferas;
  for (const m of [...s.party, ...s.box]) m.sp = fix(m.sp);
  // The Cadejos joined the dex (2026-11-02): seen if you've already met them in the fog.
  if (s.flags.cadenegroVisto && !s.seen.includes('cadenegro')) s.seen.push('cadenegro');
  if (s.flags.nieblaSalida && !s.seen.includes('cadeblanco')) s.seen.push('cadeblanco');
  s.seen = [...new Set(s.seen.map(fix))];
  s.caught = [...new Set(s.caught.map(fix))];
  // Items that moved (old trainer topics, words now shared with the core list) keep their progress.
  for (const [id, p] of Object.entries(s.prog)) {
    if (ITEMS[id]) continue;
    const to = itemBySpanish(id.slice(id.indexOf(':') + 1))?.id;
    if (to && (!s.prog[to] || (p.learned && !s.prog[to].learned))) s.prog[to] = p;
    delete s.prog[id];
  }
  // The temple's floors got puzzles behind stone doors (2026-12-07): a save already past a floor (standing above it,
  // or having beaten someone above it) has that floor's door open, so it's never shut in or shut out.
  if (!s.flags.temploPuertas) {
    const beat = (...ids: string[]) => ids.some((id) => s.flags[`beat:${id}`]);
    const floor = { templo2: 1, templo3: 2, templo4: 3 }[s.map] ?? 0;
    const past = s.flags.jaguarPiedra || beat('mutis') ? 3 : beat('silenciosa14', 'silencioso15', 'buscatesoros_vero') ? 2 : beat('silencioso13', 'arqueologo_tito') ? 1 : 0;
    for (let f = 1; f <= Math.max(floor, past); f++) s.flags[`templo${f}Abierta`] = true;
    s.flags.temploPuertas = true;
  }
}

export function saveGame(): boolean {
  if (G.demo) return true;
  try {
    localStorage.setItem(KEY, JSON.stringify(G.save));
    return true;
  } catch {
    return false;
  }
}

export function deleteSave() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

/**
 * Today as YYYY-MM-DD in local time: the one clock for everything daily (mastery days, rematches, lessons,
 * the fossil...). Tests can set window.__today = '2026-10-18'.
 */
export function today(): string {
  const fake = globalThis.__today;
  if (fake) return fake;
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** The phone's local time in hours (19.5 = half past seven), for day and night. Tests can set window.__hour = 22. */
export function clockHour(): number {
  const fake = globalThis.__hour;
  if (fake !== undefined) return fake;
  const d = new Date();
  return d.getHours() + d.getMinutes() / 60;
}

export const flag = (name: string) => !!G.save.flags[name];
export const setFlag = (name: string, v = true) => {
  G.save.flags[name] = v;
};

let uidCounter = 0;
export const uid = () => `${Date.now().toString(36)}${(uidCounter++).toString(36)}`;
