// The storm over town 7's lake (MapDef.storm): the light dimmed to a stormy grey, rain slanting down, and now and then
// a soft flash of lightning (gentle on purpose: dim, brief, seconds apart). On the lighthouse's night (storm: 'night')
// the lightning is what you see by: every few seconds it lights the whole lake, then fades back into the dark.
import { W, H } from '../engine/screen';
import { STORM } from '../style/colors';

/** Raindrops on the screen at once. */
const DROPS = 46;
/** Lightning: once in this many milliseconds, a double flicker. */
const FLASH_EVERY = 11000;
/** The lighthouse's night: a flash this often, lighting the lake for this long as it fades (ms). */
const NIGHT_FLASH_EVERY = 6000;
const NIGHT_FLASH = 1400;

/** How much the lightning lights the night right now (0: dark, 1: the moment of the flash). */
export function lightning(now = performance.now()) {
  const phase = now % NIGHT_FLASH_EVERY;
  if (phase >= NIGHT_FLASH) return 0;
  // A quick flicker first, then the light fades away.
  if (phase < 60) return 1;
  if (phase < 120) return 0.4;
  return 1 - (phase - 120) / (NIGHT_FLASH - 120);
}

export function drawStorm(g: CanvasRenderingContext2D, camX: number, camY: number, night = false) {
  const now = performance.now();
  g.save();
  g.globalCompositeOperation = 'multiply';
  g.fillStyle = STORM.gloom;
  g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'source-over';
  // Each drop has its own place and speed; they fall down and to the left, and stay put as you walk (like the ground).
  g.fillStyle = STORM.rain;
  const t = now / 1000;
  for (let i = 0; i < DROPS; i++) {
    const speed = 150 + (i % 5) * 18;
    const x = (((i * 47 - camX - t * speed * 0.35) % W) + W) % W;
    const y = (((i * 61 - camY + t * speed) % H) + H) % H;
    g.fillRect(Math.round(x), Math.round(y), 1, 3);
    g.fillRect(Math.round(x) - 1, Math.round(y) + 3, 1, 2);
  }
  // Lightning: in the first moments of each cycle, two quick, dim flickers (at night, the flash that lights the lake).
  const phase = now % FLASH_EVERY;
  const flash = night ? lightning(now) * 0.3 : phase < 90 || (phase > 180 && phase < 240) ? 0.28 : 0;
  if (flash) {
    g.globalAlpha = flash;
    g.fillStyle = STORM.flash;
    g.fillRect(0, 0, W, H);
  }
  g.restore();
}
