import React from 'react';
import { motion } from 'motion/react';
import { NavigationPage, SparkyHat, UserSettings } from '../types';
import { VectorIcon } from './VectorIcon';
import { soundFx } from '../lib/sound';
import { TreeDeciduous } from 'lucide-react';
import { GrowingTree, getTreeStage, STAGE_THRESHOLDS } from './GrowingTree';

interface HomeWorldProps {
  stars: number;
  onAddStars: (amount: number) => void;
  onNavigate: (page: NavigationPage) => void;
  settings: UserSettings;
  sparkyHat: SparkyHat;
}

export const HomeWorld: React.FC<HomeWorldProps> = ({
  stars,
  onNavigate,
  settings,
}) => {
  const treeStage = getTreeStage(stars);
  const prevThreshold = STAGE_THRESHOLDS[treeStage.index];
  const stageProgress = treeStage.nextAt
    ? Math.min(100, Math.round(((stars - prevThreshold) / (treeStage.nextAt - prevThreshold)) * 100))
    : 100;

  const worldIslands: { id: NavigationPage; title: string; desc: string; iconKey: string; bg: string; border: string; starsAward: string }[] = [
    { id: 'learning', title: "Xavfsizlik & Saboqlar", desc: "Yo'l, yong'in, internet va chiqindilarni saralash saboqlari!", iconKey: 'road', bg: 'from-sky-400 via-blue-400 to-indigo-500', border: 'border-sky-500', starsAward: '+10 ⭐/saboq' },
    { id: 'wonder-lab', title: 'Sparky AI Laboratoriyasi', desc: "Sparky ga istalgan \"Nima uchun?\" savolingizni bering va viktorina o'ynang!", iconKey: 'bot', bg: 'from-teal-400 via-emerald-400 to-cyan-400', border: 'border-teal-500', starsAward: '+5 ⭐' },
    { id: 'story-kingdom', title: 'Sehrli Ertaklar Qirolligi', desc: "AI yordamida sehrli ertaklar yarating va kitoblarni o'qing!", iconKey: 'book', bg: 'from-pink-400 via-rose-400 to-amber-300', border: 'border-pink-500', starsAward: '+10 ⭐' },
    { id: 'explorer', title: 'Koinot va Tabiat', desc: "Sayyoralarni o'rganing, hayvonlar ovozini eshiting va tajribalar o'tkazing!", iconKey: 'rocket', bg: 'from-indigo-400 via-purple-400 to-blue-500', border: 'border-indigo-500', starsAward: '+8 ⭐' },
    { id: 'sound-studio', title: 'Quvnoq Musiqa Bo\'limi', desc: "Qiziqarli musiqiy videolarni tomosha qiling va kuylang!", iconKey: 'music', bg: 'from-purple-400 via-fuchsia-400 to-pink-400', border: 'border-purple-500', starsAward: '+5 ⭐' },
    { id: 'badge-vault', title: 'Nishonlar va Kiyimlar', desc: "Shaxsiy stiker nishonlarini yarating va Sparky ni kiyintiring!", iconKey: 'trophy', bg: 'from-amber-300 via-yellow-400 to-orange-400', border: 'border-amber-500', starsAward: 'Kiyimlar' },
  ];

  return (
    <div className="space-y-8 pb-24">
      {/* Magical Growing Curiosity Tree */}
      <motion.div
        initial={settings.calmMode ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden bg-gradient-to-br from-emerald-100 via-teal-50 to-emerald-200 border-4 border-emerald-300 rounded-3xl p-6 shadow-lg flex flex-col items-center text-center"
      >
          {/* Suzuvchi bezak bulutlari */}
          {!settings.calmMode && [0, 1].map((k) => (
            <motion.div
              key={k}
              className="absolute text-3xl opacity-60 pointer-events-none select-none"
              style={{ top: `${12 + k * 30}%`, left: k === 0 ? '-10%' : 'auto', right: k === 1 ? '-10%' : 'auto' }}
              animate={{ x: k === 0 ? [0, 30, 0] : [0, -30, 0] }}
              transition={{ repeat: Infinity, duration: 8 + k * 3, ease: 'easeInOut' }}
            >
              {k === 0 ? '☁️' : '🦋'}
            </motion.div>
          ))}

          <div className="w-full flex items-center justify-between mb-2 relative z-10">
            <span className="text-xs font-black uppercase text-emerald-800 bg-emerald-200/80 px-3 py-1 rounded-full border border-emerald-300">
              Sizning Bog'ingiz
            </span>
            <span className="text-xs font-bold text-emerald-900">
              {stars} Yulduz
            </span>
          </div>

          <h3 className="text-2xl font-black text-emerald-950 mb-1 flex items-center gap-2 justify-center relative z-10">
            <TreeDeciduous className="w-7 h-7 text-emerald-700" /> Sehrli Bilim Daraxti
          </h3>
          <p className="text-xs font-bold text-emerald-800 mb-2 relative z-10">
            Daraxtga bosing — uni sug'oring! Yulduz to'plagan sari u o'sadi. 🌱
          </p>

          <div className="relative z-10 w-full">
            <GrowingTree
              stars={stars}
              calmMode={settings.calmMode}
              onWater={() => soundFx.chime(settings.soundEnabled)}
            />
          </div>

          {/* Keyingi bosqichgacha progress */}
          <div className="relative z-10 w-full max-w-xs mt-2 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-black text-emerald-900">
              <span>Hozirgi: {treeStage.label}</span>
              {treeStage.nextAt !== null
                ? <span>{stars} / {treeStage.nextAt} ⭐</span>
                : <span>Maksimal! 🌟</span>}
            </div>
            <div className="w-full bg-white/70 h-3 rounded-full overflow-hidden border border-emerald-300">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${stageProgress}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
            {treeStage.nextAt !== null && (
              <p className="text-[11px] font-bold text-emerald-700">
                Keyingi bosqichgacha yana {Math.max(0, treeStage.nextAt - stars)} ta yulduz!
              </p>
            )}
          </div>
        </motion.div>

      {/* Floating Islands Interactive World Directory */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl md:text-3xl font-black text-amber-950">
              Sehrli Orollarni Kashf Eting
            </h3>
            <p className="text-xs md:text-sm font-bold text-amber-800">
              Sarguzashtga sho'ng'ish uchun istalgan orolga bosing!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {worldIslands.map((island, idx) => (
            <motion.div
              key={island.id}
              initial={settings.calmMode ? false : { opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, delay: settings.calmMode ? 0 : idx * 0.07 }}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                soundFx.pop(settings.soundEnabled);
                onNavigate(island.id);
              }}
              className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${island.bg} border-4 ${island.border} p-6 shadow-xl cursor-pointer flex flex-col justify-between group min-h-[190px]`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-3 bg-white/80 rounded-2xl shadow-sm">
                  <VectorIcon name={island.iconKey} className="w-8 h-8" />
                </div>
                <span className="text-xs font-black bg-white/90 text-slate-950 border border-black/10 px-3 py-1 rounded-full shadow-sm">
                  {island.starsAward}
                </span>
              </div>

              <div>
                <h4 className="text-2xl font-black text-slate-950 mb-1 leading-tight">
                  {island.title}
                </h4>
                <p className="text-xs font-bold text-slate-900/90 leading-normal">
                  {island.desc}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-end font-black text-xs text-slate-950 group-hover:translate-x-1 transition-transform">
                Orolga Kirish →
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

