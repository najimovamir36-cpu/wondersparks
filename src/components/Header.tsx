import React from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, Settings, Sparkles, Trophy, ShieldCheck, Star, Zap, Award } from 'lucide-react';
import { soundFx } from '../lib/sound';
import { UserSettings } from '../types';

interface HeaderProps {
  stars: number;
  gems: number;
  streak: number;
  curiosityLevel: number;
  settings: UserSettings;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
  onOpenSettings: () => void;
  onNavigateToVault: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  stars,
  gems,
  streak,
  curiosityLevel,
  settings,
  onUpdateSettings,
  onOpenSettings,
  onNavigateToVault,
}) => {
  const toggleSound = () => {
    const nextState = !settings.soundEnabled;
    onUpdateSettings({ soundEnabled: nextState });
    if (nextState) {
      soundFx.pop(true);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0c140b]/85 backdrop-blur-md border-b border-lime-400/20 px-4 py-3 shadow-lg shadow-black/40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-lime-400 via-green-400 to-emerald-400 border-2 border-lime-300 flex items-center justify-center shadow-[0_0_20px_rgba(126,230,26,0.4)] cursor-pointer"
            onClick={() => soundFx.chime(settings.soundEnabled)}
          >
            <Award className="w-7 h-7 text-green-100" />
          </motion.div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-white tracking-tight flex items-center gap-1.5">
              Wonder<span className="ws-neon-text">Sparks</span> <Sparkles className="w-5 h-5 text-lime-400 fill-lime-400 animate-pulse" />
            </h1>
            <p className="text-xs font-bold text-lime-200/70 hidden sm:block">
              O'zbekiston Bolalari Ta'lim & Bilim Olami
            </p>
          </div>
        </div>

        {/* Center/Right Stats & Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Curiosity Level Badge + XP progress */}
          <div className="hidden lg:flex items-center gap-2 bg-lime-400/10 border border-lime-400/30 rounded-2xl px-3 py-1.5 shadow-sm">
            <Zap className="w-5 h-5 text-lime-400" />
            <div className="min-w-[92px]">
              <p className="text-[10px] font-black uppercase text-lime-300 tracking-wider">{curiosityLevel}-Daraja</p>
              <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden border border-lime-400/20 my-0.5">
                <div className="h-full bg-gradient-to-r from-lime-400 to-green-500 rounded-full" style={{ width: `${(stars % 10) * 10}%` }} />
              </div>
              <p className="text-[9px] font-bold text-slate-400">{10 - (stars % 10)} XP keyingi darajagacha</p>
            </div>
          </div>

          {/* Streak (kunlik seriya) */}
          <div className="flex items-center gap-1.5 bg-orange-500/15 border border-orange-400/40 rounded-2xl px-2.5 py-1.5 shadow-sm" title="Kunlik seriya">
            <span className="text-lg">🔥</span>
            <span className="font-black text-orange-300 text-sm md:text-base">{streak}</span>
          </div>

          {/* Gems (tangalar) */}
          <div className="flex items-center gap-1.5 bg-cyan-500/15 border border-cyan-400/40 rounded-2xl px-2.5 py-1.5 shadow-sm" title="Tangalar">
            <span className="text-lg">💎</span>
            <span className="font-black text-cyan-300 text-sm md:text-base">{gems}</span>
          </div>

          {/* Star Vault Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              soundFx.pop(settings.soundEnabled);
              onNavigateToVault();
            }}
            aria-label={`Yulduzlar xazinasi: ${stars} ta yulduz`}
            className="ws-neon-btn flex items-center gap-2 rounded-2xl px-3.5 py-1.5 transition-all cursor-pointer min-h-[48px]"
          >
            <Star className="w-6 h-6 text-green-200 fill-green-900/80 animate-pulse" />
            <motion.span
              key={stars}
              initial={{ scale: 1.6, color: '#ffffff' }}
              animate={{ scale: 1, color: '#10250a' }}
              transition={{ duration: 0.4 }}
              className="font-black text-base md:text-lg"
            >
              {stars}
            </motion.span>
            <Trophy className="w-4 h-4 text-green-200 hidden sm:block" />
          </motion.button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label={settings.soundEnabled ? "Ovoz samaralarini o'chirish" : "Ovoz samaralarini yoqish"}
            className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-lime-400/15 border border-lime-400/25 flex items-center justify-center text-lime-300 shadow-sm transition-colors cursor-pointer active:scale-95"
          >
            {settings.soundEnabled ? <Volume2 className="w-6 h-6 text-lime-400" /> : <VolumeX className="w-6 h-6 text-slate-500" />}
          </button>

          {/* Accessibility & Settings Modal Button */}
          <button
            onClick={() => {
              soundFx.pop(settings.soundEnabled);
              onOpenSettings();
            }}
            aria-label="Sozlamalar va qulaylik imkoniyatlarini ochish"
            className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-lime-400/15 border border-lime-400/25 flex items-center justify-center text-lime-300 shadow-sm transition-colors cursor-pointer active:scale-95"
          >
            <Settings className="w-6 h-6 text-lime-400" />
          </button>
        </div>
      </div>
    </header>
  );
};
