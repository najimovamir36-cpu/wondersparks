import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Music, Play, Star, ListMusic } from 'lucide-react';
import { UserSettings } from '../types';
import { soundFx } from '../lib/sound';

interface SoundStudioPageProps {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

interface MusicVideo {
  id: string;
  title: string;
  subtitle: string;
  src: string;
}

// Yangi video qo'shish uchun shu ro'yxatga bitta obyekt qo'shing
// va videoni public/videos/ papkasiga tashlang.
const MUSIC_VIDEOS: MusicVideo[] = [
  {
    id: 'music-1',
    title: "O'ynaymiz va Kuylaymiz",
    subtitle: 'Bolajonlar uchun musiqiy topishmoqlar',
    src: '/videos/music-1.mp4',
  },
];

export const SoundStudioPage: React.FC<SoundStudioPageProps> = ({ onAddStars, settings }) => {
  const [activeId, setActiveId] = useState<string>(MUSIC_VIDEOS[0]?.id ?? '');
  const [rewarded, setRewarded] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('wondersparks_music_watched');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const activeVideo = MUSIC_VIDEOS.find(v => v.id === activeId) || MUSIC_VIDEOS[0];

  const handleSelect = (id: string) => {
    soundFx.pop(settings.soundEnabled);
    setActiveId(id);
  };

  const handleWatched = (id: string) => {
    if (rewarded.includes(id)) return;
    const next = [...rewarded, id];
    setRewarded(next);
    try {
      localStorage.setItem('wondersparks_music_watched', JSON.stringify(next));
    } catch (e) {}
    onAddStars(5);
    soundFx.fanfare(settings.soundEnabled);
  };

  return (
    <div className="space-y-8 pb-24">
      {/* Banner */}
      <div className="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-pink-300 border-4 border-purple-400 rounded-3xl p-6 md:p-8 shadow-xl text-purple-950 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-white/80 border border-purple-400 rounded-full px-3.5 py-1 text-xs font-black uppercase text-purple-900">
            <Music className="w-4 h-4 text-purple-600" /> Musiqa va Qo'shiqlar
          </span>
          <h2 className="text-3xl md:text-4xl font-black">
            Quvnoq Musiqa Bo'limi
          </h2>
          <p className="text-sm md:text-base font-bold text-purple-900 max-w-xl">
            Qiziqarli musiqiy videolarni tomosha qiling, kuylang va o'ynang! Har bir videoni ko'rganingiz uchun yulduz oling! 🎵
          </p>
        </div>

        <div className="w-20 h-20 rounded-full bg-white border-4 border-purple-400 flex items-center justify-center shadow-inner">
          <Music className="w-10 h-10 text-purple-600" />
        </div>
      </div>

      {MUSIC_VIDEOS.length === 0 ? (
        <div className="bg-white border-4 border-purple-200 rounded-3xl p-10 text-center text-slate-500 font-bold">
          Hozircha videolar yo'q. Tez orada qo'shiladi! 🎶
        </div>
      ) : (
        <>
          {/* Main video player */}
          {activeVideo && (
            <div className="bg-white border-4 border-purple-300 rounded-3xl p-4 md:p-6 shadow-xl space-y-4">
              <div className="rounded-2xl overflow-hidden border-4 border-purple-200 shadow-2xl bg-black">
                <video
                  key={activeVideo.id}
                  src={activeVideo.src}
                  controls
                  playsInline
                  onEnded={() => handleWatched(activeVideo.id)}
                  className="w-full h-auto block max-h-[70vh] mx-auto"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">{activeVideo.title}</h3>
                  <p className="text-sm font-bold text-slate-500">{activeVideo.subtitle}</p>
                </div>

                {rewarded.includes(activeVideo.id) ? (
                  <span className="inline-flex items-center gap-1.5 bg-emerald-100 border-2 border-emerald-300 text-emerald-900 font-black text-sm px-4 py-2 rounded-2xl">
                    <Star className="w-4 h-4 fill-emerald-500 text-emerald-500" /> Ko'rildi! +5 Yulduz olindi
                  </span>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleWatched(activeVideo.id)}
                    className="inline-flex items-center justify-center gap-2 bg-purple-400 hover:bg-purple-500 text-purple-950 font-black text-sm px-5 py-3 rounded-2xl shadow-[0_4px_0_#7e22ce] active:translate-y-1 active:shadow-none transition-all cursor-pointer min-h-[48px]"
                  >
                    <Star className="w-5 h-5" /> Ko'rdim & +5 Yulduz
                  </motion.button>
                )}
              </div>
            </div>
          )}

          {/* Video list */}
          <div className="bg-gradient-to-br from-purple-50 via-fuchsia-50 to-pink-50 border-4 border-purple-300 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-xl md:text-2xl font-black text-purple-950 flex items-center gap-2">
              <ListMusic className="w-6 h-6 text-purple-600" /> Barcha Musiqiy Videolar
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MUSIC_VIDEOS.map((video) => {
                const isActive = video.id === activeId;
                const watched = rewarded.includes(video.id);
                return (
                  <motion.button
                    key={video.id}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSelect(video.id)}
                    className={`text-left rounded-3xl border-4 p-4 shadow-lg transition-all cursor-pointer flex items-center gap-4 min-h-[92px] ${
                      isActive
                        ? 'bg-purple-100 border-purple-500'
                        : 'bg-white border-purple-200 hover:border-purple-400'
                    }`}
                  >
                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br from-purple-400 to-fuchsia-400 border-2 border-purple-500 flex items-center justify-center shadow-md text-white">
                      <Play className="w-7 h-7 fill-white" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-black text-slate-900 leading-tight truncate">{video.title}</h4>
                      <p className="text-xs font-bold text-slate-500 truncate">{video.subtitle}</p>
                      {watched && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-700 mt-1">
                          <Star className="w-3 h-3 fill-emerald-500 text-emerald-500" /> Ko'rildi
                        </span>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
