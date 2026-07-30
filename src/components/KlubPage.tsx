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
    const W = 1480, H = 1040;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const A = (getComputedStyle(document.documentElement).getPropertyValue('--ws-accent').trim() || '#7ee61a');
    const cx = W / 2;

    // --- Fon ---
    ctx.fillStyle = '#0a0f0a'; ctx.fillRect(0, 0, W, H);
    let g = ctx.createRadialGradient(cx, -40, 60, cx, 360, 900);
    g.addColorStop(0, 'rgba(126,230,26,0.16)'); g.addColorStop(1, 'rgba(10,15,10,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // burchak yon panellari
    ctx.fillStyle = 'rgba(255,255,255,0.02)';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(230, 0); ctx.lineTo(120, H / 2); ctx.lineTo(230, H); ctx.lineTo(0, H); ctx.fill();
    ctx.beginPath(); ctx.moveTo(W, 0); ctx.lineTo(W - 230, 0); ctx.lineTo(W - 120, H / 2); ctx.lineTo(W - 230, H); ctx.lineTo(W, H); ctx.fill();

    // --- Yashil burchakli ramka ---
    ctx.strokeStyle = A; ctx.lineWidth = 4; ctx.shadowColor = A; ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.moveTo(70, 130); ctx.lineTo(70, 40); ctx.lineTo(cx - 120, 40); ctx.lineTo(cx - 60, 95);
    ctx.moveTo(cx + 120, 40); ctx.lineTo(W - 70, 40); ctx.lineTo(W - 70, 130);
    ctx.moveTo(W - 70, H - 130); ctx.lineTo(W - 70, H - 40); ctx.lineTo(cx + 120, H - 40);
    ctx.moveTo(cx - 120, H - 40); ctx.lineTo(70, H - 40); ctx.lineTo(70, H - 130);
    ctx.stroke();
    // ichki yon "shevron"
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(110, 190); ctx.lineTo(40, H / 2); ctx.lineTo(110, H - 190); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W - 110, 190); ctx.lineTo(W - 40, H / 2); ctx.lineTo(W - 110, H - 190); ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.textAlign = 'center';

    // --- Spark logo (4 nurli yulduz) ---
    const spark = (sx: number, sy: number, s: number, col: string) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(sx, sy - s); ctx.quadraticCurveTo(sx + s * 0.18, sy - s * 0.18, sx + s, sy);
      ctx.quadraticCurveTo(sx + s * 0.18, sy + s * 0.18, sx, sy + s);
      ctx.quadraticCurveTo(sx - s * 0.18, sy + s * 0.18, sx - s, sy);
      ctx.quadraticCurveTo(sx - s * 0.18, sy - s * 0.18, sx, sy - s);
      ctx.fill();
    };
    spark(cx, 100, 34, A);
    spark(cx + 34, 80, 12, '#ffffff');

    // WonderSparks
    ctx.font = '800 40px Arial';
    ctx.textAlign = 'center';
    const wm = ctx.measureText('Wonder'); const sm = ctx.measureText('Sparks');
    const totalW = wm.width + sm.width; const startX = cx - totalW / 2;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff'; ctx.fillText('Wonder', startX, 185);
    ctx.fillStyle = A; ctx.fillText('Sparks', startX + wm.width, 185);
    ctx.textAlign = 'center';

    // SERTIFIKAT
    ctx.fillStyle = '#ffffff'; ctx.font = '900 130px Arial';
    ctx.fillText('SERTIFIKAT', cx, 320);
    // yashil porlash chizig'i
    g = ctx.createLinearGradient(cx - 380, 0, cx + 380, 0);
    g.addColorStop(0, 'rgba(126,230,26,0)'); g.addColorStop(0.5, A); g.addColorStop(1, 'rgba(126,230,26,0)');
    ctx.fillStyle = g; ctx.fillRect(cx - 380, 350, 760, 4);

    // Subtitle
    ctx.fillStyle = '#e6f5e0'; ctx.font = '600 34px Arial';
    ctx.fillText('Ushbu sertifikat quyidagi yosh izlanuvchiga', cx, 420);
    ctx.fillText('faol o‘qishi va yutuqlari uchun taqdim etiladi', cx, 465);

    // Ism
    ctx.fillStyle = A; ctx.font = '900 82px Arial'; ctx.shadowColor = A; ctx.shadowBlur = 20;
    ctx.fillText((certName || 'Bilimdon Qahramon').toUpperCase(), cx, 560);
    ctx.shadowBlur = 0;

    // Divider + romb
    ctx.strokeStyle = 'rgba(126,230,26,0.4)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 260, 600); ctx.lineTo(cx - 30, 600); ctx.moveTo(cx + 30, 600); ctx.lineTo(cx + 260, 600); ctx.stroke();
    ctx.fillStyle = A; ctx.save(); ctx.translate(cx, 600); ctx.rotate(Math.PI / 4); ctx.fillRect(-7, -7, 14, 14); ctx.restore();

    // --- 5 ta ko'rsatkich ---
    const stats: [string, string, string][] = [
      ['star', String(stars), 'YULDUZ'],
      ['flame', String(streak), 'KUN SERIYA'],
      ['medal', String(unlockedBadges), 'NISHON'],
      ['page', String(lessons), 'SABOQ'],
      ['clock', String(minutes), 'DAQIQA'],
    ];
    const colW = 200; const rowY = 690; const startCol = cx - (colW * 5) / 2 + colW / 2;
    ctx.strokeStyle = A; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const icon = (kind: string, ix: number, iy: number) => {
      ctx.save(); ctx.strokeStyle = A; ctx.fillStyle = A; ctx.lineWidth = 3.5;
      if (kind === 'star') {
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const a1 = -Math.PI / 2 + i * (2 * Math.PI / 5); const a2 = a1 + Math.PI / 5;
          const R = 18, r = 8;
          ctx[i === 0 ? 'moveTo' : 'lineTo'](ix + Math.cos(a1) * R, iy + Math.sin(a1) * R);
          ctx.lineTo(ix + Math.cos(a2) * r, iy + Math.sin(a2) * r);
        }
        ctx.closePath(); ctx.stroke();
      } else if (kind === 'flame') {
        ctx.beginPath(); ctx.moveTo(ix, iy - 20);
        ctx.quadraticCurveTo(ix + 16, iy - 4, ix + 12, iy + 8);
        ctx.quadraticCurveTo(ix + 10, iy + 20, ix, iy + 20);
        ctx.quadraticCurveTo(ix - 10, iy + 20, ix - 12, iy + 8);
        ctx.quadraticCurveTo(ix - 14, iy - 2, ix, iy - 20); ctx.stroke();
      } else if (kind === 'medal') {
        ctx.beginPath(); ctx.moveTo(ix - 9, iy - 20); ctx.lineTo(ix - 3, iy - 2); ctx.moveTo(ix + 9, iy - 20); ctx.lineTo(ix + 3, iy - 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(ix, iy + 6, 13, 0, Math.PI * 2); ctx.stroke();
      } else if (kind === 'page') {
        ctx.beginPath(); ctx.moveTo(ix - 13, iy - 17); ctx.lineTo(ix + 7, iy - 17); ctx.lineTo(ix + 14, iy - 10); ctx.lineTo(ix + 14, iy + 18); ctx.lineTo(ix - 13, iy + 18); ctx.closePath(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ix - 6, iy - 3); ctx.lineTo(ix + 8, iy - 3); ctx.moveTo(ix - 6, iy + 6); ctx.lineTo(ix + 8, iy + 6); ctx.stroke();
      } else if (kind === 'clock') {
        ctx.beginPath(); ctx.arc(ix, iy + 3, 15, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ix - 6, iy - 18); ctx.lineTo(ix + 6, iy - 18); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ix, iy + 3); ctx.lineTo(ix, iy - 5); ctx.moveTo(ix, iy + 3); ctx.lineTo(ix + 8, iy + 3); ctx.stroke();
      }
      ctx.restore();
    };
    stats.forEach((s, i) => {
      const colX = startCol + i * colW;
      icon(s[0], colX - 34, rowY + 14);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#ffffff'; ctx.font = '800 40px Arial';
      ctx.fillText(s[1], colX - 8, rowY + 2);
      ctx.fillStyle = A; ctx.font = '700 20px Arial';
      ctx.fillText(s[2], colX - 8, rowY + 34);
      ctx.textAlign = 'center';
      if (i < stats.length - 1) {
        ctx.strokeStyle = 'rgba(126,230,26,0.35)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(colX + colW / 2 - 10, rowY - 26); ctx.lineTo(colX + colW / 2 - 10, rowY + 34); ctx.stroke();
      }
    });

    // Sana + url
    const d = new Date();
    const dateStr = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
    ctx.fillStyle = A; ctx.font = '700 30px Arial'; ctx.fillText(dateStr, cx, 790);
    ctx.strokeStyle = 'rgba(126,230,26,0.4)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cx - 170, 805); ctx.lineTo(cx - 60, 805); ctx.moveTo(cx + 60, 805); ctx.lineTo(cx + 170, 805); ctx.stroke();
    ctx.fillStyle = '#94a3b8'; ctx.font = '600 22px Arial'; ctx.fillText('wondersparks.app', cx, 832);

    // --- Imzo (chap past) ---
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(180, 880);
    ctx.bezierCurveTo(230, 840, 250, 920, 300, 875);
    ctx.bezierCurveTo(340, 845, 360, 905, 410, 870);
    ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = '800 22px Arial'; ctx.textAlign = 'left';
    ctx.fillText('WONDERSPARKS JAMOASI', 180, 935);
    ctx.fillStyle = '#94a3b8'; ctx.font = '600 18px Arial';
    ctx.fillText('Ta’lim va rivojlanish uchun', 180, 965);
    ctx.textAlign = 'center';

    // --- Oltin muhr (markaz past) ---
    const sealX = cx, sealY = 910, sealR = 78;
    const gold = ctx.createRadialGradient(sealX - 20, sealY - 20, 10, sealX, sealY, sealR);
    gold.addColorStop(0, '#fde68a'); gold.addColorStop(0.5, '#d4a017'); gold.addColorStop(1, '#8a5a00');
    // tishli chekka
    ctx.fillStyle = '#b8860b';
    ctx.beginPath();
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2; const rr = i % 2 === 0 ? sealR + 8 : sealR;
      ctx[i === 0 ? 'moveTo' : 'lineTo'](sealX + Math.cos(a) * rr, sealY + Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(sealX, sealY, sealR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sealX, sealY, sealR - 12, 0, Math.PI * 2); ctx.stroke();
    spark(sealX, sealY - 2, 22, '#fff8e1'); spark(sealX + 20, sealY - 18, 8, '#ffffff');
    // aylana matn
    const arcText = (txt: string, r: number, a0: number, a1: number, flip: boolean) => {
      ctx.save(); ctx.fillStyle = '#5a3d00'; ctx.font = '800 13px Arial'; ctx.textAlign = 'center';
      const step = (a1 - a0) / (txt.length - 1);
      for (let i = 0; i < txt.length; i++) {
        const a = a0 + step * i; ctx.save();
        ctx.translate(sealX + Math.cos(a) * r, sealY + Math.sin(a) * r);
        ctx.rotate(a + (flip ? -Math.PI / 2 : Math.PI / 2));
        ctx.fillText(txt[i], 0, 0); ctx.restore();
      }
      ctx.restore();
    };
    arcText('WONDERSPARKS', sealR - 22, Math.PI * 1.25, Math.PI * 1.75, false);
    arcText('RASMIY SERTIFIKAT', sealR - 22, Math.PI * 0.78, Math.PI * 0.22, true);

    // --- QR + raqam (o'ng past) ---
    const qx = W - 340, qy = 850, qs = 120;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(qx, qy, qs, qs);
    const cells = 15, cell = qs / cells;
    ctx.fillStyle = '#0a0f0a';
    let seed = stars * 31 + minutes * 17 + lessons * 7 + unlockedBadges * 13 + 12345;
    const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    for (let r = 0; r < cells; r++) for (let c = 0; c < cells; c++) { if (rnd() > 0.55) ctx.fillRect(qx + c * cell, qy + r * cell, cell, cell); }
    // burchak markerlari
    const marker = (mx: number, my: number) => {
      ctx.fillStyle = '#0a0f0a'; ctx.fillRect(mx, my, cell * 4, cell * 4);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(mx + cell, my + cell, cell * 2, cell * 2);
      ctx.fillStyle = '#0a0f0a'; ctx.fillRect(mx + cell * 1.5, my + cell * 1.5, cell, cell);
    };
    marker(qx, qy); marker(qx + qs - cell * 4, qy); marker(qx, qy + qs - cell * 4);
    // raqam
    const num = String((stars * 31 + minutes * 17 + lessons * 7 + unlockedBadges * 13) % 1000000).padStart(6, '0');
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    ctx.textAlign = 'center'; ctx.fillStyle = '#e6f5e0'; ctx.font = '700 22px Arial';
    ctx.fillText(`WS-${iso}-${num}`, qx + qs / 2, qy + qs + 34);
    ctx.fillStyle = A; ctx.font = '700 16px Arial';
    ctx.fillText('SERTIFIKAT RAQAMI', qx + qs / 2, qy + qs + 58);

    const out = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = out; a.download = 'wondersparks-sertifikat.png'; a.click();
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
