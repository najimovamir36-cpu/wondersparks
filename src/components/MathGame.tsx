import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Calculator, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { UserSettings } from '../types';
import { soundFx } from '../lib/sound';
import { recordGamePlayed } from '../lib/achievements';

interface Props {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

interface Q {
  text: string;
  answer: number;
  options: number[];
}

const TOTAL = 10;

function makeQuestion(): Q {
  const ops = ['+', '-', '×'];
  const op = ops[Math.floor(Math.random() * ops.length)];
  let a = Math.floor(Math.random() * 10) + 1;
  let b = Math.floor(Math.random() * 10) + 1;
  let answer: number;
  if (op === '+') answer = a + b;
  else if (op === '-') { if (b > a) [a, b] = [b, a]; answer = a - b; }
  else { a = Math.floor(Math.random() * 5) + 1; b = Math.floor(Math.random() * 5) + 1; answer = a * b; }
  const opts = new Set<number>([answer]);
  while (opts.size < 4) {
    const delta = Math.floor(Math.random() * 7) - 3;
    const v = answer + delta;
    if (v >= 0) opts.add(v);
  }
  return { text: `${a} ${op} ${b}`, answer, options: [...opts].sort(() => Math.random() - 0.5) };
}

export const MathGame: React.FC<Props> = ({ onAddStars, settings }) => {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [q, setQ] = useState<Q>(() => makeQuestion());
  const [picked, setPicked] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const progress = useMemo(() => Math.round((round / TOTAL) * 100), [round]);

  const pick = (v: number) => {
    if (picked !== null) return;
    setPicked(v);
    const correct = v === q.answer;
    if (correct) { setScore(s => s + 1); soundFx.chime(settings.soundEnabled); }
    else soundFx.pop(settings.soundEnabled);

    setTimeout(() => {
      const nextRound = round + 1;
      if (nextRound >= TOTAL) {
        setFinished(true);
        recordGamePlayed();
        const reward = (score + (correct ? 1 : 0)) * 2;
        onAddStars(reward);
        soundFx.fanfare(settings.soundEnabled);
        try { confetti({ particleCount: 120, spread: 85, origin: { y: 0.6 } }); } catch (e) {}
      } else {
        setRound(nextRound);
        setQ(makeQuestion());
        setPicked(null);
      }
    }, 650);
  };

  const reset = () => {
    soundFx.pop(settings.soundEnabled);
    setRound(0); setScore(0); setQ(makeQuestion()); setPicked(null); setFinished(false);
  };

  return (
    <div className="space-y-6 pb-24">
      <div className="glass-card border rounded-3xl p-6 md:p-8 shadow-xl text-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-black/30 border border-sky-400/40 rounded-full px-3.5 py-1 text-xs font-black uppercase text-sky-300">
            <Calculator className="w-4 h-4 text-sky-400" /> Tez Hisob
          </span>
          <h2 className="text-3xl md:text-4xl font-black">Matematika Blits ➕</h2>
          <p className="text-sm md:text-base font-bold text-slate-300 max-w-xl">
            To'g'ri javobni tez tanlang! Har to'g'ri javob uchun +2 yulduz.
          </p>
        </div>
        <div className="text-5xl">🔢</div>
      </div>

      <div className="glass-card rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 bg-amber-500/15 border border-amber-400/40 text-amber-300 font-black text-sm px-4 py-2 rounded-2xl">
            Ball: {score} / {TOTAL}
          </span>
          <div className="flex-1 max-w-xs bg-black/40 h-3 rounded-full overflow-hidden border border-lime-400/20">
            <div className="h-full bg-gradient-to-r from-lime-400 to-green-500 rounded-full transition-all" style={{ width: `${finished ? 100 : progress}%` }} />
          </div>
          <button onClick={reset} className="flex items-center gap-1.5 bg-white/5 hover:bg-lime-400/10 text-slate-100 font-black text-xs px-3.5 py-2 rounded-2xl border border-lime-400/20 cursor-pointer min-h-[44px]">
            <RotateCcw className="w-4 h-4" /> Qayta
          </button>
        </div>

        {!finished ? (
          <>
            <div className="text-center py-6">
              <p className="text-sm font-bold text-slate-400 mb-2">{round + 1}-savol</p>
              <p className="text-6xl md:text-7xl font-black text-white">{q.text} = ?</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {q.options.map(o => {
                const isPicked = picked === o;
                const isCorrect = o === q.answer;
                const show = picked !== null;
                return (
                  <motion.button
                    key={o}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => pick(o)}
                    className={`py-6 rounded-2xl border-2 text-3xl font-black flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      show && isCorrect ? 'bg-emerald-500/25 border-emerald-400/70 text-emerald-200'
                      : show && isPicked ? 'bg-red-500/25 border-red-400/70 text-red-200'
                      : 'bg-white/5 border-slate-700 text-slate-100 hover:border-lime-400/40'
                    }`}
                  >
                    {o}
                    {show && isCorrect && <CheckCircle2 className="w-6 h-6" />}
                    {show && isPicked && !isCorrect && <XCircle className="w-6 h-6" />}
                  </motion.button>
                );
              })}
            </div>
          </>
        ) : (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-6 space-y-3">
            <h3 className="text-3xl font-black text-lime-300">Yakunlandi! 🎉</h3>
            <p className="text-xl font-black text-amber-300">{score} / {TOTAL} to'g'ri • +{score * 2} ⭐</p>
            <button onClick={reset} className="ws-neon-btn inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black cursor-pointer">
              <RotateCcw className="w-5 h-5" /> Yana O'ynash
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};
