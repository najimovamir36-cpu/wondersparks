import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Trophy, RotateCcw, Zap, Hand } from 'lucide-react';
import { UserSettings } from '../types';
import { soundFx } from '../lib/sound';
import { recordGamePlayed } from '../lib/achievements';

interface TrafficGameProps {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

type Phase = 'idle' | 'waiting' | 'go' | 'tooSoon' | 'result';

const TOTAL_ROUNDS = 5;

export const TrafficLightGame: React.FC<TrafficGameProps> = ({ onAddStars, settings }) => {
  const [phase, setPhase] = useState<Phase>('idle');
  const [round, setRound] = useState(0);
  const [reaction, setReaction] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(() => {
    try { const v = localStorage.getItem('wondersparks_traffic_best'); return v ? Number(v) : null; } catch { return null; }
  });
  const [earned, setEarned] = useState(0);

  const timerRef = useRef<number | null>(null);
  const goTimeRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const startRound = () => {
    setPhase('waiting');
    setReaction(null);
    soundFx.pop(settings.soundEnabled);
    const delay = 1500 + Math.random() * 3000; // 1.5s - 4.5s
    timerRef.current = window.setTimeout(() => {
      goTimeRef.current = performance.now();
      setPhase('go');
      soundFx.chime(settings.soundEnabled);
    }, delay);
  };

  const handleTap = () => {
    if (phase === 'idle' || phase === 'result' || phase === 'tooSoon') {
      // Keyingi/boshlash
      if (round >= TOTAL_ROUNDS) return; // natija ekranida "Qayta" ishlatiladi
      startRound();
      return;
    }

    if (phase === 'waiting') {
      // Juda erta bosdi — qizil chiroqda!
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setPhase('tooSoon');
      soundFx.pop(settings.soundEnabled);
      return;
    }

    if (phase === 'go') {
      const ms = Math.round(performance.now() - goTimeRef.current);
      setReaction(ms);
      setBest(prev => {
        const nb = prev === null ? ms : Math.min(prev, ms);
        try { localStorage.setItem('wondersparks_traffic_best', String(nb)); } catch (e) {}
        return nb;
      });
      const reward = ms < 400 ? 3 : ms < 700 ? 2 : 1;
      setEarned(prev => prev + reward);
      onAddStars(reward);
      const nextRound = round + 1;
      setRound(nextRound);
      setPhase('result');
      if (nextRound >= TOTAL_ROUNDS) {
        recordGamePlayed();
        soundFx.fanfare(settings.soundEnabled);
        try {
          confetti({ particleCount: 100, spread: 75, origin: { y: 0.6 } });
        } catch (e) {}
      } else {
        soundFx.chime(settings.soundEnabled);
      }
    }
  };

  const resetGame = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase('idle');
    setRound(0);
    setReaction(null);
    try { const v = localStorage.getItem('wondersparks_traffic_best'); setBest(v ? Number(v) : null); } catch { setBest(null); }
    setEarned(0);
    soundFx.pop(settings.soundEnabled);
  };

  const finished = round >= TOTAL_ROUNDS && phase === 'result';

  // Chiroq holati
  const lights = {
    red: phase === 'waiting' || phase === 'tooSoon',
    yellow: phase === 'idle',
    green: phase === 'go',
  };

  const bigLabel =
    phase === 'idle' ? "Boshlash uchun bosing" :
    phase === 'waiting' ? "Kuting... Qizil chiroq! 🔴" :
    phase === 'go' ? "YUR! Tez bosing! 🟢" :
    phase === 'tooSoon' ? "Shoshmang! Qizilda to'xtaymiz 🚦" :
    reaction !== null ? `Zo'r! ${reaction} ms 🎉` : "";

  const bigColor =
    phase === 'go' ? 'bg-emerald-400 border-emerald-600 text-emerald-100' :
    phase === 'waiting' ? 'bg-red-400 border-red-600 text-white' :
    phase === 'tooSoon' ? 'bg-red-500 border-red-700 text-white' :
    'bg-amber-500/25 border-amber-500 text-amber-100';

  return (
    <div className="space-y-8 pb-24">
      {/* Banner */}
      <div className="glass-card border rounded-3xl p-6 md:p-8 shadow-xl text-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-black/30 border border-red-400 rounded-full px-3.5 py-1 text-xs font-black uppercase text-red-200">
            <Zap className="w-4 h-4 text-red-600" /> Tezkor Reaksiya
          </span>
          <h2 className="text-3xl md:text-4xl font-black">
            Svetofor Reaksiyasi
          </h2>
          <p className="text-sm md:text-base font-bold text-slate-300 max-w-xl">
            Yashil chiroq yonganda tugmani imkon qadar tez bosing! Qizil chiroqda esa sabr qiling — bosmang! 🚦
          </p>
        </div>

        <div className="text-5xl">🚦</div>
      </div>

      {/* Game board */}
      <div className="glass-card rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
        {/* Stats */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <span className="inline-flex items-center gap-1.5 bg-amber-500/15 border-2 border-amber-300 text-amber-100 font-black text-sm px-4 py-2 rounded-2xl">
            <Trophy className="w-5 h-5 text-amber-600" /> Bosqich: {Math.min(round, TOTAL_ROUNDS)} / {TOTAL_ROUNDS}
          </span>
          {best !== null && (
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/15 border-2 border-emerald-300 text-emerald-100 font-black text-sm px-4 py-2 rounded-2xl">
              <Zap className="w-4 h-4 text-emerald-600" /> Eng tez: {best} ms
            </span>
          )}
          <button
            onClick={resetGame}
            className="flex items-center gap-1.5 bg-slate-500/15 hover:bg-slate-500/20 text-slate-200 font-black text-xs px-3.5 py-2 rounded-2xl border border-slate-200 cursor-pointer min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" /> Qayta
          </button>
        </div>

        {/* Traffic light */}
        <div className="flex justify-center">
          <div className="bg-slate-800 rounded-3xl p-4 flex flex-col items-center gap-3 border-4 border-slate-900 shadow-2xl">
            <motion.span
              animate={lights.red ? { scale: [1, 1.15, 1] } : {}}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className={`w-16 h-16 rounded-full border-4 ${lights.red ? 'bg-red-500 border-red-300 shadow-[0_0_25px_#ef4444]' : 'bg-red-900/40 border-red-950'}`}
            />
            <span className={`w-16 h-16 rounded-full border-4 ${lights.yellow ? 'bg-amber-400 border-amber-200 shadow-[0_0_25px_#f59e0b]' : 'bg-amber-900/40 border-amber-950'}`} />
            <motion.span
              animate={lights.green ? { scale: [1, 1.15, 1] } : {}}
              transition={{ repeat: Infinity, duration: 0.6 }}
              className={`w-16 h-16 rounded-full border-4 ${lights.green ? 'bg-emerald-500 border-emerald-200 shadow-[0_0_30px_#10b981]' : 'bg-emerald-900/40 border-emerald-950'}`}
            />
          </div>
        </div>

        {/* Big action button */}
        {!finished ? (
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleTap}
            className={`w-full py-8 rounded-3xl border-4 font-black text-xl md:text-2xl shadow-xl cursor-pointer transition-colors flex items-center justify-center gap-3 ${bigColor}`}
          >
            <Hand className="w-7 h-7" /> {bigLabel}
          </motion.button>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-6 space-y-4"
          >
            <Trophy className="w-20 h-20 text-amber-500 mx-auto animate-bounce" />
            <h3 className="text-3xl font-black text-slate-100">O'yin tugadi! 🎉</h3>
            <p className="text-lg font-black text-emerald-700">Eng tez reaksiya: {best} ms</p>
            <div className="inline-flex items-center gap-2 bg-amber-500/15 border-2 border-amber-400 px-4 py-2 rounded-full text-base font-black text-amber-100">
              <Trophy className="w-5 h-5 text-amber-600" /> +{earned} Yulduz qozondingiz!
            </div>
            <div>
              <button
                onClick={resetGame}
                className="mt-2 inline-flex items-center gap-2 bg-red-400 hover:bg-red-500 text-slate-900 font-black py-3.5 px-8 rounded-2xl shadow-[0_4px_0_#b91c1c] active:translate-y-1 active:shadow-none transition-all cursor-pointer min-h-[52px]"
              >
                <RotateCcw className="w-5 h-5" /> Yana O'ynash
              </button>
            </div>
          </motion.div>
        )}

        {/* Hint under button when result (not finished) */}
        {phase === 'result' && !finished && (
          <p className="text-center text-sm font-bold text-slate-500">
            Keyingi bosqich uchun tugmani bosing 👆
          </p>
        )}
        {phase === 'tooSoon' && (
          <p className="text-center text-sm font-black text-red-600">
            Qizil chiroqda to'xtash kerak! Qayta urinib ko'ring — tugmani bosing.
          </p>
        )}
      </div>
    </div>
  );
};
