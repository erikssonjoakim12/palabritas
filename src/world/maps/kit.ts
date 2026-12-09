import type { Dir } from '../../engine/input';
import { flag } from '../../game/state';
import type { MapStyle } from '../../art/tiles';

/*
  The building blocks of maps: the tile legend, the types, and the rooms and people every region reuses
  (a Palacentro, a shop, a home, a school, a night version). The maps themselves are in one file per region;
  index.ts puts them together into MAPS.

 Tile legend (see art/tiles.ts):
  .  grass         ,  tall grass (wild Palabritas)   =  path        *  flowers
  T  tree (mostly green, some dry)   t  dry tree   I  pine (colder places, later)
                   Y  lemon tree                    ~  water       f  fence      S  sign
  /  thin tree that blocks a path (cut it once you can)      {  mangrove (roots in the water; you can't land)
  -  thorny hedge (zarza: Ortiga's garden)
  r b o p  roofs (the town's color, teal = School, orange = Centro, purple = Gym)
  h  wall          w  window                        d  door        a  bakery sign   M  shop sign   é  school sign
  _  wood floor    +  tile floor                    #  inside wall
  k  table         B  bed       L  shelf            P  plant       V  TV
  $  wood stove     &  rocking chair    <  hammock (2 wide)    @  wardrobe
  C  counter (talk across it)   m  exit mat         R  rug
  J  palm tree (beaches, later)
  ^  mountain      :  rocky ground                  O  cave entrance
  %  cave wall     ;  cave floor                    e  cave exit (walk down to leave)
  D  tunnel under a cliff (a door you walk south into)   H  bridge / pier
  F  fountain (2×2)  U  market stall / pottery shelf   K  mine rails  W  mine support
  s  sand          y  cactus      z  dry tall grass (wild Palabritas)   A  lighthouse (its top has the lamp)
  Z  ladder between cave floors (stand it away from the walls; you arrive on it, like Gold/Silver)
  i  volcanic ash    j  lava        X  steam vent    E  black volcanic boulder    |  sugarcane (tall grass)    l  cobblestones
  q  church roof (cream)            N  bell tower (2 tall: the bell on top)
  `  the volcano's slope (solid; shaded by where it is around the crater: style.volcano)
  [  temple stone    ]  temple stairs    (  temple doorway    )  the same, upside down (you walk down into it)    !  waterfall (climb it one day)    0  rock in the sea (where the world ends on the water)
*/

/** A line of dialog: Spanish, and English for the EN button. */
/** A line of dialogue. Swedish only for lines built while playing; the rest is looked up (lang/gloss.ts). */
export type Line = [es: string, en: string, sv?: string];

export interface NpcDef {
  id: string;
  x: number;
  y: number;
  /** A person (key in LOOKS) or an object (key in OBJECTS). */
  look?: string;
  object?: string;
  dir?: Dir;
  /** What happens when you talk to it. An object without one is decoration: you read the sign on its spot, if any. */
  script?: string;
  show?: () => boolean;
  /** Trainers: how many tiles ahead they can see you. */
  sight?: number;
  /** Runs its script when you come within this many steps, from any side, without a «!» (the dogs in the fog). */
  near?: number;
  /** Shows through the fog: its eyes (an animal's color 0) or its whole body (the white dog). */
  glow?: 'eyes' | 'body';
  /** Looks around now and then. */
  turns?: boolean;
  /** Walks about now and then, at most WANDER tiles from where they stand (townspeople; never trainers). */
  wanders?: boolean;
  /** Item balls: what's inside (key in ITEM_DEFS). */
  item?: string;
  /** A boulder (boulder()): Strength pushes it. */
  boulder?: boolean;
  /** On a muted map: what they act out (the EN line; the Spanish is «…»). */
  mime?: string;
  /**
   * On a muted map, runs its own script anyway: the nurse and the cashier (they mime, but still serve you), and
   * visitors who can talk, like you (Lucas).
   */
  servesWhenMuted?: boolean;
}

export interface Conn {
  to: string;
  offset: number;
  /**
   * Only for the view: the maps sit side by side in the world and each draws the other at its edge, but you
   * can't walk across (a mountain over a cave). Its edges should be solid.
   */
  scenery?: boolean;
}

/**
 * A guard who blocks a road until something is done, then steps aside (Beto, the officer...).
 * The guard stands on one tile of the road; stepping onto the rest of it gets you stopped too.
 */
export interface GateDef {
  id: string;
  look: string;
  /** The road opens once this is true. */
  opens: () => boolean;
  /** Where the guard stands, facing the way you come from. */
  at: [x: number, y: number, dir: Dir];
  /** Where the guard waits once the road is open. */
  aside: [x: number, y: number];
  /** Once open, the guard (aside) runs this script instead of the open lines (Beto and his hat). */
  openScript?: string;
  /** What the guard acts out on a muted map (see MapDef.muted). */
  mime?: string;
  /** The rest of the road beside the guard. */
  road: [x: number, y: number][];
  /** The way you're sent back when stopped. */
  back: Dir;
  closed: Line[] | (() => Line[]);
  open: Line[];
}

export interface MapDef {
  id: string;
  name: string;
  outdoor: boolean;
  /** Show the name when you arrive (outdoor maps always do; caves too). */
  banner?: boolean;
  /** The tile all around the map's edges (default: trees outdoors, nothing indoors). */
  border?: string;
  rows: string[];
  floor: string;
  /** Outdoors: pale dotted town ground, green route grass, beach sand or volcanic ash for '.' (and under rock edges). */
  ground?: 'town' | 'grass' | 'sand' | 'ash';
  /**
   * While true, nobody here can speak: talking to a person shows «…» (with their mime in English), and signs
   * are faded. Villa Ocote until the Silenciador breaks.
   */
  muted?: () => boolean;
  /** Its own song while something holds (the jungle once it's awake); otherwise as usual (MAP_MUSIC). */
  music?: () => string | undefined;
  /** Tree, wall, rock and cave looks (art/tiles.ts MapStyle). */
  style?: MapStyle;
  /** Drawn dark, with light around you: night scenes, or while something holds (the lighthouse's lake while it's out). */
  night?: boolean | (() => boolean);
  /** A dark place (the temple's third floor until its torches burn): how far you see around you, in pixels; 0 = lit. */
  dark?: () => number;
  /** Fireworks in the night sky (the festival in Ciudad Chispa). */
  fireworks?: boolean;
  /**
   * Fog (world/region6.ts). 'patch': a piece of the fog walk, where you see only a little around you and walking off
   * an edge goes wherever the fog leads (SCRIPTS.__fogEdge), not into the world. 'edge': the fog rolls in at the
   * top of the map. Drawn until `fogLifts`.
   */
  fog?: 'patch' | 'edge';
  fogLifts?: () => boolean;
  /** A storm over the map (town 7's lake): dimmed light, rain and now and then a soft flash of lightning. */
  storm?: boolean | 'night';
  /** The lighthouse's lamp is out (Equipo Silencio): no light from the top of a lighthouse at night. */
  lampOut?: () => boolean;
  /**
   * A fogged map made of patches this big (tiles): while the fog lasts, stepping from one patch into the next goes
   * wherever the fog leads too (SCRIPTS.__fogEdge); once it lifts, it's one open map.
   */
  fogPatch?: [w: number, h: number];
  /**
   * After fainting here, a script that wakes you somewhere else instead of at the Palacentro (in the fog, once Tomás
   * is with you: his clearing). It gets the money you dropped (data.lost) and resolves false to wake up as usual.
   */
  wakeUp?: string;
  /**
   * A script run when a saved game starts here, before you see it: in the fog, it picks the walk up where it was
   * (the save keeps it) and puts the dog back where it waited.
   */
  resume?: string;
  /** Roof color for 'r' buildings (key in ROOFS, style/colors.ts). */
  roof?: string;
  connections?: Partial<Record<Dir, Conn>>;
  /**
   * Placed at (x, y) inside another map's holes instead of by a connection: a place no road leads to (Villa Jaguar,
   * reached by water).
   */
  at?: { map: string; x: number; y: number };
  /** Step on (x, y) to go to (tx, ty) on another map, facing `dir` (default: up, into a building). */
  doors?: { x: number; y: number; to: string; tx: number; ty: number; dir?: Dir }[];
  /** Interiors: where you end up when walking out over the mat. */
  exit?: { to: string; x: number; y: number };
  npcs?: NpcDef[];
  signs?: { x: number; y: number; es: string; en: string }[];
  triggers?: { x: number; y: number; script: string }[];
  gates?: GateDef[];
  /** Wild Palabritas while you swim (Surf), on every step in the water. */
  surf?: { rate: number; table: EncounterEntry[] };
  /** Wild Palabritas in tall grass, or (`everywhere`, caves) on every step. */
  encounters?: { rate: number; everywhere?: boolean; table: EncounterEntry[] };
  /** Parts of the map with wild Palabritas of their own (a rare one in a meadow), instead of `encounters`. */
  encounterZones?: { x: number; y: number; w: number; h: number; table: EncounterEntry[] }[];
  /** What bites when you fish here (FRESHWATER when left out). */
  fishing?: { table: EncounterEntry[] };
}

/** One kind of wild Palabrita in an encounter table: its levels and weight (how common it is). */
export interface EncounterEntry {
  sp: string;
  min: number;
  max: number;
  w: number;
}

/** What you meet swimming: in the river, the lake and the sea (Surf). */
export const RIVER_SURF = { rate: 0.08, table: [{ sp: 'tilapita', min: 15, max: 21, w: 35 }, { sp: 'espadon', min: 22, max: 31, w: 5 }, { sp: 'mojarrita', min: 15, max: 21, w: 25 }, { sp: 'mordisquito', min: 22, max: 32, w: 20 }, { sp: 'ranojito', min: 21, max: 30, w: 15 }, { sp: 'dantito', min: 18, max: 24, w: 4 }, { sp: 'lagartito', min: 20, max: 26, w: 4 }] };
export const LAKE_SURF = { rate: 0.08, table: [{ sp: 'mojarrita', min: 15, max: 21, w: 30 }, { sp: 'mordisquito', min: 23, max: 33, w: 35 }, { sp: 'pelicanito', min: 16, max: 22, w: 15 }, { sp: 'maleticano', min: 22, max: 32, w: 5 }, { sp: 'tilapita', min: 15, max: 21, w: 10 }, { sp: 'espadon', min: 22, max: 32, w: 8 }, { sp: 'lagartito', min: 22, max: 28, w: 5 }] };
export const SEA_SURF = { rate: 0.08, table: [{ sp: 'cangrejito', min: 20, max: 29, w: 35 }, { sp: 'cangrejon', min: 22, max: 29, w: 5 }, { sp: 'pelicanito', min: 20, max: 29, w: 30 }, { sp: 'maleticano', min: 22, max: 29, w: 5 }, { sp: 'mojarrita', min: 14, max: 20, w: 25 }, { sp: 'espadon', min: 21, max: 30, w: 10 }, { sp: 'fragaton', min: 26, max: 29, w: 2 }] };

/** A starter in the wild (the user): only first forms, rare, and always level 10 (from region 4 on). */
export const wildStarter = (sp: string, w: number): EncounterEntry => ({ sp, min: 10, max: 10, w });

/** What bites in rivers and ponds (with the rod, from Playa Carey; there's only the one rod). */
export const FRESHWATER: EncounterEntry[] = [{ sp: 'tilapita', min: 8, max: 14, w: 100 }];
/** What bites in the jungle's rivers (region 5): bigger fish, now and then one that has grown up. */
export const RIVER_FISHING: EncounterEntry[] = [{ sp: 'tilapita', min: 14, max: 20, w: 45 }, { sp: 'mojarrita', min: 14, max: 20, w: 30 }, { sp: 'espadon', min: 20, max: 24, w: 12 }, { sp: 'mordisquito', min: 20, max: 24, w: 13 }];
/** What bites in the mountain streams up by Villa Bruma (region 6). */
export const MOUNTAIN_FISHING: EncounterEntry[] = [{ sp: 'tilapita', min: 16, max: 21, w: 50 }, { sp: 'mojarrita', min: 16, max: 21, w: 30 }, { sp: 'espadon', min: 21, max: 26, w: 20 }];

/**
 * Homes inside, 8×7 with the mat at the bottom: a few layouts, so neighbors' houses differ. Every one leaves
 * (4, 2), (5, 2) and (5, 3) free for whoever lives there.
 */
export const HOUSES = {
  clasica: ['##L##V##', '________', '_kk_____', '_kk_____', '________', '______B_', '____m___'],
  cocina: ['#$U##L##', '________', '______&_', '_kk_____', '_kk_____', 'P_____B_', '____m___'],
  hamaca: ['##@##V##', '_<<_____', '________', '______&_', '_kk_____', '_kk___B_', '____m___'],
  familia: ['##L##@##', '________', '_B____B_', '________', '__kk____', 'P_kk__&_', '____m___'],
  estudio: ['#LL#@##P', '________', '______P_', '_&______', '______kk', 'P_____kk', '____m___'],
};
// Palacentro: posters (u), nurse behind the counter (C) next to the healing machine,
// a computer (Q) and waiting sofas (n).
const CENTRO = ['##u####u##', 'PxxxxxxxxP', 'xxxCCCCxxx', 'xxxxxxxxQx', 'xxxxxxxxxx', 'nxxxxxxxxn', 'nxxxxxxxxn', 'xxxxmxxxxx'];
/** Something to pick up, once (flag item:<id>): a Palabola on the ground, or its own look (`object`, e.g. the fossil). */
/** A boulder you can push with Strength (FUERZA, the 7th medal): where you leave it, it stays (G.save.boulders). */
export const boulder = (id: string, x: number, y: number): NpcDef => ({ id, x, y, object: 'roca', script: 'roca', boulder: true });
export const itemBall = (id: string, x: number, y: number, item: string, object = 'palabola'): NpcDef => ({ id, x, y, object, item, script: 'itemBall', show: () => !flag(`item:${id}`) });
const MAQUINA: NpcDef = { id: 'maquina', x: 5, y: 1, object: 'maquina', script: 'maquina' };
/** The parrot in every Palacentro: «¡Repite conmigo!», ten of your words due for review (never new ones). */
const LORA: NpcDef = { id: 'lora', x: 1, y: 1, object: 'lora', script: 'lora' };
const TIENDA = ['P########P', '++++++++++', '+C++++kk++', '+C++++kk++', '++++++++++', '++++kk++++', '++++++++++', '++++m+++++'];
const CAJERA: NpcDef = { id: 'cajera', x: 0, y: 2, look: 'cashier', dir: 'right', script: 'cajera', servesWhenMuted: true };
/** A shop inside: the cashier behind the counter. What it sells is in SHOPS (data/items.ts), by map id. */
export const tienda = (id: string, exit: MapDef['exit'], extra: Partial<MapDef> = {}): MapDef => ({
  id, name: 'Tienda', outdoor: false, floor: '+', rows: TIENDA, exit, npcs: [CAJERA], ...extra,
});
/** A home: whoever lives there, in one of the HOUSES layouts (passed as extra.rows; the classic one by default) or its own. */
export const casa = (id: string, name: string, exit: MapDef['exit'], npcs: NpcDef[], extra: Partial<MapDef> = {}): MapDef => ({
  id, name, outdoor: false, floor: '_', rows: HOUSES.clasica, exit, npcs, ...extra,
});
/**
 * A museum exhibit on a table: its pieces (objects, one per tile from x), and its plaque, read from each of them.
 */
export const exhibit = (x: number, y: number, pieces: string[], es: string, en: string) => ({
  npcs: pieces.map((object, i): NpcDef => ({ id: `${object}_${x + i}_${y}`, x: x + i, y, object })),
  signs: pieces.map((_, i) => ({ x: x + i, y, es, en })),
});
const ESCUELA = ['##L##L##L#', '__________', '__________', '_kk_kk_kk_', '__________', '_kk_kk_kk_', '__________', '____m_____'];
/** A school: the teacher at the front (lessons: world/school.ts) and two students. */
export const escuela = (id: string, exit: MapDef['exit'], teacher: NpcDef, students: NpcDef[], extra: Partial<MapDef> = {}): MapDef => ({
  id, name: 'Escuela', outdoor: false, floor: '_', rows: ESCUELA, exit, npcs: [teacher, ...students], ...extra,
});
/**
 * A night version of a map (a story night scene): the same place drawn dark, with other people. For
 * cutscenes only, so it has no way in or out of its own (no connections, doors, triggers, gates or encounters).
 */
/** Whether a map is drawn as night right now (MapDef.night). */
export const isNight = (m: MapDef) => (typeof m.night === 'function' ? m.night() : !!m.night);

export const night = (m: MapDef, id: string, changes: Partial<MapDef>): MapDef => ({
  ...m, id, night: true, banner: false, connections: undefined, doors: undefined, triggers: undefined, gates: undefined, encounters: undefined, ...changes,
});


/** A lost word of Villa Ocote (region2.ts LOST_WORDS), lying around once the Silenciador breaks. */
export const lostWord = (id: string, x: number, y: number): NpcDef => ({
  id: `palabra_${id}`, x, y, object: 'palabra', script: 'palabraPerdida', show: () => flag('silenciadorRoto') && !flag(`palabra:${id}`),
});

/** A Palacentro inside: the nurse, the healing machine, and whoever else is there. */
export const centro = (id: string, exit: MapDef['exit'], more: NpcDef[] = [], extra: Partial<MapDef> = {}): MapDef => ({
  id,
  name: 'Palacentro',
  outdoor: false,
  floor: 'x',
  rows: CENTRO,
  exit,
  npcs: [{ id: 'enfermera', x: 4, y: 1, look: 'nurse', dir: 'down', script: 'enfermera', servesWhenMuted: true }, MAQUINA, LORA, ...more],
  ...extra,
});

/** Every map by id. index.ts fills it from the region files; scripts and gates look maps up here. */
export const MAPS: Record<string, MapDef> = {};
