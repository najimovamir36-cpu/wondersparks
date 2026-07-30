import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Palette, Play, RotateCcw, Trophy } from 'lucide-react';
import { UserSettings } from '../types';
import { soundFx } from '../lib/sound';
import { recordGamePlayed } from '../lib/achievements';

interface Props {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

const PADS = [
  { bg: 'bg-red-500', active: 'bg-red-300', freq: 329.63 },
  { bg: 'bg-emerald-500', active: 'bg-emerald-300', freq: 392.0 },
  { bg: 'bg-sky-500', active: 'bg-sky-300', freq: 261.63 },
  { bg: 'bg-amber-400', active: 'bg-amber-200', freq: 493.88 },
];

type Phase = 'idle' | 'showing' | 'input' | 'over';

export const SimonGame: React.FC<Props> = ({ onAddStars, settings }) => {
  const [seq, setSeq] = useState<number[]>([]);
  const [phase, setPhase] = useState<Phase>('idle');
  const [active, setActive] = useState<number | null>(null);
  const [best, setBest] = useState<number>(() => {
    try { return Number(localStorage.getItem('wondersparks_simon_best') || '0'); } catch { return 0; }
  });
  const userIdxRef = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => () => { timers.current.forEach(t => clearTimeout(t)); }, []);

  const flash = (pad: number, dur = 400) => {
    setActive(pad);
    soundFx.playNote(PADS[pad].freq, settings.soundEnabled);
    const t = window.setTimeout(() => setActive(null), dur);
    timers.current.push(t);
  };

  const playSequence = (sequence: number[]) => {
    setPhase('showing');
    sequence.forEach((pad, i) => {
      const t = window.setTimeout(() => {
        flash(pad, 380);
        if (i === sequence.length - 1) {
          const t2 = window.setTimeout(() => { setPhase('input'); userIdxRef.current = 0; }, 500);
          timers.current.push(t2);
        }
      }, i * 620 + 400);
      timers.current.push(t);
    });
  };

  const start = () => {
    timers.current.forEach(t => clearTimeout(t));
    timers.current = [];
    const first = [Math.floor(Math.random() * 4)];
    setSeq(first);
    soundFx.pop(settings.soundEnabled);
    playSequence(first);
  };

  const handlePad = (pad: number) => {
    if (phase !== 'input') return;
    flash(pad, 220);
    if (pad === seq[userIdxRef.current]) {
      userIdxRef.current += 1;
      if (userIdxRef.current === seq.length) {
        // Bosqich tugadi -> keyingisi
        const next = [...seq, Math.floor(Math.random() * 4)];
        const t = window.setTimeout(() => { setSeq(next); playSequence(next); }, 700);
        timers.current.push(t);
      }
    } else {
      // Xato -> o'yin tugadi
      setPhase('over');
      soundFx.pop(settings.soundEnabled);
      const reached = seq.length - 1; // to'liq bajarilgan bosqichlar
      const reward = Math.max(0, reached) * 3;
      if (reward > 0) onAddStars(reward);
      recordGamePlayed();
      if (reached > best) { try { localStorage.setItem('wondersparks_simon_best', String(reached)); } catch {} setBest(reached); }
      if (reached >= 3) { soundFx.fanfare(settings.soundEnabled); try { confetti({ particleCount: 90, origin: { y: 0.6 } }); } catch {} }
    }
  };

  const level = seq.length;

  return (
    <div className="space-y-6 pb-24">
      <div className="glass-card border rounded-3xl p-6 md:p-8 shadow-xl text-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-black/30 border border-pink-400/40 rounded-full px-3.5 py-1 text-xs font-black uppercase text-pink-300">
            <Palette className="w-4 h-4 text-pink-400" /> Ranglar Xotirasi
          </span>
          <h2 className="text-3xl md:text-4xl font-black">Rang Ketma-ketligi 🎨</h2>
          <p className="text-sm md:text-base font-bold text-slate-300 max-w-xl">
            Ranglar yonish tartibini eslab qoling va takrorlang! Har bosqich uchun +3 yulduz.
          </p>
        </div>
        <div className="text-5xl">🌈</div>
      </div>

      <div className="glass-card rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <span className="inline-flex items-center gap-1.5 bg-amber-500/15 border border-amber-400/40 text-amber-300 font-black text-sm px-4 py-2 rounded-2xl">
            <Trophy className="w-5 h-5" /> Bosqich: {level}
          </span>
          <span className="text-sm font-black text-lime-300">🏆 Rekord: {best}</span>
          <span className="text-xs font-black text-slate-300">
            {phase === 'showing' ? "Eslab qoling..." : phase === 'input' ? 'Takrorlang!' : phase === 'over' ? 'O\'yin tugadi' : 'Boshlashga tayyor'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
          {PADS.map((p, i) => (
            <motion.button
              key={i}
              onClick={() => handlePad(i)}
              whileTap={{ scale: 0.95 }}
              className={`aspect-square rounded-3xl border-4 border-black/20 cursor-pointer transition-colors duration-150 ${active === i ? p.active : p.bg} ${active === i ? 'shadow-[0_0_30px_rgba(255,255,255,0.5)]' : ''}`}
              style={{ opacity: active === null || active === i ? 1 : 0.65 }}
            />
          ))}
        </div>

        {(phase === 'idle' || phase === 'over') && (
          <div className="text-center space-y-3">
            {phase === 'over' && (
              <p className="text-xl font-black text-lime-300">{seq.length - 1}-bosqichgacha yetdingiz! +{Math.max(0, seq.length - 1) * 3} ⭐</p>
            )}
            <button onClick={start} className="ws-neon-btn inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl font-black cursor-pointer min-h-[52px]">
              {phase === 'over' ? <RotateCcw className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {phase === 'over' ? 'Yana O\'ynash' : 'Boshlash'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
