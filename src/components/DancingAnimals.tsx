import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { PartyPopper, Pause } from 'lucide-react';
import { UserSettings } from '../types';
import { soundFx, startDanceMusic, stopDanceMusic } from '../lib/sound';

interface DancingAnimalsProps {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

interface Dancer {
  emoji: string;
  name: string;
  animate: any;
  duration: number;
}

// Har bir hayvonning O'ZIGA XOS raqs harakati
const DANCERS: Dancer[] = [
  { emoji: '🐘', name: 'Fil', animate: { rotate: [-10, 10, -10], x: [-6, 6, -6] }, duration: 0.8 },
  { emoji: '🦁', name: 'Sher', animate: { y: [0, -26, 0] }, duration: 0.5 },
  { emoji: '🐵', name: 'Maymun', animate: { y: [0, -30, 0], rotate: [0, 20, -20, 0] }, duration: 0.55 },
  { emoji: '🐰', name: 'Quyon', animate: { y: [0, -34, 0], scaleY: [1, 0.82, 1] }, duration: 0.42 },
  { emoji: '🦒', name: 'Jirafa', animate: { rotate: [-16, 16, -16] }, duration: 0.9 },
  { emoji: '🐧', name: 'Pingvin', animate: { rotate: [-22, 22, -22], x: [-5, 5, -5] }, duration: 0.5 },
  { emoji: '🦜', name: 'To\'tiqush', animate: { rotate: [0, 360] }, duration: 1.2 },
  { emoji: '🐸', name: 'Qurbaqa', animate: { scaleY: [1, 0.7, 1.2, 1], y: [0, 12, -12, 0] }, duration: 0.6 },
  { emoji: '🐨', name: 'Koala', animate: { x: [-11, 11, -11] }, duration: 0.32 },
  { emoji: '🐼', name: 'Panda', animate: { rotate: [0, 26, -26, 0], scale: [1, 1.12, 1] }, duration: 0.75 },
  { emoji: '🦩', name: 'Flamingo', animate: { rotate: [-18, 18, -18], y: [0, -10, 0] }, duration: 0.7 },
  { emoji: '🐱', name: 'Mushuk', animate: { y: [0, 9, 0], rotate: [0, -12, 0] }, duration: 0.38 },
  { emoji: '🦊', name: 'Tulki', animate: { rotate: [0, 15, -15, 0], y: [0, -14, 0] }, duration: 0.6 },
  { emoji: '🐥', name: 'Jo\'ja', animate: { y: [0, -20, 0], x: [-8, 8, -8] }, duration: 0.45 },
];

const NOTES = ['🎵', '🎶', '🎼', '✨', '🎉'];

export const DancingAnimals: React.FC<DancingAnimalsProps> = ({ onAddStars, settings }) => {
  const [dancing, setDancing] = useState(false);
  const rewardedRef = useRef(false);

  // Komponent yopilganda musiqani to'xtatamiz
  useEffect(() => {
    return () => stopDanceMusic();
  }, []);

  const startDancing = () => {
    setDancing(true);
    soundFx.fanfare(settings.soundEnabled);
    startDanceMusic(settings.soundEnabled);
    if (!rewardedRef.current) {
      rewardedRef.current = true;
      onAddStars(3);
    }
    try {
      confetti({ particleCount: 120, spread: 90, origin: { y: 0.6 } });
    } catch (e) {}
  };

  const stopDancing = () => {
    setDancing(false);
    stopDanceMusic();
    soundFx.pop(settings.soundEnabled);
  };

  const calm = settings.calmMode;

  return (
    <div className="relative overflow-hidden glass-card border-4 border-fuchsia-300 rounded-3xl p-6 shadow-xl">
      {/* Disko chiroq fonlari (raqs paytida) */}
      {dancing && !calm && (
        <>
          {['-8%', '80%', '40%'].map((left, i) => (
            <motion.div
              key={i}
              className="absolute w-40 h-40 rounded-full blur-2xl pointer-events-none"
              style={{ left, top: `${i * 25}%`, background: ['#f0abfc', '#a5b4fc', '#fda4af'][i] }}
              animate={{ opacity: [0.25, 0.6, 0.25], scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.2 + i * 0.4 }}
            />
          ))}
        </>
      )}

      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-black/30 border border-fuchsia-400 rounded-full px-3.5 py-1 text-xs font-black uppercase text-fuchsia-200">
              <PartyPopper className="w-4 h-4 text-fuchsia-600" /> Raqs Maydoni
            </span>
            <h3 className="text-2xl font-black text-fuchsia-100 mt-2">
              Hayvonlar Raqsga Tushadi! 💃🕺
            </h3>
            <p className="text-xs font-bold text-fuchsia-300">
              Tugmani bosing — barcha hayvonlar o'zicha raqsga tushadi!
            </p>
          </div>

          {!dancing ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startDancing}
              className="bg-fuchsia-400 hover:bg-fuchsia-500 text-slate-900 font-black py-3.5 px-6 rounded-2xl shadow-[0_4px_0_#a21caf] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2 text-base cursor-pointer min-h-[52px]"
            >
              <PartyPopper className="w-5 h-5" /> Raqsni Boshlash! (+3 ⭐)
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={stopDancing}
              className="bg-white/5 hover:bg-lime-400/10 text-fuchsia-100 font-black py-3.5 px-6 rounded-2xl border-2 border-fuchsia-300 shadow-sm flex items-center gap-2 text-base cursor-pointer min-h-[52px]"
            >
              <Pause className="w-5 h-5" /> To'xtatish
            </motion.button>
          )}
        </div>

        {/* Raqs sahnasi */}
        <div className="relative bg-black/25 border-2 border-fuchsia-200 rounded-2xl p-4 min-h-[150px] flex flex-wrap items-end justify-center gap-3 md:gap-5">
          {/* Ko'tarilayotgan musiqa notalari */}
          {dancing && !calm && NOTES.map((n, i) => (
            <motion.span
              key={`note-${i}`}
              className="absolute text-2xl pointer-events-none select-none"
              style={{ left: `${10 + i * 20}%`, bottom: 10 }}
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: -120, opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, delay: i * 0.25 }}
            >
              {n}
            </motion.span>
          ))}

          {DANCERS.map((d, idx) => (
            <motion.div
              key={d.name}
              title={d.name}
              className="text-4xl md:text-6xl select-none cursor-default"
              style={{ transformOrigin: 'bottom center' }}
              animate={dancing && !calm ? d.animate : { y: 0, rotate: 0, scale: 1, x: 0 }}
              transition={
                dancing && !calm
                  ? { repeat: Infinity, duration: d.duration, ease: 'easeInOut', delay: idx * 0.05 }
                  : { duration: 0.3 }
              }
            >
              {d.emoji}
            </motion.div>
          ))}
        </div>

        {dancing && (
          <p className="text-center text-sm font-black text-fuchsia-700 animate-pulse">
            🎉  Zo'r raqs! Hamma birga o'ynayapti! 🎉
          </p>
        )}
      </div>
    </div>
  );
};
