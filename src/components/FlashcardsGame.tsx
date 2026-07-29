import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Languages, Volume2, ArrowRight, ArrowLeft, RotateCcw } from 'lucide-react';
import { UserSettings } from '../types';
import { soundFx, speakText } from '../lib/sound';
import { recordGamePlayed } from '../lib/achievements';

interface Props {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

const WORDS = [
  { uz: 'Olma', en: 'Apple', emoji: '🍎' },
  { uz: 'Mushuk', en: 'Cat', emoji: '🐱' },
  { uz: 'Quyosh', en: 'Sun', emoji: '☀️' },
  { uz: 'Kitob', en: 'Book', emoji: '📖' },
  { uz: 'Yulduz', en: 'Star', emoji: '⭐' },
  { uz: 'Suv', en: 'Water', emoji: '💧' },
  { uz: 'Daraxt', en: 'Tree', emoji: '🌳' },
  { uz: 'Gul', en: 'Flower', emoji: '🌸' },
  { uz: 'It', en: 'Dog', emoji: '🐶' },
  { uz: 'Uy', en: 'House', emoji: '🏠' },
  { uz: 'Baliq', en: 'Fish', emoji: '🐟' },
  { uz: 'Qush', en: 'Bird', emoji: '🐦' },
  { uz: 'Oy', en: 'Moon', emoji: '🌙' },
  { uz: 'Bulut', en: 'Cloud', emoji: '☁️' },
  { uz: 'Non', en: 'Bread', emoji: '🍞' },
  { uz: 'Sut', en: 'Milk', emoji: '🥛' },
  { uz: 'Mashina', en: 'Car', emoji: '🚗' },
  { uz: 'Koptok', en: 'Ball', emoji: '⚽' },
  { uz: 'Qalam', en: 'Pencil', emoji: '✏️' },
  { uz: 'Soat', en: 'Clock', emoji: '🕐' },
  { uz: 'Ari', en: 'Bee', emoji: '🐝' },
  { uz: 'Fil', en: 'Elephant', emoji: '🐘' },
  { uz: 'Sher', en: 'Lion', emoji: '🦁' },
  { uz: 'Banan', en: 'Banana', emoji: '🍌' },
  { uz: 'Uzum', en: 'Grape', emoji: '🍇' },
  { uz: 'Qor', en: 'Snow', emoji: '❄️' },
  { uz: 'Olov', en: 'Fire', emoji: '🔥' },
  { uz: 'Kalit', en: 'Key', emoji: '🔑' },
  { uz: 'Sovg\'a', en: 'Gift', emoji: '🎁' },
  { uz: 'Yurak', en: 'Heart', emoji: '❤️' },
];

export const FlashcardsGame: React.FC<Props> = ({ onAddStars, settings }) => {
  const [order, setOrder] = useState<number[]>(() => WORDS.map((_, i) => i));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);

  const card = WORDS[order[idx]];

  const shuffle = () => {
    soundFx.pop(settings.soundEnabled);
    setOrder([...WORDS.map((_, i) => i)].sort(() => Math.random() - 0.5));
    setIdx(0); setFlipped(false); setDone(false);
  };

  const next = () => {
    if (idx + 1 >= WORDS.length) {
      if (!done) {
        setDone(true);
        recordGamePlayed();
        onAddStars(8);
        soundFx.fanfare(settings.soundEnabled);
        try { confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } }); } catch (e) {}
      }
      return;
    }
    soundFx.pop(settings.soundEnabled);
    setIdx(i => i + 1);
    setFlipped(false);
  };

  const prev = () => {
    if (idx === 0) return;
    soundFx.pop(settings.soundEnabled);
    setIdx(i => i - 1);
    setFlipped(false);
  };

  const reset = () => {
    soundFx.pop(settings.soundEnabled);
    setIdx(0); setFlipped(false); setDone(false);
  };

  return (
    <div className="space-y-6 pb-24">
      <div className="glass-card border rounded-3xl p-6 md:p-8 shadow-xl text-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-black/30 border border-teal-400/40 rounded-full px-3.5 py-1 text-xs font-black uppercase text-teal-300">
            <Languages className="w-4 h-4 text-teal-400" /> So'z Kartalari
          </span>
          <h2 className="text-3xl md:text-4xl font-black">Ingliz Tili So'zlari 🔤</h2>
          <p className="text-sm md:text-base font-bold text-slate-300 max-w-xl">
            Kartani bosib inglizcha tarjimasini ko'ring va tinglang! Barchasini ko'ring va +8 yulduz oling.
          </p>
        </div>
        <div className="text-5xl">🗂️</div>
      </div>

      <div className="glass-card rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
        <p className="text-center text-sm font-black text-slate-400">{idx + 1} / {WORDS.length}</p>

        {/* Karta */}
        <div className="flex justify-center">
          <AnimatePresence mode="wait">
            <motion.button
              key={`${idx}-${flipped}`}
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => { setFlipped(f => !f); soundFx.chime(settings.soundEnabled); }}
              className="w-full max-w-md aspect-[4/3] rounded-3xl border-4 border-lime-400/30 bg-gradient-to-br from-[#16241a] to-[#0d140c] flex flex-col items-center justify-center gap-3 cursor-pointer shadow-2xl"
            >
              <span className="text-7xl md:text-8xl">{card.emoji}</span>
              <span className="text-3xl md:text-4xl font-black text-white">
                {flipped ? card.en : card.uz}
              </span>
              <span className="text-xs font-bold text-lime-300/70 uppercase">
                {flipped ? 'English' : "O'zbekcha — bosing"}
              </span>
            </motion.button>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button onClick={() => speakText(card.en, true)} className="inline-flex items-center gap-2 bg-teal-500/15 border border-teal-400/40 text-teal-300 font-black text-sm px-4 py-2.5 rounded-2xl cursor-pointer min-h-[44px]">
            <Volume2 className="w-4 h-4" /> Tinglash
          </button>
          <button onClick={shuffle} className="inline-flex items-center gap-2 bg-purple-500/15 border border-purple-400/40 text-purple-300 font-black text-sm px-4 py-2.5 rounded-2xl cursor-pointer min-h-[44px]">
            <RotateCcw className="w-4 h-4" /> Aralashtirish
          </button>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button disabled={idx === 0} onClick={prev} className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-sm min-h-[48px] ${idx === 0 ? 'bg-white/5 text-slate-600 cursor-not-allowed' : 'bg-white/5 hover:bg-lime-400/10 text-slate-100 border border-lime-400/20 cursor-pointer'}`}>
            <ArrowLeft className="w-5 h-5" /> Oldingi
          </button>
          <button onClick={next} className="ws-neon-btn flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm cursor-pointer min-h-[48px]">
            {idx + 1 >= WORDS.length ? 'Tugatish ⭐' : 'Keyingi'} <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {done && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center space-y-3 pt-2">
            <h3 className="text-2xl font-black text-lime-300">Barakalla! Barcha so'zlarni ko'rdingiz! 🎉 +8 ⭐</h3>
            <button onClick={reset} className="ws-neon-btn inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black cursor-pointer">
              <RotateCcw className="w-5 h-5" /> Boshidan
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};
