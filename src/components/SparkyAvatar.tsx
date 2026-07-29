import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SparkyEmotion, SparkyHat } from '../types';
import { soundFx } from '../lib/sound';
import { Bot, Sparkles, Crown, GraduationCap, Zap, Star } from 'lucide-react';

interface SparkyAvatarProps {
  emotion?: SparkyEmotion;
  hat?: SparkyHat;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  speechBubble?: string;
  onClick?: () => void;
  soundEnabled?: boolean;
}

export const SparkyAvatar: React.FC<SparkyAvatarProps> = ({
  emotion = 'happy',
  hat = 'none',
  size = 'md',
  speechBubble,
  onClick,
  soundEnabled = true
}) => {
  const [isJumping, setIsJumping] = useState(false);

  const handleSparkyTap = () => {
    setIsJumping(true);
    soundFx.boing(soundEnabled);
    if (onClick) onClick();
    setTimeout(() => setIsJumping(false), 500);
  };

  const containerSizes = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-36 h-36',
    xl: 'w-48 h-48'
  };

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-20 h-20',
    xl: 'w-28 h-28'
  };

  return (
    <div className="relative inline-flex flex-col items-center select-none cursor-pointer group" onClick={handleSparkyTap}>
      {/* Speech Bubble */}
      {speechBubble && (
        <motion.div
          initial={{ scale: 0, y: 10, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="absolute -top-16 z-20 bg-white border-4 border-amber-400 rounded-2xl px-4 py-2 shadow-lg max-w-xs text-center"
        >
          <p className="text-amber-950 font-black text-sm md:text-base leading-tight">
            {speechBubble}
          </p>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-amber-400" />
        </motion.div>
      )}

      {/* Sparky Body */}
      <motion.div
        animate={
          isJumping
            ? { y: [-20, 0], scale: [1, 1.15, 1], rotate: [0, -10, 10, 0] }
            : { y: [0, -6, 0] }
        }
        transition={
          isJumping
            ? { duration: 0.5 }
            : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
        }
        className={`relative ${containerSizes[size]} flex items-center justify-center rounded-full bg-gradient-to-tr from-emerald-500 via-teal-400 to-amber-300 border-4 border-emerald-600 shadow-xl group-hover:scale-105 transition-transform`}
      >
        {/* Hat Badge Icon Overlay */}
        {hat === 'wizard' && <GraduationCap className="absolute -top-4 text-purple-600 w-8 h-8 animate-bounce" />}
        {hat === 'crown' && <Crown className="absolute -top-4 text-amber-500 w-8 h-8 animate-bounce" />}
        {hat === 'party' && <Zap className="absolute -top-4 text-rose-500 w-8 h-8 animate-bounce" />}
        {hat === 'astronaut' && <Star className="absolute -top-4 text-sky-500 w-8 h-8 animate-bounce" />}

        {/* Vector Mascot Bot / Sparky */}
        <div className="flex items-center justify-center text-white drop-shadow-md">
          <Bot className={iconSizes[size]} />
        </div>

        {/* Sparkle Particles around Sparky */}
        <div className="absolute -top-1 -right-1 text-amber-300 animate-pulse">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="absolute -bottom-1 -left-1 text-emerald-300 animate-ping">
          <Zap className="w-4 h-4" />
        </div>
      </motion.div>
    </div>
  );
};
