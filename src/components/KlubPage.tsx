import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Target, Trophy, ShoppingBag, BarChart3, Flame, Star, Gem, Check, Award, Download } from 'lucide-react';
import { SparkyHat, UserSettings, Badge } from '../types';
import { soundFx } from '../lib/sound';
import { getDailyQuests, claimQuest, getStreak, getMinutes, addStreakFreeze } from '../lib/gamification';
import confetti from 'canvas-confetti';

interface KlubPageProps {
  stars: number;
  gems: number;
  streak: number;
  sparkyHat: SparkyHat;
  unlockedHats: SparkyHat[];
  badges: Badge[];
  onBuyHat: (hat: SparkyHat, cost: number) => boolean;
  onSelectHat: (hat: SparkyHat) => void;
  onEarnGems: (n: number) => void;
  onAddStars: (n: number) => void;
  settings: UserSettings;
}

type Tab = 'quests' | 'leaderboard' | 'shop' | 'stats';

const SHOP_HATS: { id: SparkyHat; label: string; emoji: string; cost: number }[] = [
  { id: 'wizard', label: 'Sehrgar Shlyapasi', emoji: '🧙', cost: 40 },
  { id: 'astronaut', label: 'Koinotchi Shlemi', emoji: '👨‍🚀', cost: 60 },
  { id: 'party', label: 'Bayram Shlyapasi', emoji: '🎉', cost: 30 },
  { id: 'superhero', label: 'Super Qahramon', emoji: '🦸', cost: 80 },
  { id: 'crown', label: 'Qirollik Toji', emoji: '👑', cost: 100 },
  { id: 'flower', label: 'Gullar Chambaragi', emoji: '🌸', cost: 25 },
];

const MOCK_FRIENDS = [
  { name: 'Ali', xp: 320, emoji: '🦊' },
  { name: 'Malika', xp: 210, emoji: '🐰' },
  { name: 'Bobur', xp: 150, emoji: '🐼' },
  { name: 'Sevara', xp: 95, emoji: '🦄' },
  { name: 'Jasur', xp: 60, emoji: '🐯' },
];

export const KlubPage: React.FC<KlubPageProps> = ({
  stars, gems, streak, sparkyHat, unlockedHats, badges,
  onBuyHat, onSelectHat, onEarnGems, settings,
}) => {
  const [tab, setTab] = useState<Tab>('quests');
  const [quests, setQuests] = useState(() => getDailyQuests());
  const [freezes, setFreezes] = useState(() => getStreak().freezes);

  const refreshQuests = () => setQuests(getDailyQuests());

  const handleClaim = (id: string, reward: number) => {
    if (claimQuest(id)) {
      onEarnGems(reward);
      soundFx.fanfare(settings.soundEnabled);
      try { confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } }); } catch (e) {}
      refreshQuests();
    }
  };

  const TABS: { id: Tab; label: string; Icon: typeof Target }[] = [
    { id: 'quests', label: 'Vazifalar', Icon: Target },
    { id: 'leaderboard', label: 'Reyting', Icon: Trophy },
    { id: 'shop', label: 'Do\'kon', Icon: ShoppingBag },
    { id: 'stats', label: 'Statistika', Icon: BarChart3 },
  ];

  return (
    <div className="space-y-6 pb-24">
      {/* Banner */}
      <div className="glass-card border rounded-3xl p-6 md:p-8 shadow-xl text-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-black/30 border border-lime-400/40 rounded-full px-3.5 py-1 text-xs font-black uppercase text-lime-300">
            <Flame className="w-4 h-4 text-orange-400" /> WonderSparks Klub
          </span>
          <h2 className="text-3xl md:text-4xl font-black">Klub va Yutuqlar 🏅</h2>
          <p className="text-sm md:text-base font-bold text-slate-300 max-w-xl">
            Kunlik vazifalarni bajaring, do'stlar bilan raqobatlashing, do'kondan xarid qiling va statistikangizni ko'ring!
          </p>
        </div>
        <div className="text-5xl">🎯</div>
      </div>

      {/* Tabs */}
      <div className="glass-card rounded-3xl p-2 flex items-center gap-1 overflow-x-auto scrollbar-none">
        {TABS.map(t => {
          const Icon = t.Icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => { soundFx.pop(settings.soundEnabled); setTab(t.id); }}
              className={`flex-1 min-w-[100px] flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl font-black text-xs md:text-sm cursor-pointer min-h-[44px] transition-all ${
                active ? 'bg-gradient-to-b from-lime-400 to-green-500 text-green-950' : 'text-lime-100/70 hover:bg-lime-400/10'
              }`}
            >
              <Icon className="w-4 h-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* --- VAZIFALAR --- */}
      {tab === 'quests' && (
        <div className="space-y-3">
          {quests.map(q => (
            <div key={q.id} className="glass-card rounded-2xl p-4 flex items-center gap-4">
              <span className="text-3xl">{q.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="font-black text-slate-100">{q.label}</p>
                <div className="mt-1.5 w-full bg-black/40 h-2.5 rounded-full overflow-hidden border border-lime-400/20">
                  <div className="h-full bg-gradient-to-r from-lime-400 to-green-500 rounded-full" style={{ width: `${(q.progress / q.goal) * 100}%` }} />
                </div>
                <p className="text-[11px] font-bold text-slate-400 mt-1">{q.progress} / {q.goal}</p>
              </div>
              {q.claimed ? (
                <span className="inline-flex items-center gap-1 text-emerald-300 font-black text-xs"><Check className="w-4 h-4" /> Olindi</span>
              ) : q.done ? (
                <button onClick={() => handleClaim(q.id, q.reward)} className="ws-neon-btn px-3.5 py-2 rounded-xl font-black text-xs flex items-center gap-1 cursor-pointer">
                  <Gem className="w-4 h-4" /> +{q.reward}
                </button>
              ) : (
                <span className="inline-flex items-center gap-1 text-cyan-300 font-black text-xs"><Gem className="w-4 h-4" /> +{q.reward}</span>
              )}
            </div>
          ))}
          <p className="text-center text-xs font-bold text-slate-500">Vazifalar har kuni yangilanadi! 🌅</p>
        </div>
      )}

      {/* --- REYTING --- */}
      {tab === 'leaderboard' && (
        <div className="glass-card rounded-3xl p-4 space-y-2">
          {[...MOCK_FRIENDS, { name: 'Siz', xp: stars, emoji: '🌟', you: true } as any]
            .sort((a, b) => b.xp - a.xp)
            .map((p, i) => (
              <div key={p.name} className={`flex items-center gap-3 p-3 rounded-2xl ${p.you ? 'bg-lime-400/15 border border-lime-400/40' : 'bg-white/5'}`}>
                <span className={`w-7 text-center font-black ${i === 0 ? 'text-amber-400' : i === 1 ? 'text-slate-300' : i === 2 ? 'text-orange-400' : 'text-slate-500'}`}>
                  {i + 1}
                </span>
                <span className="text-2xl">{p.emoji}</span>
                <span className={`flex-1 font-black ${p.you ? 'text-lime-300' : 'text-slate-100'}`}>{p.name}</span>
                <span className="inline-flex items-center gap-1 font-black text-amber-300"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {p.xp}</span>
              </div>
            ))}
        </div>
      )}

      {/* --- DO'KON --- */}
      {tab === 'shop' && (
        <div className="space-y-3">
          <div className="glass-card rounded-2xl p-3 flex items-center justify-center gap-2 font-black text-cyan-300">
            <Gem className="w-5 h-5" /> Sizda {gems} ta tanga bor
          </div>

          {/* Streak muzlatgich (sarfланuvchi) */}
          <div className="glass-card rounded-2xl p-4 flex items-center gap-4">
            <span className="text-4xl">🧊</span>
            <div className="flex-1 min-w-0">
              <p className="font-black text-slate-100">Streak Muzlatgich</p>
              <p className="text-xs font-bold text-slate-400">Bir kun o'tkazib yuborsangiz, seriyangizni saqlaydi. Sizda: {freezes} ta</p>
            </div>
            <button
              onClick={() => {
                if (gems >= 50) { onEarnGems(-50); addStreakFreeze(1); setFreezes(f => f + 1); soundFx.fanfare(settings.soundEnabled); }
                else soundFx.pop(settings.soundEnabled);
              }}
              disabled={gems < 50}
              className={`px-3.5 py-2 rounded-xl font-black text-xs flex items-center gap-1 cursor-pointer ${gems < 50 ? 'bg-white/5 text-slate-500 border border-slate-700' : 'ws-neon-btn'}`}
            >
              <Gem className="w-3.5 h-3.5" /> 50
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {SHOP_HATS.map(h => {
              const owned = unlockedHats.includes(h.id);
              const equipped = sparkyHat === h.id;
              return (
                <div key={h.id} className="glass-card rounded-2xl p-4 flex flex-col items-center text-center gap-2">
                  <span className="text-4xl">{h.emoji}</span>
                  <p className="font-black text-slate-100 text-sm leading-tight">{h.label}</p>
                  {owned ? (
                    <button
                      onClick={() => { soundFx.chime(settings.soundEnabled); onSelectHat(equipped ? 'none' : h.id); }}
                      className={`w-full py-2 rounded-xl font-black text-xs cursor-pointer ${equipped ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300' : 'bg-lime-400/15 border border-lime-400/40 text-lime-300'}`}
                    >
                      {equipped ? 'Kiyilgan ✓' : 'Kiyish'}
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        if (onBuyHat(h.id, h.cost)) {
                          soundFx.fanfare(settings.soundEnabled);
                          try { confetti({ particleCount: 50, origin: { y: 0.6 } }); } catch (e) {}
                        } else {
                          soundFx.pop(settings.soundEnabled);
                        }
                      }}
                      disabled={gems < h.cost}
                      className={`w-full py-2 rounded-xl font-black text-xs flex items-center justify-center gap-1 cursor-pointer ${gems < h.cost ? 'bg-white/5 text-slate-500 border border-slate-700' : 'ws-neon-btn'}`}
                    >
                      <Gem className="w-3.5 h-3.5" /> {h.cost}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* --- STATISTIKA --- */}
      {tab === 'stats' && (
        <StatsView stars={stars} gems={gems} streak={streak} badges={badges} settings={settings} />
      )}
    </div>
  );
};

// Statistika + Sertifikat
const StatsView: React.FC<{ stars: number; gems: number; streak: number; badges: Badge[]; settings: UserSettings }> = ({ stars, gems, streak, badges }) => {
  const best = getStreak().best;
  const minutes = getMinutes();
  const lessons = (() => { try { return JSON.parse(localStorage.getItem('wondersparks_learning_progress') || '[]').length; } catch { return 0; } })();
  const games = (() => { try { return JSON.parse(localStorage.getItem('wondersparks_activity') || '{}').gamesPlayed || 0; } catch { return 0; } })();
  const unlockedBadges = badges.filter(b => b.unlocked).length;
  const [certName, setCertName] = useState('Bilimdon Qahramon');

  const stat = (icon: string, label: string, value: number | string, color: string) => (
    <div className="glass-card rounded-2xl p-4 flex flex-col gap-1">
      <span className="text-2xl">{icon}</span>
      <span className={`text-2xl font-black ${color}`}>{value}</span>
      <span className="text-xs font-bold text-slate-400">{label}</span>
    </div>
  );

  const downloadCertificate = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1000; canvas.height = 700;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    // Fon
    ctx.fillStyle = '#0b140b'; ctx.fillRect(0, 0, 1000, 700);
    const g = ctx.createRadialGradient(500, 0, 50, 500, 300, 700);
    g.addColorStop(0, 'rgba(126,230,26,0.25)'); g.addColorStop(1, 'rgba(126,230,26,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1000, 700);
    // Ramka
    ctx.strokeStyle = '#7ee61a'; ctx.lineWidth = 8;
    ctx.strokeRect(30, 30, 940, 640);
    // Matn
    ctx.textAlign = 'center'; ctx.fillStyle = '#7ee61a';
    ctx.font = 'bold 42px Arial';
    ctx.fillText('WonderSparks — SERTIFIKAT', 500, 140);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 30px Arial';
    ctx.fillText('Ushbu sertifikat quyidagi yosh izlanuvchiga', 500, 230);
    ctx.fillText('faol o\'qishi va yutuqlari uchun taqdim etiladi', 500, 275);
    ctx.fillStyle = '#a3f04d'; ctx.font = 'bold 60px Arial';
    ctx.fillText(certName || 'Bilimdon Qahramon', 500, 380);
    ctx.fillStyle = '#e6f5e0'; ctx.font = 'bold 28px Arial';
    ctx.fillText(`⭐ ${stars} yulduz    🔥 ${streak} kun seriya    🏅 ${unlockedBadges} nishon`, 500, 470);
    ctx.fillText(`📚 ${lessons} saboq    ⏱️ ${minutes} daqiqa`, 500, 515);
    ctx.fillStyle = '#7ee61a'; ctx.font = 'bold 26px Arial';
    ctx.fillText(new Date().toLocaleDateString('uz-UZ'), 500, 600);
    ctx.fillStyle = '#94a3b8'; ctx.font = '20px Arial';
    ctx.fillText('wondersparks.app', 500, 640);
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url; a.download = 'wondersparks-sertifikat.png'; a.click();
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stat('⭐', 'Umumiy Yulduz (XP)', stars, 'text-amber-300')}
        {stat('💎', 'Tangalar', gems, 'text-cyan-300')}
        {stat('🔥', 'Kunlik Seriya', streak, 'text-orange-300')}
        {stat('🏆', 'Eng Uzun Seriya', best, 'text-lime-300')}
        {stat('📚', 'Tugatilgan Saboqlar', lessons, 'text-sky-300')}
        {stat('🎮', 'O\'ynalgan O\'yinlar', games, 'text-violet-300')}
        {stat('🏅', 'Ochilgan Nishonlar', unlockedBadges, 'text-fuchsia-300')}
        {stat('⏱️', 'Sarflangan Daqiqa', minutes, 'text-teal-300')}
      </div>

      <div className="glass-card rounded-3xl p-6 text-center space-y-3">
        <Award className="w-14 h-14 text-lime-400 mx-auto" />
        <h3 className="text-xl font-black text-white">Shaxsiy Sertifikatingiz</h3>
        <p className="text-sm font-bold text-slate-400">Ismingizni kiriting va yutuqlaringiz aks etgan chiroyli sertifikatni yuklab oling!</p>
        <input
          value={certName}
          onChange={(e) => setCertName(e.target.value)}
          maxLength={24}
          placeholder="Ismingiz"
          className="w-full max-w-xs mx-auto block bg-black/30 border border-lime-400/30 rounded-2xl px-4 py-3 text-center font-black text-white focus:outline-none focus:ring-2 focus:ring-lime-400"
        />
        <button onClick={downloadCertificate} className="ws-neon-btn inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black cursor-pointer">
          <Download className="w-5 h-5" /> Sertifikatni Yuklab Olish
        </button>
      </div>
    </div>
  );
};
