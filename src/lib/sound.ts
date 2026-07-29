/**
 * Web Audio Synthesizer and Web Speech Synthesis Engine
 * Built specifically for Child Psychology: soft warm frequencies, joyful pitch glides, zero harsh buzzes.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export const soundFx = {
  // Soft bubble pop sound
  pop(soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(350, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {
      // Audio fallback
    }
  },

  // Magical star chime for positive reinforcement!
  chime(soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.06);

        gain.gain.setValueAtTime(0.2, ctx.currentTime + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.06 + 0.25);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.06);
        osc.stop(ctx.currentTime + idx * 0.06 + 0.25);
      });
    } catch (e) {}
  },

  // Boing jump sound
  boing(soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.15);
      osc.frequency.exponentialRampToValueAtTime(250, ctx.currentTime + 0.3);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (e) {}
  },

  // Soft encouraging bell (never harsh or punishing)
  gentleBell(soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(554.37, ctx.currentTime + 0.15); // C#5

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch (e) {}
  },

  // Xylophone note synthesis
  playNote(freq: number, soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {}
  },

  // Celebration fanfare
  fanfare(soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const chord = [523.25, 659.25, 783.99, 1046.50, 1318.51];
      chord.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);

        gain.gain.setValueAtTime(0.2, ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.4);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.4);
      });
    } catch (e) {}
  }
};

// Web Speech Synthesis for Read-Aloud & Audio Assistance
export function speakText(text: string, voiceEnabled: boolean = true) {
  if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  try {
    window.speechSynthesis.cancel(); // stop current speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92; // warm, steady speed
    utterance.pitch = 1.2; // warm friendly kid-like tone
    utterance.lang = 'uz-UZ';

    const voices = window.speechSynthesis.getVoices();
    // O'zbekcha ovozni afzal ko'ramiz; bo'lmasa ruscha/turkcha (talaffuz o'zbekchaga yaqin),
    // eng oxirida esa istalgan mavjud ovoz.
    const pickVoice = (pred: (v: SpeechSynthesisVoice) => boolean) => voices.find(pred);
    const friendlyVoice =
      pickVoice(v => v.lang.startsWith('uz')) ||
      pickVoice(v => v.lang.startsWith('ru')) ||
      pickVoice(v => v.lang.startsWith('tr')) ||
      pickVoice(v => v.lang.startsWith('en'));
    if (friendlyVoice) {
      utterance.voice = friendlyVoice;
      utterance.lang = friendlyVoice.lang;
    }

    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn("Speech synthesis unavailable:", e);
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

// --- Raqs uchun quvnoq takrorlanuvchi musiqa ---
let danceInterval: number | null = null;

// C5 E5 G5 E5 D5 F5 A5 G5 — bolalarbop shodon ohang
const DANCE_MELODY = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 783.99];
const DANCE_NOTE_MS = 250;

function playDanceNote(freq: number, gainPeak: number) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.24);
  } catch (e) {}
}

export function startDanceMusic(soundEnabled: boolean = true) {
  if (!soundEnabled) return;
  stopDanceMusic();
  getAudioContext();
  let i = 0;
  danceInterval = window.setInterval(() => {
    const note = DANCE_MELODY[i % DANCE_MELODY.length];
    playDanceNote(note, 0.11); // asosiy ohang
    if (i % 2 === 0) playDanceNote(note / 2, 0.06); // yengil bas
    i++;
  }, DANCE_NOTE_MS);
}

export function stopDanceMusic() {
  if (danceInterval !== null) {
    window.clearInterval(danceInterval);
    danceInterval = null;
  }
}
