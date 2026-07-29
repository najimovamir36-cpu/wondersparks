import React, { useState } from 'react';
import { motion } from 'motion/react';

export interface TreeStage {
  index: number;
  label: string;
  nextAt: number | null; // keyingi bosqich uchun kerakli yulduzlar (null = maksimal)
}

export const STAGE_THRESHOLDS = [0, 5, 15, 30, 55, 85];
const STAGE_LABELS = [
  "Urug'cha",
  'Mitti Nihol',
  'Yosh Nihol',
  "O'sayotgan Daraxt",
  'Gullagan Daraxt',
  'Mevali Sehrli Daraxt',
];

export function getTreeStage(stars: number): TreeStage {
  let index = 0;
  for (let i = 0; i < STAGE_THRESHOLDS.length; i++) {
    if (stars >= STAGE_THRESHOLDS[i]) index = i;
  }
  const nextAt = index < STAGE_THRESHOLDS.length - 1 ? STAGE_THRESHOLDS[index + 1] : null;
  return { index, label: STAGE_LABELS[index], nextAt };
}

interface GrowingTreeProps {
  stars: number;
  calmMode?: boolean;
  onWater?: () => void;
}

const GROUND_Y = 210;
const CX = 110;

// Barg pozitsiyalarini oltin burchak (phyllotaxis) bo'yicha barqaror hisoblaymiz
function leafPositions(count: number, radius: number) {
  const spots: { x: number; y: number }[] = [];
  const golden = 2.399963229; // radians
  for (let i = 0; i < count; i++) {
    const a = i * golden;
    const r = radius * Math.sqrt((i + 1) / count);
    spots.push({ x: CX + r * Math.cos(a), y: -r * Math.sin(a) * 0.85 });
  }
  return spots;
}

export const GrowingTree: React.FC<GrowingTreeProps> = ({ stars, calmMode = false, onWater }) => {
  const [drops, setDrops] = useState<number[]>([]);
  const stage = getTreeStage(stars);

  // Uzluksiz o'sish darajasi (0..1)
  const growth = Math.min(stars / 85, 1);
  const trunkH = 26 + growth * 120;          // poya balandligi
  const trunkW = 7 + growth * 15;            // poya kengligi
  const canopyR = stage.index >= 1 ? 22 + growth * 66 : 0; // shox-barg radiusi
  const canopyY = GROUND_Y - trunkH;         // shox-barg markazi (y)

  const leafCount = [0, 5, 10, 18, 28, 34][stage.index];
  const leaves = leafPositions(leafCount, canopyR);
  const showFlowers = stage.index >= 4;
  const showFruits = stage.index >= 5;

  const flowerSpots = showFlowers
    ? Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2;
        return { x: CX + canopyR * 0.72 * Math.cos(a), y: canopyY + canopyR * 0.55 * Math.sin(a) - canopyR * 0.35 };
      })
    : [];
  const fruitSpots = showFruits
    ? Array.from({ length: 5 }, (_, i) => {
        const a = (i / 5) * Math.PI * 2 + 0.5;
        return { x: CX + canopyR * 0.6 * Math.cos(a), y: canopyY + canopyR * 0.4 * Math.sin(a) };
      })
    : [];

  const handleWater = () => {
    onWater?.();
    const id = Date.now();
    setDrops(prev => [...prev, id]);
    window.setTimeout(() => setDrops(prev => prev.filter(d => d !== id)), 1400);
  };

  const t = (delay: number) => (calmMode ? { duration: 0 } : { duration: 0.5, delay });

  return (
    <button
      onClick={handleWater}
      aria-label="Sehrli bilim daraxtini sug'orib o'stiring"
      className="relative w-full max-w-[280px] mx-auto cursor-pointer select-none focus:outline-none"
    >
      <motion.svg
        viewBox="0 0 220 240"
        className="w-full h-auto drop-shadow-md"
        animate={calmMode ? {} : { rotate: [0, -0.6, 0.6, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
      >
        {/* Osmon doirasi foni */}
        <defs>
          <radialGradient id="tg-sky" cx="50%" cy="35%" r="75%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#d1fae5" />
          </radialGradient>
          <linearGradient id="tg-trunk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a16207" />
            <stop offset="50%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        </defs>

        {/* Tuproq tepaligi */}
        <ellipse cx={CX} cy={GROUND_Y + 6} rx="80" ry="18" fill="#65a30d" />
        <ellipse cx={CX} cy={GROUND_Y + 12} rx="80" ry="14" fill="#4d7c0f" />

        {/* Poya */}
        {stage.index >= 1 ? (
          <motion.path
            d={`M ${CX - trunkW / 2} ${GROUND_Y}
                C ${CX - trunkW / 2 - 3} ${canopyY + trunkH * 0.4}, ${CX - trunkW / 4} ${canopyY + 10}, ${CX} ${canopyY}
                C ${CX + trunkW / 4} ${canopyY + 10}, ${CX + trunkW / 2 + 3} ${canopyY + trunkH * 0.4}, ${CX + trunkW / 2} ${GROUND_Y} Z`}
            fill="url(#tg-trunk)"
            initial={false}
            animate={{ opacity: 1 }}
            transition={t(0)}
          />
        ) : (
          // Urug'/nihol tepasi
          <g>
            <path d={`M ${CX} ${GROUND_Y} q -2 -18 0 -26`} stroke="#65a30d" strokeWidth="4" fill="none" strokeLinecap="round" />
            <ellipse cx={CX - 6} cy={GROUND_Y - 22} rx="9" ry="5" fill="#4ade80" transform={`rotate(-30 ${CX - 6} ${GROUND_Y - 22})`} />
            <ellipse cx={CX + 6} cy={GROUND_Y - 24} rx="9" ry="5" fill="#22c55e" transform={`rotate(30 ${CX + 6} ${GROUND_Y - 24})`} />
          </g>
        )}

        {/* Barglar (shox-barg) */}
        {leaves.map((p, i) => (
          <motion.circle
            key={`leaf-${stage.index}-${i}`}
            cx={p.x}
            cy={canopyY + p.y}
            r={13 - (i / leafCount) * 4}
            fill={i % 3 === 0 ? '#16a34a' : i % 3 === 1 ? '#22c55e' : '#4ade80'}
            initial={calmMode ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={t(0.15 + i * 0.02)}
            style={{ transformOrigin: `${p.x}px ${canopyY + p.y}px` }}
          />
        ))}

        {/* Gullar */}
        {flowerSpots.map((p, i) => (
          <motion.g
            key={`flower-${i}`}
            initial={calmMode ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={t(0.6 + i * 0.05)}
            style={{ transformOrigin: `${p.x}px ${p.y}px` }}
          >
            {[0, 72, 144, 216, 288].map(deg => (
              <ellipse key={deg} cx={p.x} cy={p.y - 4} rx="2.6" ry="4.2" fill="#f9a8d4"
                transform={`rotate(${deg} ${p.x} ${p.y})`} />
            ))}
            <circle cx={p.x} cy={p.y} r="2.4" fill="#fbbf24" />
          </motion.g>
        ))}

        {/* Mevalar (olma) */}
        {fruitSpots.map((p, i) => (
          <motion.circle
            key={`fruit-${i}`}
            cx={p.x}
            cy={p.y}
            r="6"
            fill="#ef4444"
            stroke="#b91c1c"
            strokeWidth="1"
            initial={calmMode ? false : { y: -6, scale: 0 }}
            animate={{ y: 0, scale: 1 }}
            transition={t(0.8 + i * 0.08)}
          />
        ))}

        {/* Sug'orish tomchilari */}
        {drops.map(id => (
          <motion.g key={id}>
            {[0, 1, 2].map(k => (
              <motion.circle
                key={k}
                cx={CX - 20 + k * 20}
                r="3.5"
                fill="#38bdf8"
                initial={{ cy: 10, opacity: 0.9 }}
                animate={{ cy: canopyY - 6, opacity: 0 }}
                transition={{ duration: 0.9, delay: k * 0.08 }}
              />
            ))}
          </motion.g>
        ))}
      </motion.svg>
    </button>
  );
};
