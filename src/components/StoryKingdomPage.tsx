import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, ExternalLink, Star } from 'lucide-react';
import { UserSettings } from '../types';
import { soundFx } from '../lib/sound';

interface StoryKingdomPageProps {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

const STORY_PDF = '/stories/quyoncha.pdf';

export const StoryKingdomPage: React.FC<StoryKingdomPageProps> = ({ onAddStars, settings }) => {
  const [read, setRead] = useState<boolean>(() => {
    try {
      return localStorage.getItem('wondersparks_story_read') === 'true';
    } catch {
      return false;
    }
  });

  const handleRead = () => {
    if (read) return;
    setRead(true);
    try {
      localStorage.setItem('wondersparks_story_read', 'true');
    } catch (e) {}
    onAddStars(10);
    soundFx.fanfare(settings.soundEnabled);
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Banner */}
      <div className="glass-card border rounded-3xl p-6 md:p-8 shadow-xl text-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-black/30 border border-pink-400/40 rounded-full px-3.5 py-1 text-xs font-black uppercase text-pink-300">
            <BookOpen className="w-4 h-4 text-pink-400" /> Sehrli Ertaklar
          </span>
          <h2 className="text-3xl md:text-4xl font-black">
            Sehrli O'rmondagi Quyoncha 🐰
          </h2>
          <p className="text-sm md:text-base font-bold text-slate-300 max-w-xl">
            Qiziqarli ertakni o'qing! Sahifalarni aylantiring va sarguzashtga sho'ng'ing.
          </p>
        </div>

        <div className="w-24 h-24 rounded-full bg-lime-400/10 border border-lime-400/30 flex items-center justify-center shadow-inner p-4">
          <BookOpen className="w-12 h-12 text-lime-400" />
        </div>
      </div>

      {/* PDF o'qish oynasi */}
      <div className="glass-card rounded-3xl p-3 md:p-4 shadow-2xl">
        <div className="rounded-2xl overflow-hidden border border-lime-400/20 bg-black">
          <iframe
            src={`${STORY_PDF}#view=FitH`}
            title="Sehrli O'rmondagi Quyoncha"
            className="w-full h-[70vh] min-h-[480px] block"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-1 pt-3">
          <a
            href={STORY_PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/5 hover:bg-lime-400/10 border border-lime-400/25 text-lime-300 font-black text-sm px-4 py-2.5 rounded-2xl transition-colors cursor-pointer min-h-[44px]"
          >
            <ExternalLink className="w-4 h-4" /> Yangi oynada ochish
          </a>

          {read ? (
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-black text-sm px-4 py-2.5 rounded-2xl">
              <Star className="w-4 h-4 fill-emerald-400 text-emerald-400" /> O'qildi! +10 Yulduz olindi
            </span>
          ) : (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleRead}
              className="ws-neon-btn inline-flex items-center justify-center gap-2 font-black text-sm px-5 py-3 rounded-2xl cursor-pointer min-h-[48px]"
            >
              <Star className="w-5 h-5" /> Ertakni O'qidim & +10 Yulduz
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
};
