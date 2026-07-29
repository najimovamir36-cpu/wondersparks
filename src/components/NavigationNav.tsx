import React from 'react';
import { motion } from 'motion/react';
import { NavigationPage } from '../types';
import { soundFx } from '../lib/sound';
import { Home, ShieldCheck, Sparkles, BookMarked, Compass, Music, Gamepad2, Flame, Trophy, LucideIcon } from 'lucide-react';

interface NavigationNavProps {
  currentPage: NavigationPage;
  onNavigate: (page: NavigationPage) => void;
  soundEnabled: boolean;
}

export const NavigationNav: React.FC<NavigationNavProps> = ({
  currentPage,
  onNavigate,
  soundEnabled
}) => {
  const navItems: { id: NavigationPage; label: string; IconComponent: LucideIcon; bg: string; border: string }[] = [
    { id: 'home', label: 'Boshqarma', IconComponent: Home, bg: 'bg-amber-400', border: 'border-amber-600' },
    { id: 'learning', label: 'Saboqlar', IconComponent: ShieldCheck, bg: 'bg-sky-400', border: 'border-sky-600' },
    { id: 'wonder-lab', label: 'Sparky AI', IconComponent: Sparkles, bg: 'bg-teal-400', border: 'border-teal-600' },
    { id: 'story-kingdom', label: 'Ertaklar', IconComponent: BookMarked, bg: 'bg-pink-400', border: 'border-pink-600' },
    { id: 'explorer', label: 'Sayohat', IconComponent: Compass, bg: 'bg-indigo-400', border: 'border-indigo-600' },
    { id: 'sound-studio', label: 'Musiqa', IconComponent: Music, bg: 'bg-purple-400', border: 'border-purple-600' },
    { id: 'games', label: "O'yinlar", IconComponent: Gamepad2, bg: 'bg-emerald-400', border: 'border-emerald-600' },
    { id: 'klub', label: 'Klub', IconComponent: Flame, bg: 'bg-orange-400', border: 'border-orange-600' },
    { id: 'badge-vault', label: 'Nishonlar', IconComponent: Trophy, bg: 'bg-yellow-400', border: 'border-yellow-600' },
  ];

  return (
    <nav 
      aria-label="Asosiy navigatsiya"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[96%] max-w-4xl"
    >
      <div className="bg-[#0c140b]/90 backdrop-blur-lg border border-lime-400/25 rounded-3xl p-2 shadow-2xl shadow-black/50 flex items-center justify-around gap-1 md:gap-2">
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          const Icon = item.IconComponent;
          return (
            <button
              key={item.id}
              onClick={() => {
                soundFx.pop(soundEnabled);
                onNavigate(item.id);
              }}
              aria-label={`${item.label} bo'limiga o'tish`}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex-1 flex flex-col items-center justify-center py-2.5 px-1 md:px-3 rounded-2xl min-h-[56px] transition-all cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-b from-lime-400 to-green-500 text-green-100 font-black shadow-[0_0_18px_rgba(126,230,26,0.45)] -translate-y-1'
                  : 'hover:bg-lime-400/10 text-lime-100/70 font-bold'
              }`}
            >
              <motion.div
                animate={isActive ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                transition={{ duration: 0.3 }}
                className="mb-1"
              >
                <Icon className="w-6 h-6 md:w-7 md:h-7" />
              </motion.div>
              <span className="text-[10px] md:text-xs font-black tracking-tight text-center whitespace-nowrap">
                {item.label}
              </span>

              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -top-1 w-3 h-3 bg-lime-500/25 border-2 border-green-600 rounded-full shadow-[0_0_10px_rgba(126,230,26,0.8)]"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

