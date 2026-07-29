import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Brain, RotateCcw, Trophy } from 'lucide-react';
import { UserSettings } from '../types';
import { soundFx } from '../lib/sound';
import { recordGamePlayed } from '../lib/achievements';

interface Props {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

const EMOJIS = ['🦁', '🐸', '🐬', '🦋', '🌈', '🚀', '🍓', '⭐'];

interface Card {
  id: number;
  emoji: string;
  flipped: boolean;
  matched: boolean;
}

function newDeck(): Card[] {
  const pairs = [...EMOJIS, ...EMOJIS];
  return pairs
    .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))
    .sort(() => Math.random() - 0.5)
    .map((c, i) => ({ ...c, id: i }));
}

export const MemoryGame: React.FC<Props> = ({ onAddStars, settings }) => {
  const [cards, setCards] = useState<Card[]>(() => newDeck());
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [busy, setBusy] = useState(false);

  const matchedCount = cards.filter(c => c.matched).length;
  const won = matchedCount === cards.length;

  const reset = () => {
    soundFx.pop(settings.soundEnabled);
    setCards(newDeck());
    setFlipped([]);
    setMoves(0);
    setBusy(false);
  };

  const handleFlip = (idx: number) => {
    if (busy || cards[idx].flipped || cards[idx].matched || flipped.length === 2) return;
    soundFx.pop(settings.soundEnabled);
    const next = cards.map((c, i) => (i === idx ? { ...c, flipped: true } : c));
    setCards(next);
    const nf = [...flipped, idx];
    setFlipped(nf);

    if (nf.length === 2) {
      setMoves(m => m + 1);
      const [a, b] = nf;
      if (next[a].emoji === next[b].emoji) {
        // Topildi
        setTimeout(() => {
          setCards(cur => cur.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c)));
          setFlipped([]);
          soundFx.chime(settings.soundEnabled);
          const after = next.filter(c => c.matched).length + 2;
          if (after === next.length) {
            recordGamePlayed();
            onAddStars(12);
            soundFx.fanfare(settings.soundEnabled);
            try { confetti({ particleCount: 130, spread: 90, origin: { y: 0.6 } }); } catch (e) {}
          }
        }, 350);
      } else {
        setBusy(true);
        setTimeout(() => {
          setCards(cur => cur.map((c, i) => (i === a || i === b ? { ...c, flipped: false } : c)));
          setFlipped([]);
          setBusy(false);
        }, 800);
      }
    }
  };

  return (
    <div className="space-y-6 pb-24">
      <div className="glass-card border rounded-3xl p-6 md:p-8 shadow-xl text-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-black/30 border border-violet-400/40 rounded-full px-3.5 py-1 text-xs font-black uppercase text-violet-300">
            <Brain className="w-4 h-4 text-violet-400" /> Xotira Mashqi
          </span>
          <h2 className="text-3xl md:text-4xl font-black">Juftlikni Top! 🧠</h2>
          <p className="text-sm md:text-base font-bold text-slate-300 max-w-xl">
            Kartalarni ochib bir xil juftliklarni toping. Hammasini toping va +12 yulduz oling!
          </p>
        </div>
        <div className="text-5xl">🃏</div>
      </div>

      <div className="glass-card rounded-3xl p-6 shadow-xl space-y-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 bg-amber-500/15 border border-amber-400/40 text-amber-300 font-black text-sm px-4 py-2 rounded-2xl">
            <Trophy className="w-5 h-5" /> Juftlik: {matchedCount / 2} / {EMOJIS.length}
          </span>
          <span className="text-sm font-black text-slate-300">Harakatlar: {moves}</span>
          <button onClick={reset} className="flex items-center gap-1.5 bg-white/5 hover:bg-lime-400/10 text-slate-100 font-black text-xs px-3.5 py-2 rounded-2xl border border-lime-400/20 cursor-pointer min-h-[44px]">
            <RotateCcw className="w-4 h-4" /> Qayta
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2.5 md:gap-3">
          {cards.map((c, idx) => (
            <motion.button
              key={c.id}
              onClick={() => handleFlip(idx)}
              whileTap={{ scale: 0.94 }}
              className={`aspect-square rounded-2xl border-2 text-3xl md:text-5xl flex items-center justify-center cursor-pointer transition-all ${
                c.flipped || c.matched
                  ? c.matched
                    ? 'bg-emerald-500/20 border-emerald-400/60'
                    : 'bg-lime-400/15 border-lime-400/50'
                  : 'bg-white/5 border-slate-700 hover:border-lime-400/40'
              }`}
            >
              {c.flipped || c.matched ? c.emoji : '❓'}
            </motion.button>
          ))}
        </div>

        {won && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center space-y-3 pt-2">
            <h3 className="text-2xl font-black text-lime-300">Ajoyib! Hammasini topdingiz! 🎉</h3>
            <p className="font-black text-amber-300">{moves} harakatda yakunladingiz • +12 ⭐</p>
            <button onClick={reset} className="ws-neon-btn inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black cursor-pointer">
              <RotateCcw className="w-5 h-5" /> Yana O'ynash
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};
