import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gamepad2, Recycle, Zap, Brain, Calculator, Languages, Palette } from 'lucide-react';
import { UserSettings } from '../types';
import { soundFx } from '../lib/sound';
import { WasteSortGame } from './WasteSortGame';
import { TrafficLightGame } from './TrafficLightGame';
import { MemoryGame } from './MemoryGame';
import { MathGame } from './MathGame';
import { FlashcardsGame } from './FlashcardsGame';
import { SimonGame } from './SimonGame';

interface GamesPageProps {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

type GameId = 'waste' | 'traffic' | 'memory' | 'math' | 'flashcards' | 'simon';

const GAMES: { id: GameId; title: string; desc: string; Icon: typeof Recycle; bg: string; border: string }[] = [
  { id: 'waste', title: 'Chiqindilarni Saralash', desc: 'Chiqindini to\'g\'ri qutiga joylang', Icon: Recycle, bg: 'from-emerald-400 to-teal-400', border: 'border-emerald-500' },
  { id: 'traffic', title: 'Svetofor Reaksiyasi', desc: 'Yashil yonganda tez bosing!', Icon: Zap, bg: 'from-amber-400 to-red-400', border: 'border-red-500' },
  { id: 'memory', title: 'Xotira: Juftlikni Top', desc: 'Bir xil kartalarni toping', Icon: Brain, bg: 'from-violet-400 to-purple-500', border: 'border-violet-500' },
  { id: 'math', title: 'Matematika Blits', desc: 'Tez hisoblang!', Icon: Calculator, bg: 'from-sky-400 to-blue-500', border: 'border-sky-500' },
  { id: 'flashcards', title: 'Ingliz Tili So\'zlari', desc: 'So\'z kartalari bilan o\'rganing', Icon: Languages, bg: 'from-teal-400 to-cyan-500', border: 'border-teal-500' },
  { id: 'simon', title: 'Rang Ketma-ketligi', desc: 'Ranglarni eslab takrorlang', Icon: Palette, bg: 'from-pink-400 to-rose-500', border: 'border-pink-500' },
];

export const GamesPage: React.FC<GamesPageProps> = ({ onAddStars, settings }) => {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);

  if (activeGame === 'waste') {
    return (
      <div className="space-y-4">
        <BackBar onBack={() => { soundFx.pop(settings.soundEnabled); setActiveGame(null); }} />
        <WasteSortGame onAddStars={onAddStars} settings={settings} />
      </div>
    );
  }

  if (activeGame === 'traffic') {
    return (
      <div className="space-y-4">
        <BackBar onBack={() => { soundFx.pop(settings.soundEnabled); setActiveGame(null); }} />
        <TrafficLightGame onAddStars={onAddStars} settings={settings} />
      </div>
    );
  }

  if (activeGame === 'memory') {
    return (
      <div className="space-y-4">
        <BackBar onBack={() => { soundFx.pop(settings.soundEnabled); setActiveGame(null); }} />
        <MemoryGame onAddStars={onAddStars} settings={settings} />
      </div>
    );
  }

  if (activeGame === 'math') {
    return (
      <div className="space-y-4">
        <BackBar onBack={() => { soundFx.pop(settings.soundEnabled); setActiveGame(null); }} />
        <MathGame onAddStars={onAddStars} settings={settings} />
      </div>
    );
  }

  if (activeGame === 'flashcards') {
    return (
      <div className="space-y-4">
        <BackBar onBack={() => { soundFx.pop(settings.soundEnabled); setActiveGame(null); }} />
        <FlashcardsGame onAddStars={onAddStars} settings={settings} />
      </div>
    );
  }

  if (activeGame === 'simon') {
    return (
      <div className="space-y-4">
        <BackBar onBack={() => { soundFx.pop(settings.soundEnabled); setActiveGame(null); }} />
        <SimonGame onAddStars={onAddStars} settings={settings} />
      </div>
    );
  }

  // O'yinlar ro'yxati (hub)
  return (
    <div className="space-y-8 pb-24">
      <div className="glass-card border rounded-3xl p-6 md:p-8 shadow-xl text-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-black/30 border border-emerald-400 rounded-full px-3.5 py-1 text-xs font-black uppercase text-emerald-200">
            <Gamepad2 className="w-4 h-4 text-emerald-600" /> O'yinlar Maydoni
          </span>
          <h2 className="text-3xl md:text-4xl font-black">Quvnoq O'yinlar</h2>
          <p className="text-sm md:text-base font-bold text-slate-300 max-w-xl">
            O'ynab o'rganing! Istalgan o'yinni tanlang va yulduzlar to'plang. 🎮
          </p>
        </div>
        <div className="text-5xl">🎮</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {GAMES.map((game, idx) => {
          const Icon = game.Icon;
          return (
            <motion.button
              key={game.id}
              initial={settings.calmMode ? false : { opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, delay: settings.calmMode ? 0 : idx * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { soundFx.pop(settings.soundEnabled); setActiveGame(game.id); }}
              className={`text-left rounded-3xl bg-gradient-to-br ${game.bg} border-4 ${game.border} p-6 shadow-xl cursor-pointer flex flex-col justify-between min-h-[170px]`}
            >
              <div className="p-3 bg-black/30 rounded-2xl shadow-sm w-fit">
                <Icon className="w-8 h-8 text-slate-200" />
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-black text-slate-100 leading-tight">{game.title}</h3>
                <p className="text-xs font-bold text-slate-100/90 mt-1">{game.desc}</p>
              </div>
              <div className="mt-3 flex items-center justify-end font-black text-xs text-slate-100">
                O'ynash →
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

const BackBar: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <button
    onClick={onBack}
    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-500/15 hover:bg-slate-500/20 text-slate-100 font-black text-sm cursor-pointer min-h-[44px]"
  >
    ← O'yinlar ro'yxatiga qaytish
  </button>
);
