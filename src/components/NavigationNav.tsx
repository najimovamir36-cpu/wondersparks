import React from 'react';
import { motion } from 'motion/react';
import { NavigationPage } from '../types';
import { soundFx } from '../lib/sound';
import { Home, ShieldCheck, Sparkles, BookMarked, Compass, Music, Gamepad2, Trophy, LucideIcon } from 'lucide-react';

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
    { id: 'badge-vault', label: 'Nishonlar', IconComponent: Trophy, bg: 'bg-yellow-400', border: 'border-yellow-600' },
  ];

  return (
    <nav 
      aria-label="Asosiy navigatsiya"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[96%] max-w-4xl"
    >
      <div className="bg-white/95 backdrop-blur-lg border-4 border-amber-300 rounded-3xl p-2 shadow-2xl shadow-amber-900/10 flex items-center justify-around gap-1 md:gap-2">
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
                  ? `${item.bg} text-slate-950 font-black shadow-[0_4px_0_rgba(0,0,0,0.2)] -translate-y-1`
                  : 'hover:bg-amber-100/80 text-amber-950 font-bold'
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
                  className="absolute -top-1 w-3 h-3 bg-white border-2 border-amber-500 rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

