import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Award, Sparkles, Shirt, Plus, Check, Star, Bot, Crown, Zap } from 'lucide-react';
import { Badge, CustomBadge, SparkyHat, UserSettings } from '../types';
import { SparkyAvatar } from './SparkyAvatar';
import { soundFx } from '../lib/sound';
import confetti from 'canvas-confetti';

interface BadgeVaultPageProps {
  badges: Badge[];
  customBadges: CustomBadge[];
  onAddCustomBadge: (badge: CustomBadge) => void;
  sparkyHat: SparkyHat;
  onSelectHat: (hat: SparkyHat) => void;
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

export const BadgeVaultPage: React.FC<BadgeVaultPageProps> = ({
  badges,
  customBadges,
  onAddCustomBadge,
  sparkyHat,
  onSelectHat,
  onAddStars,
  settings,
}) => {
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  const [activeTab, setActiveTab] = useState<'badges' | 'designer' | 'wardrobe'>('badges');

  // Custom Badge Creator state
  const [badgeName, setBadgeName] = useState('Captain Curiosity');
  const [badgeShape, setBadgeShape] = useState<'star' | 'circle' | 'shield' | 'heart'>('star');
  const [badgeBg, setBadgeBg] = useState('from-amber-300 to-yellow-400');
  const [badgeSticker, setBadgeSticker] = useState('🚀');

  const handleSaveCustomBadge = () => {
    if (!badgeName.trim()) return;

    const newCustom: CustomBadge = {
      id: `custom-badge-${Date.now()}`,
      name: badgeName,
      bgShape: badgeShape,
      bgColor: badgeBg,
      sticker: badgeSticker,
      createdDate: 'Just now'
    };

    onAddCustomBadge(newCustom);
    onAddStars(5);
    soundFx.fanfare(settings.soundEnabled);
    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    } catch (e) {}
    setActiveTab('badges');
  };

  const hatsList: { id: SparkyHat; label: string; icon: React.ReactNode }[] = [
    { id: 'none', label: 'Klassik Sparky', icon: <Bot className="w-6 h-6 text-emerald-600" /> },
    { id: 'wizard', label: 'Sehrgar Shlyapasi', icon: <Sparkles className="w-6 h-6 text-purple-600" /> },
    { id: 'astronaut', label: 'Koinotchi Shlemi', icon: <Award className="w-6 h-6 text-sky-600" /> },
    { id: 'party', label: 'Bayram Toji', icon: <Star className="w-6 h-6 text-amber-500 fill-amber-400" /> },
    { id: 'superhero', label: 'Qahramon Niqobi', icon: <Zap className="w-6 h-6 text-rose-500 fill-rose-400" /> },
    { id: 'crown', label: 'Qirollik Toji', icon: <Crown className="w-6 h-6 text-amber-500 fill-amber-400" /> },
    { id: 'flower', label: 'Gullar Chambaragi', icon: <Trophy className="w-6 h-6 text-pink-500" /> },
  ];

  return (
    <div className="space-y-8 pb-24">
      {/* Header Banner */}
      <div className="glass-card border rounded-3xl p-6 md:p-8 shadow-xl text-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-black/30 border border-yellow-400 rounded-full px-3.5 py-1 text-xs font-black uppercase text-amber-200">
            <Trophy className="w-4 h-4 text-amber-600" /> Yulduzlar va Nishonlar Xazinasi
          </span>
          <h2 className="text-3xl md:text-4xl font-black">
            Yulduzli Nishonlar va Sparky Kiyim xonasi 🏆
          </h2>
          <p className="text-sm md:text-base font-bold text-slate-300 max-w-xl">
            Barcha qozongan yutuqlaringizni ko'ring, shaxsiy stiker nishonlarini yarating va Sparky ga sarguzasht bosh кийимlarini кийдиринг!
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2 bg-black/30 p-2 rounded-2xl border-2 border-amber-300 shadow-sm">
          <button
            onClick={() => {
              soundFx.pop(settings.soundEnabled);
              setActiveTab('badges');
            }}
            className={`px-4 py-2 rounded-xl font-black text-xs md:text-sm cursor-pointer min-h-[44px] flex items-center gap-1.5 ${
              activeTab === 'badges'
                ? 'bg-amber-400 text-amber-100 shadow-sm'
                : 'text-amber-100 hover:bg-amber-500/15'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-700" /> Nishonlar ({badges.filter(b => b.unlocked).length + customBadges.length})
          </button>
          <button
            onClick={() => {
              soundFx.pop(settings.soundEnabled);
              setActiveTab('designer');
            }}
            className={`px-4 py-2 rounded-xl font-black text-xs md:text-sm cursor-pointer min-h-[44px] flex items-center gap-1.5 ${
              activeTab === 'designer'
                ? 'bg-amber-400 text-amber-100 shadow-sm'
                : 'text-amber-100 hover:bg-amber-500/15'
            }`}
          >
            <Award className="w-4 h-4 text-amber-700" /> Stiker Yaratish
          </button>
          <button
            onClick={() => {
              soundFx.pop(settings.soundEnabled);
              setActiveTab('wardrobe');
            }}
            className={`px-4 py-2 rounded-xl font-black text-xs md:text-sm cursor-pointer min-h-[44px] flex items-center gap-1.5 ${
              activeTab === 'wardrobe'
                ? 'bg-amber-400 text-amber-100 shadow-sm'
                : 'text-amber-100 hover:bg-amber-500/15'
            }`}
          >
            <Shirt className="w-4 h-4 text-amber-700" /> Sparky Kiyim xonasi
          </button>
        </div>
      </div>

      {/* TAB 1: BADGES SHOWCASE */}
      {activeTab === 'badges' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {badges.map((b, idx) => (
              <motion.div
                key={b.id}
                initial={settings.calmMode ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: settings.calmMode ? 0 : idx * 0.05 }}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  soundFx.chime(settings.soundEnabled);
                  setSelectedBadge(b);
                }}
                className={`p-5 rounded-3xl border-4 text-center cursor-pointer transition-all flex flex-col items-center justify-between min-h-[170px] ${
                  b.unlocked
                    ? `${b.color} shadow-lg shadow-amber-900/10`
                    : 'bg-slate-500/15 border-slate-300 text-slate-400 opacity-60'
                }`}
              >
                <motion.div
                  className="text-5xl my-2 filter drop-shadow-md"
                  animate={b.unlocked && !settings.calmMode ? { rotate: [0, -8, 8, 0] } : {}}
                  transition={b.unlocked && !settings.calmMode ? { repeat: Infinity, duration: 2.5, repeatDelay: 1.5 } : {}}
                >
                  {b.unlocked ? b.icon : '🔒'}
                </motion.div>
                <div>
                  <h4 className="font-black text-sm leading-tight">{b.title}</h4>
                  <p className="text-[10px] font-bold mt-1">
                    {b.unlocked ? 'Ochildi 🎉' : 'O\'rganishda davom eting!'}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Render Custom Designed Badges */}
            {customBadges.map((cb) => (
              <motion.div
                key={cb.id}
                whileHover={{ scale: 1.05 }}
                className="p-5 rounded-3xl border-4 border-amber-400 bg-gradient-to-br from-amber-200 via-yellow-200 to-orange-200 text-amber-100 text-center shadow-lg flex flex-col items-center justify-between min-h-[170px]"
              >
                <div className="text-5xl my-2">{cb.sticker}</div>
                <div>
                  <h4 className="font-black text-sm leading-tight">{cb.name}</h4>
                  <p className="text-[10px] font-bold text-amber-300 mt-1">Shaxsiy Stiker ✨</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: CUSTOM STICKER DESIGNER */}
      {activeTab === 'designer' && (
        <div className="glass-card rounded-3xl p-6 md:p-8 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-black text-slate-100 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-500" /> Shaxsiy Nishon Dizayneri
            </h3>
            <p className="text-xs font-bold text-slate-400">
              O'zingiz xohlagan stikerlar, shakllar va ranglar bilan shaxsiy nishoningizni yarating!
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-black uppercase text-slate-300 mb-1">
                  Nishon Nomlanishi:
                </label>
                <input
                  type="text"
                  value={badgeName}
                  onChange={(e) => setBadgeName(e.target.value)}
                  className="w-full bg-amber-500/10 border-2 border-amber-300 rounded-2xl p-3 font-bold text-slate-100 text-sm focus:outline-none min-h-[48px]"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-300 mb-1">
                  Stiker Belgisini Tanlang:
                </label>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {['🚀', '🐉', '👑', '🦋', '🌈', '🎨', '🦁', '⭐', '🦄', '💖'].map(s => (
                    <button
                      key={s}
                      onClick={() => setBadgeSticker(s)}
                      className={`text-3xl p-3 rounded-2xl border-2 transition-transform cursor-pointer ${
                        badgeSticker === s ? 'bg-amber-500/25 border-amber-500 scale-110 shadow-sm' : 'bg-slate-500/15 border-slate-200'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-300 mb-1">
                  Fon Rangi va Rang Gammasi:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Oltin Quyosh ☀️', bg: 'from-amber-300 to-yellow-400' },
                    { label: 'Okyanus Tolqini 🌊', bg: 'from-cyan-300 to-blue-400' },
                    { label: 'Sehrli Mevalar 🍓', bg: 'from-pink-300 to-rose-400' },
                    { label: 'Zumrad O\'rmon 🌿', bg: 'from-emerald-300 to-teal-400' },
                  ].map((g, idx) => (
                    <button
                      key={idx}
                      onClick={() => setBadgeBg(g.bg)}
                      className={`p-3 rounded-2xl border-2 font-bold text-xs text-left cursor-pointer ${
                        badgeBg === g.bg ? 'border-amber-500 ring-2 ring-amber-400 font-black' : 'border-slate-200'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSaveCustomBadge}
                className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-black py-4 px-6 rounded-2xl shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 text-base cursor-pointer min-h-[52px]"
              >
                Nishonni Saqlash va +5 Yulduz Olish ⭐
              </motion.button>
            </div>
          </div>

          {/* Badge Preview Canvas */}
          <div className="flex flex-col items-center justify-center bg-amber-500/10 border-3 border-amber-200 rounded-3xl p-8 space-y-4 text-center">
            <span className="text-xs font-black uppercase text-amber-200 bg-amber-500/20 px-3 py-1 rounded-full">
              Jonli Nishon Ko'rinishi
            </span>

            <div className={`w-40 h-40 rounded-full bg-gradient-to-br ${badgeBg} border-8 border-white shadow-2xl flex flex-col items-center justify-center p-4 text-amber-100`}>
              <span className="text-6xl my-1 animate-bounce">{badgeSticker}</span>
              <p className="font-black text-xs text-center leading-tight">{badgeName}</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SPARKY WARDROBE CLOSET */}
      {activeTab === 'wardrobe' && (
        <div className="glass-card rounded-3xl p-6 md:p-8 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-black text-slate-100 flex items-center gap-2">
              <Shirt className="w-6 h-6 text-amber-500" /> Sparky Kiyim Xonasi
            </h3>
            <p className="text-xs font-bold text-slate-400">
              Sparky do'stimizga qiziqarli bosh kiyimlar kiydiring! Sparky butun platforma bo'ylab ushbu kiyimda yuradi!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {hatsList.map((hat) => (
                <button
                  key={hat.id}
                  onClick={() => {
                    soundFx.boing(settings.soundEnabled);
                    onSelectHat(hat.id);
                  }}
                  className={`p-4 rounded-2xl border-3 font-black text-sm flex items-center justify-between transition-all cursor-pointer min-h-[60px] ${
                    sparkyHat === hat.id
                      ? 'bg-amber-500/25 border-amber-500 text-amber-100 shadow-md'
                      : 'bg-amber-50/50 hover:bg-amber-500/15 border-amber-200 text-amber-100'
                  }`}
                >
                  <span className="flex items-center gap-2 text-base">
                    {hat.icon} {hat.label}
                  </span>
                  {sparkyHat === hat.id && <Check className="w-5 h-5 text-amber-200" />}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center glass-card border-3 border-teal-200 rounded-3xl p-8 space-y-4">
            <SparkyAvatar
              emotion="cheer"
              hat={sparkyHat}
              size="xl"
              speechBubble="Bu bosh kiyim menga juda yoqdi! Rahmat!"
              soundEnabled={settings.soundEnabled}
            />
          </div>
        </div>
      )}

      {/* Badge Detail Modal */}
      <AnimatePresence>
        {selectedBadge && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-sm glass-card rounded-3xl p-6 shadow-2xl text-center space-y-4"
            >
              <div className="text-7xl my-2">{selectedBadge.icon}</div>
              <h3 className="text-2xl font-black text-slate-100">{selectedBadge.title}</h3>
              <p className="text-xs font-bold text-slate-400 leading-relaxed">{selectedBadge.description}</p>

              <button
                onClick={() => setSelectedBadge(null)}
                className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-black py-3 px-6 rounded-2xl shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none transition-all cursor-pointer min-h-[48px]"
              >
                Ajoyib!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
