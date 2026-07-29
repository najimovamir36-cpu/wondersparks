import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Gamepad2, Recycle, RotateCcw, Trophy, CheckCircle2, XCircle, Hand } from 'lucide-react';
import { UserSettings } from '../types';
import { soundFx } from '../lib/sound';
import { recordGamePlayed } from '../lib/achievements';

interface WasteGameProps {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

type BinId = 'plastik' | 'qogoz' | 'shisha' | 'organik';

interface Bin {
  id: BinId;
  label: string;
  emoji: string;
  color: string; // background + border classes
  ring: string;
}

interface TrashItem {
  id: number;
  emoji: string;
  name: string;
  bin: BinId;
}

const BINS: Bin[] = [
  { id: 'plastik', label: 'Plastik', emoji: '🟡', color: 'bg-yellow-500/15 border-yellow-400', ring: 'ring-yellow-400' },
  { id: 'qogoz', label: "Qog'oz", emoji: '🔵', color: 'bg-blue-500/15 border-blue-400', ring: 'ring-blue-400' },
  { id: 'shisha', label: 'Shisha', emoji: '🟢', color: 'bg-emerald-500/15 border-emerald-400', ring: 'ring-emerald-400' },
  { id: 'organik', label: 'Organik', emoji: '🟤', color: 'bg-amber-500/15 border-amber-500', ring: 'ring-amber-500' },
];

const ITEM_POOL: Omit<TrashItem, 'id'>[] = [
  { emoji: '🧴', name: 'Plastik idish', bin: 'plastik' },
  { emoji: '🥤', name: 'Plastik stakan', bin: 'plastik' },
  { emoji: '🛍️', name: 'Plastik xalta', bin: 'plastik' },
  { emoji: '📄', name: "Qog'oz varaq", bin: 'qogoz' },
  { emoji: '📰', name: 'Gazeta', bin: 'qogoz' },
  { emoji: '📦', name: 'Karton quti', bin: 'qogoz' },
  { emoji: '🫙', name: 'Shisha banka', bin: 'shisha' },
  { emoji: '🍶', name: 'Shisha idish', bin: 'shisha' },
  { emoji: '🍎', name: 'Olma po\'sti', bin: 'organik' },
  { emoji: '🍌', name: 'Banan po\'sti', bin: 'organik' },
  { emoji: '🥕', name: 'Sabzavot qoldig\'i', bin: 'organik' },
  { emoji: '🍂', name: 'Quruq barglar', bin: 'organik' },
];

const ROUND_SIZE = 8;

function makeRound(): TrashItem[] {
  const shuffled = [...ITEM_POOL].sort(() => Math.random() - 0.5).slice(0, ROUND_SIZE);
  return shuffled.map((it, idx) => ({ ...it, id: idx }));
}

export const WasteSortGame: React.FC<WasteGameProps> = ({ onAddStars, settings }) => {
  const [items, setItems] = useState<TrashItem[]>(() => makeRound());
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongBin, setWrongBin] = useState<BinId | null>(null);
  const [correctBin, setCorrectBin] = useState<BinId | null>(null);
  const [picked, setPicked] = useState(false); // sensorli ekran uchun: chiqindi "olindi"mi
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState<number>(() => {
    try { return Number(localStorage.getItem('wondersparks_waste_best') || '0'); } catch { return 0; }
  });

  const current = items[index];
  const total = items.length;
  const progress = useMemo(() => Math.round((index / total) * 100), [index, total]);

  const resetGame = () => {
    soundFx.pop(settings.soundEnabled);
    setItems(makeRound());
    setIndex(0);
    setScore(0);
    setWrongBin(null);
    setCorrectBin(null);
    setPicked(false);
    setFinished(false);
  };

  const handleDrop = (binId: BinId) => {
    if (!current || finished) return;

    if (binId === current.bin) {
      // To'g'ri!
      setCorrectBin(binId);
      setPicked(false);
      soundFx.chime(settings.soundEnabled);
      const newScore = score + 1;
      setScore(newScore);
      onAddStars(2);

      setTimeout(() => {
        setCorrectBin(null);
        if (index + 1 >= total) {
          finishGame(newScore);
        } else {
          setIndex(index + 1);
        }
      }, 550);
    } else {
      // Noto'g'ri — qayta urinib ko'ramiz
      setWrongBin(binId);
      soundFx.pop(settings.soundEnabled);
      setTimeout(() => setWrongBin(null), 500);
    }
  };

  const finishGame = (finalScore: number) => {
    setFinished(true);
    recordGamePlayed();
    soundFx.fanfare(settings.soundEnabled);
    try {
      if (finalScore > best) { localStorage.setItem('wondersparks_waste_best', String(finalScore)); setBest(finalScore); }
    } catch (e) {}
    // Barcha chiqindilar to'g'ri saralansa qo'shimcha mukofot
    if (finalScore === total) {
      onAddStars(6);
    }
    try {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    } catch (e) {}
  };

  return (
    <div className="space-y-8 pb-24">
      {/* Banner */}
      <div className="glass-card border rounded-3xl p-6 md:p-8 shadow-xl text-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-black/30 border border-emerald-400 rounded-full px-3.5 py-1 text-xs font-black uppercase text-emerald-200">
            <Gamepad2 className="w-4 h-4 text-emerald-600" /> Quvnoq O'yinlar
          </span>
          <h2 className="text-3xl md:text-4xl font-black">
            Chiqindilarni Saralash O'yini
          </h2>
          <p className="text-sm md:text-base font-bold text-slate-300 max-w-xl">
            Chiqindini to'g'ri rangli qutiga sudrab tashlang yoki bosib joylang! Har to'g'ri javob uchun +2 yulduz. ♻️
          </p>
        </div>

        <div className="w-20 h-20 rounded-full glass-card flex items-center justify-center shadow-inner">
          <Recycle className="w-10 h-10 text-emerald-600" />
        </div>
      </div>

      {/* Game board */}
      <div className="glass-card rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
        {/* Score + progress */}
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 bg-amber-500/15 border-2 border-amber-300 text-amber-100 font-black text-sm px-4 py-2 rounded-2xl">
            <Trophy className="w-5 h-5 text-amber-600" /> Ball: {score} / {total}
          </span>
          {best > 0 && <span className="text-xs font-black text-lime-300 whitespace-nowrap">🏆 {best}/{total}</span>}
          <div className="flex-1 max-w-xs">
            <div className="w-full bg-emerald-500/15 h-3 rounded-full overflow-hidden border border-emerald-200">
              <motion.div
                className="h-full bg-emerald-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${finished ? 100 : progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>
          <button
            onClick={resetGame}
            className="flex items-center gap-1.5 bg-slate-500/15 hover:bg-slate-500/20 text-slate-200 font-black text-xs px-3.5 py-2 rounded-2xl border border-slate-200 cursor-pointer min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" /> Qayta
          </button>
        </div>

        {!finished ? (
          <>
            {/* Current trash item */}
            <div className="flex flex-col items-center justify-center py-4">
              <p className="text-sm font-bold text-slate-500 mb-3">
                {picked ? 'Endi to\'g\'ri qutini bosing! 👇' : 'Bu chiqindini oling (bosing) yoki qutiga sudrang:'}
              </p>
              <AnimatePresence mode="wait">
                {current && (
                  <motion.button
                    key={current.id}
                    draggable
                    onDragStart={(e) => {
                      (e as unknown as React.DragEvent).dataTransfer?.setData('text/plain', String(current.id));
                    }}
                    onClick={() => {
                      setPicked(p => !p);
                      soundFx.pop(settings.soundEnabled);
                    }}
                    initial={{ scale: 0.5, opacity: 0, y: -20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.5, opacity: 0, y: 20 }}
                    className={`select-none cursor-grab active:cursor-grabbing rounded-3xl border-4 px-10 py-6 shadow-xl flex flex-col items-center gap-2 transition-all ${
                      picked
                        ? 'bg-emerald-500/10 border-emerald-500 ring-4 ring-emerald-300 scale-105'
                        : 'bg-slate-500/10 border-slate-300 hover:border-emerald-400'
                    }`}
                  >
                    <span className="text-7xl md:text-8xl drop-shadow">{current.emoji}</span>
                    <span className="text-sm font-black text-slate-300">{current.name}</span>
                  </motion.button>
                )}
              </AnimatePresence>
              {picked && (
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-black text-emerald-700">
                  <Hand className="w-4 h-4" /> Chiqindi qo'lda — qutini tanlang
                </span>
              )}
            </div>

            {/* Bins */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {BINS.map((bin) => {
                const isWrong = wrongBin === bin.id;
                const isRight = correctBin === bin.id;
                return (
                  <motion.button
                    key={bin.id}
                    onClick={() => handleDrop(bin.id)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleDrop(bin.id);
                    }}
                    animate={isWrong ? { x: [0, -8, 8, -8, 8, 0] } : isRight ? { scale: [1, 1.08, 1] } : {}}
                    transition={{ duration: 0.4 }}
                    className={`rounded-3xl border-4 p-5 shadow-lg flex flex-col items-center gap-2 cursor-pointer min-h-[130px] justify-center transition-all ${bin.color} ${
                      isRight ? `ring-4 ${bin.ring}` : ''
                    } ${isWrong ? 'ring-4 ring-red-400' : ''}`}
                  >
                    <span className="text-5xl drop-shadow-sm">{bin.emoji}</span>
                    <span className="text-base font-black text-slate-200">{bin.label}</span>
                    {isRight && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
                    {isWrong && <XCircle className="w-6 h-6 text-red-500" />}
                  </motion.button>
                );
              })}
            </div>
          </>
        ) : (
          /* Completion screen */
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-8 space-y-4"
          >
            <Trophy className="w-20 h-20 text-amber-500 mx-auto animate-bounce" />
            <h3 className="text-3xl font-black text-slate-100">
              {score === total ? 'Ajoyib! Hammasini to\'g\'ri saraladingiz! 🌟' : 'Barakalla! O\'yin tugadi! 🎉'}
            </h3>
            <p className="text-lg font-black text-emerald-700">
              Natija: {score} / {total} to'g'ri
            </p>
            <div className="inline-flex items-center gap-2 bg-amber-500/15 border-2 border-amber-400 px-4 py-2 rounded-full text-base font-black text-amber-100">
              <Trophy className="w-5 h-5 text-amber-600" />
              +{score * 2 + (score === total ? 6 : 0)} Yulduz qozondingiz!
            </div>
            <div>
              <button
                onClick={resetGame}
                className="mt-2 inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-500 text-slate-900 font-black py-3.5 px-8 rounded-2xl shadow-[0_4px_0_#047857] active:translate-y-1 active:shadow-none transition-all cursor-pointer min-h-[52px]"
              >
                <RotateCcw className="w-5 h-5" /> Yana O'ynash
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
