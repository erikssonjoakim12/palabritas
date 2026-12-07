import { duck, DUCK } from '../audio/bgm';
// Text-to-speech and speech recognition through the browser (Chrome on Android
// has good Latin American voices and recognition).

const PREFERRED_LANGS = ['es-MX', 'es-US', 'es-419', 'es-CO', 'es-AR', 'es'];

let voice: SpeechSynthesisVoice | null = null;
/** A male Spanish voice, if the phone has one (many only have a female one). */
let maleVoice: SpeechSynthesisVoice | null = null;
/** Without a male voice, male characters get the normal voice a bit lower. */
const MALE_PITCH = 0.75;
/** Voice names that are male (Google, Microsoft, Apple and Samsung name their voices like this). */
const MALE_NAMES = /(^|[^a-zé])(male|hombre|masculin|jorge|diego|pablo|carlos|juan|enrique|miguel|ra[uú]l|[aá]lvaro|jos[eé]|andr[eé]s|gonzalo|lorenzo|alonso|jaime)/i;

const speechSettings = { rate: 0.95, recognitionLang: 'es-MX' };

function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const voices = speechSynthesis.getVoices();
  if (!voices.length) return;
  for (const lang of PREFERRED_LANGS) {
    const exact = voices.filter((v) => v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase());
    const pool = exact.length ? exact : voices.filter((v) => v.lang.toLowerCase().startsWith(lang.toLowerCase()));
    if (pool.length) {
      // Prefer the higher quality network / Google voices when present.
      const better = (vs: SpeechSynthesisVoice[]) => vs.find((v) => /google|natural|online/i.test(v.name)) ?? vs[0];
      const male = pool.filter((v) => MALE_NAMES.test(v.name));
      const other = pool.filter((v) => !MALE_NAMES.test(v.name));
      voice = better(other.length ? other : pool);
      maleVoice = male.length ? better(male) : null;
      return;
    }
  }
}

export function initSpeech() {
  if (!('speechSynthesis' in window)) return;
  pickVoice();
  speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
}

/** Remove things a voice shouldn't read: emoji, quote marks, the "▼" arrow. */
function clean(text: string) {
  return text
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/[«»"▼▶]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Words some voices read as a letter when they're said alone: Safari says «y» as the letter («i griega»), not «and».
 * The word sounds like the letter i, so that's what the voice gets. In a sentence they're read right.
 */
const ALONE: Record<string, string> = { y: 'i' };

/** What the voice is given for this text. */
export function spoken(text: string) {
  const t = clean(text);
  return ALONE[t.replace(/[¡!¿?.,…]/g, '').trim().toLowerCase()] ?? t;
}

/**
 * Speak Spanish, with a male voice for male characters. Resolves when done (or after a
 * timeout if the browser never reports).
 */
export function speak(text: string, slow = false, male = false): Promise<void> {
  if (!('speechSynthesis' in window)) return Promise.resolve();
  const t = spoken(text);
  if (!t) return Promise.resolve();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  if (!voice) pickVoice();
  const v = male && maleVoice ? maleVoice : voice;
  if (v) u.voice = v;
  u.lang = v?.lang ?? 'es-MX';
  u.rate = slow ? 0.6 : speechSettings.rate;
  if (male && !maleVoice) u.pitch = MALE_PITCH;
  // The music drops while Spanish is spoken.
  const release = duck(DUCK.speaking);
  return new Promise<void>((resolve) => {
    const done = () => {
      clearTimeout(timeout);
      release();
      resolve();
    };
    const timeout = setTimeout(done, 1500 + t.length * 120);
    u.onend = u.onerror = done;
    speechSynthesis.speak(u);
  });
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

// ---------- Recognition ----------

/** One thing heard: its alternatives (best first), and whether it's final or still being spoken. */
type RecResult = { isFinal: boolean; length: number; [i: number]: { transcript: string } };

/** The browser's speech recognizer (SpeechRecognition, webkitSpeechRecognition in Chrome): the parts used here. */
type Rec = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<RecResult> }) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
};

function recCtor(): (new () => Rec) | null {
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function canListen() {
  return !!recCtor();
}

export interface ListenHandle {
  /** All alternatives the recognizer heard (best first). Empty if nothing was heard. */
  result: Promise<string[]>;
  stop(): void;
}

/** Listen for one Spanish phrase. `onPartial` receives live text while speaking. */
export function listen(onPartial?: (text: string) => void): ListenHandle {
  const Ctor = recCtor();
  if (!Ctor) return { result: Promise.reject(new Error('unsupported')), stop() {} };
  stopSpeaking();
  const rec = new Ctor();
  rec.lang = speechSettings.recognitionLang;
  rec.interimResults = true;
  rec.maxAlternatives = 5;
  rec.continuous = false;
  let finals: string[] = [];
  let lastPartial = '';
  const result = new Promise<string[]>((resolve, reject) => {
    rec.onresult = (e) => {
      const res = e.results[e.results.length - 1];
      if (res.isFinal) {
        finals = Array.from({ length: res.length }, (_, i) => String(res[i].transcript));
      } else {
        lastPartial = String(res[0].transcript);
        onPartial?.(lastPartial);
      }
    };
    rec.onerror = (e) => {
      if (e.error === 'no-speech' || e.error === 'aborted') return;
      reject(new Error(e.error || 'error'));
    };
    rec.onend = () => resolve(finals.length ? finals : lastPartial ? [lastPartial] : []);
  });
  // Silence while the microphone listens: it must hear you, not the music.
  const release = duck(DUCK.silent);
  void result.then(release, release);
  try {
    rec.start();
  } catch (err) {
    release();
    return { result: Promise.reject(err), stop() {} };
  }
  return { result, stop: () => rec.stop() };
}
