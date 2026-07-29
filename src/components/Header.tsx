import React from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, Settings, Sparkles, Trophy, ShieldCheck, Star, Zap, Award } from 'lucide-react';
import { soundFx } from '../lib/sound';
import { UserSettings } from '../types';

interface HeaderProps {
  stars: number;
  curiosityLevel: number;
  settings: UserSettings;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
  onOpenSettings: () => void;
  onNavigateToVault: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  stars,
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
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b-4 border-amber-300 px-4 py-3 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-400 to-yellow-300 border-2 border-amber-500 flex items-center justify-center shadow-inner cursor-pointer"
            onClick={() => soundFx.chime(settings.soundEnabled)}
          >
            <Award className="w-7 h-7 text-amber-950" />
          </motion.div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-amber-950 tracking-tight flex items-center gap-1.5">
              WonderSparks <Sparkles className="w-5 h-5 text-amber-500 fill-amber-400 animate-pulse" />
            </h1>
            <p className="text-xs font-bold text-amber-800 hidden sm:block">
              O'zbekiston Bolalari Ta'lim & Bilim Olami
            </p>
          </div>
        </div>

        {/* Center/Right Stats & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Curiosity Level Badge */}
          <div className="hidden md:flex items-center gap-2 bg-gradient-to-r from-emerald-100 to-teal-100 border-2 border-emerald-300 rounded-2xl px-3 py-1.5 shadow-sm">
            <Zap className="w-5 h-5 text-emerald-700" />
            <div>
              <p className="text-[10px] font-black uppercase text-emerald-800 tracking-wider">{curiosityLevel}-Daraja</p>
              <p className="text-xs font-black text-emerald-950">Bilimdon Izlanuvchi</p>
            </div>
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
            className="flex items-center gap-2 bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 border-3 border-amber-500 rounded-2xl px-3.5 py-1.5 shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none transition-all cursor-pointer min-h-[48px]"
          >
            <Star className="w-6 h-6 text-amber-800 fill-amber-500 animate-pulse" />
            <motion.span
              key={stars}
              initial={{ scale: 1.6, color: '#16a34a' }}
              animate={{ scale: 1, color: '#451a03' }}
              transition={{ duration: 0.4 }}
              className="font-black text-base md:text-lg"
            >
              {stars}
            </motion.span>
            <Trophy className="w-4 h-4 text-amber-800 hidden sm:block" />
          </motion.button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label={settings.soundEnabled ? "Ovoz samaralarini o'chirish" : "Ovoz samaralarini yoqish"}
            className="w-12 h-12 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 flex items-center justify-center text-amber-900 shadow-sm transition-colors cursor-pointer active:scale-95"
          >
            {settings.soundEnabled ? <Volume2 className="w-6 h-6 text-amber-700" /> : <VolumeX className="w-6 h-6 text-slate-400" />}
          </button>

          {/* Accessibility & Settings Modal Button */}
          <button
            onClick={() => {
              soundFx.pop(settings.soundEnabled);
              onOpenSettings();
            }}
            aria-label="Sozlamalar va qulaylik imkoniyatlarini ochish"
            className="w-12 h-12 rounded-2xl bg-teal-100 hover:bg-teal-200 border-2 border-teal-300 flex items-center justify-center text-teal-900 shadow-sm transition-colors cursor-pointer active:scale-95"
          >
            <Settings className="w-6 h-6 text-teal-700" />
          </button>
        </div>
      </div>
    </header>
  );
};
