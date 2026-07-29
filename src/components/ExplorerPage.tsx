import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Globe, Sun, Volume2, Sparkles, Compass, Zap, Droplets, Sun as SunIcon, CheckCircle } from 'lucide-react';
import { PLANETS_DATA, ANIMALS_DATA } from '../data/mockData';
import { UserSettings } from '../types';
import { soundFx } from '../lib/sound';
import { recordPlanetSeen, recordAnimalSound } from '../lib/achievements';

interface ExplorerPageProps {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

export const ExplorerPage: React.FC<ExplorerPageProps> = ({ onAddStars, settings }) => {
  const [activeTab, setActiveTab] = useState<'space' | 'animals' | 'experiments'>('space');
  const [selectedPlanetIndex, setSelectedPlanetIndex] = useState(3); // Earth
  const [gravityJumpHeight, setGravityJumpHeight] = useState(1);
  const [activeAnimal, setActiveAnimal] = useState<number | null>(null);

  // Experiment 1: Color Mixer
  const [color1, setColor1] = useState<'red' | 'blue' | 'yellow'>('red');
  const [color2, setColor2] = useState<'red' | 'blue' | 'yellow'>('yellow');

  // Experiment 2: Plant Simulator
  const [sunlight, setSunlight] = useState(false);
  const [water, setWater] = useState(false);

  const currentPlanet = PLANETS_DATA[selectedPlanetIndex];

  const handleTestGravity = () => {
    soundFx.boing(settings.soundEnabled);
    let multiplier = 1;
    if (currentPlanet.name.includes('Jupiter')) multiplier = 0.4;
    else if (currentPlanet.name.includes('Mercury') || currentPlanet.name.includes('Mars')) multiplier = 2.5;
    else if (currentPlanet.name.includes('Sun')) multiplier = 0.1;
    setGravityJumpHeight(multiplier);
    onAddStars(2);
  };

  const handleAnimalClick = (idx: number, freq: number) => {
    setActiveAnimal(idx);
    soundFx.playNote(freq, settings.soundEnabled);
    onAddStars(2);
    recordAnimalSound();
  };

  // Color mix output helper
  const getMixedColor = () => {
    if (color1 === color2) return { name: color1 === 'red' ? 'Qizil' : color1 === 'blue' ? 'Moviy' : 'Sariq', bg: color1 === 'red' ? 'bg-red-500' : color1 === 'blue' ? 'bg-blue-500' : 'bg-yellow-400', hex: '#ef4444' };
    if ((color1 === 'red' && color2 === 'yellow') || (color1 === 'yellow' && color2 === 'red')) {
      return { name: 'Yorqin Olovrang', bg: 'bg-orange-500', hex: '#f97316' };
    }
    if ((color1 === 'blue' && color2 === 'yellow') || (color1 === 'yellow' && color2 === 'blue')) {
      return { name: 'Mavjlanuvchi Yashil', bg: 'bg-emerald-500', hex: '#10b981' };
    }
    if ((color1 === 'red' && color2 === 'blue') || (color1 === 'blue' && color2 === 'red')) {
      return { name: 'Sehrli Binafsha', bg: 'bg-purple-600', hex: '#9333ea' };
    }
    return { name: 'Kamalak Aralashmasi', bg: 'bg-amber-400', hex: '#f59e0b' };
  };

  const mixed = getMixedColor();

  return (
    <div className="space-y-8 pb-24">
      {/* Explorer Header */}
      <div className="glass-card border rounded-3xl p-6 md:p-8 shadow-xl text-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-black/30 border border-indigo-400 rounded-full px-3.5 py-1 text-xs font-black uppercase text-indigo-200">
            <Compass className="w-4 h-4 text-indigo-600" /> Interaktiv Ilmiy Sayohat
          </span>
          <h2 className="text-3xl md:text-4xl font-black">
            Koinot, Tabiat va Tajribalar
          </h2>
          <p className="text-sm md:text-base font-bold text-slate-300 max-w-xl">
            Koinot sayyoralarini o'rganing, hayvonlarning ovozli sirlarini eshiting va qiziqarli rang tajribalarini o'tkazing!
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-2 bg-black/30 p-2 rounded-2xl border-2 border-indigo-300 shadow-sm">
          <button
            onClick={() => {
              soundFx.pop(settings.soundEnabled);
              setActiveTab('space');
            }}
            className={`px-4 py-2 rounded-xl font-black text-xs md:text-sm cursor-pointer min-h-[44px] flex items-center gap-1.5 ${
              activeTab === 'space'
                ? 'bg-indigo-500 text-white shadow-sm'
                : 'text-indigo-100 hover:bg-indigo-500/15'
            }`}
          >
            <Globe className="w-4 h-4" /> Koinot
          </button>
          <button
            onClick={() => {
              soundFx.pop(settings.soundEnabled);
              setActiveTab('animals');
            }}
            className={`px-4 py-2 rounded-xl font-black text-xs md:text-sm cursor-pointer min-h-[44px] flex items-center gap-1.5 ${
              activeTab === 'animals'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-amber-100 hover:bg-amber-500/15'
            }`}
          >
            <Compass className="w-4 h-4" /> Hayvonlar
          </button>
          <button
            onClick={() => {
              soundFx.pop(settings.soundEnabled);
              setActiveTab('experiments');
            }}
            className={`px-4 py-2 rounded-xl font-black text-xs md:text-sm cursor-pointer min-h-[44px] flex items-center gap-1.5 ${
              activeTab === 'experiments'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-emerald-100 hover:bg-emerald-500/15'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Tajribalar
          </button>
        </div>
      </div>

      {/* TAB 1: SPACE EXPLORER */}
      {activeTab === 'space' && (
        <div className="space-y-6">
          {/* Planet Selector Reel */}
          <div className="bg-slate-950 border-4 border-indigo-500 rounded-3xl p-6 shadow-2xl text-white space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-indigo-300 tracking-wider">
                Sayyoralarga Sayohat
              </span>
              <span className="text-xs font-bold text-indigo-200">
                Tekshirish uchun istalgan sayyorani bosing!
              </span>
            </div>

            {/* Planets Horizontal Reel */}
            <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-none">
              {PLANETS_DATA.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    soundFx.pop(settings.soundEnabled);
                    setSelectedPlanetIndex(idx);
                    recordPlanetSeen(idx);
                  }}
                  className={`flex-shrink-0 flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all cursor-pointer min-w-[90px] ${
                    selectedPlanetIndex === idx
                      ? 'bg-indigo-900 border-yellow-400 scale-105 shadow-lg shadow-indigo-500/50'
                      : 'bg-slate-900 border-slate-700 hover:border-indigo-400'
                  }`}
                >
                  <span className="text-4xl animate-bounce">{p.funEmoji}</span>
                  <span className="text-xs font-black text-white whitespace-nowrap">{p.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>

            {/* Selected Planet Deep-Dive Inspector */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900/80 border-2 border-indigo-500/50 rounded-2xl p-6">
              <div className="flex flex-col items-center justify-center space-y-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className={`w-36 h-36 md:w-44 md:h-44 rounded-full bg-gradient-to-tr ${currentPlanet.color} border-4 border-white/20 shadow-[0_0_30px_rgba(99,102,241,0.5)] flex items-center justify-center text-7xl select-none`}
                >
                  {currentPlanet.funEmoji}
                </motion.div>

                <h3 className="text-3xl font-black text-amber-300">
                  {currentPlanet.name}
                </h3>
                <span className="bg-indigo-950 border border-indigo-400 text-indigo-200 text-xs font-bold px-3 py-1 rounded-full">
                  {currentPlanet.type}
                </span>
              </div>

              <div className="space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="p-3 bg-slate-800/90 rounded-xl border border-slate-700">
                    <p className="text-xs font-black text-amber-400 uppercase">🌟 Koinot Sirlari:</p>
                    <p className="text-sm font-bold text-slate-200 mt-1">{currentPlanet.funFact}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 bg-slate-800 rounded-xl border border-slate-700">
                      <span className="font-bold text-slate-400">Harorat:</span>
                      <p className="font-black text-amber-300 text-sm">{currentPlanet.temp}</p>
                    </div>
                    <div className="p-2.5 bg-slate-800 rounded-xl border border-slate-700">
                      <span className="font-bold text-slate-400">Hajmi:</span>
                      <p className="font-black text-cyan-300 text-sm">{currentPlanet.size}</p>
                    </div>
                  </div>
                </div>

                {/* Gravity Jump Simulator Button */}
                <div className="p-4 bg-indigo-950 border-2 border-indigo-400 rounded-2xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-indigo-200 uppercase">
                      🧑‍🚀 Tortishish Kuchi Mashqi
                    </span>
                    <span className="text-xs font-black text-amber-300">
                      Sakrash Balandligi: {gravityJumpHeight * 2} Metr!
                    </span>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={handleTestGravity}
                    className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-black py-3 px-4 rounded-xl shadow-[0_3px_0_#b45309] active:translate-y-1 active:shadow-none transition-all text-sm cursor-pointer min-h-[48px]"
                  >
                    {currentPlanet.name.split(' ')[0]} da Sakrab Ko'rish 🚀
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ANIMAL WHISPERS */}
      {activeTab === 'animals' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ANIMALS_DATA.map((animal, idx) => (
            <motion.div
              key={idx}
              initial={settings.calmMode ? false : { opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, delay: settings.calmMode ? 0 : idx * 0.06 }}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleAnimalClick(idx, animal.freq)}
              className={`rounded-3xl border-4 p-6 shadow-xl cursor-pointer transition-all flex flex-col justify-between ${animal.bg} min-h-[220px]`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <motion.span
                    className="text-5xl inline-block select-none"
                    style={{ transformOrigin: 'bottom center' }}
                    animate={
                      activeAnimal === idx && !settings.calmMode
                        ? { y: [0, -14, 0], rotate: [0, -14, 14, 0], scale: [1, 1.18, 1] }
                        : { y: 0, rotate: 0, scale: 1 }
                    }
                    transition={
                      activeAnimal === idx && !settings.calmMode
                        ? { repeat: Infinity, duration: 0.6, ease: 'easeInOut' }
                        : { duration: 0.3 }
                    }
                  >
                    {animal.name.split(' ')[animal.name.split(' ').length - 1]}
                  </motion.span>
                  <span className="bg-black/30 border text-xs font-black px-3 py-1 rounded-full">
                    {animal.sound}
                  </span>
                </div>

                <h4 className="text-2xl font-black text-slate-100 mb-2">
                  {animal.name}
                </h4>

                <p className="text-xs font-bold leading-relaxed text-slate-200">
                  "{animal.funFact}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-black/10 flex items-center justify-between text-xs font-black">
                <span className="text-emerald-300">✨ Harakat: {animal.action}</span>
                <span className="p-2 bg-black/30 rounded-full shadow-sm"><Volume2 className="w-4 h-4" /></span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* TAB 3: MICRO EXPERIMENTS */}
      {activeTab === 'experiments' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Experiment 1: Liquid Color Mixer */}
          <div className="glass-card rounded-3xl p-6 shadow-xl space-y-4">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/15 text-emerald-100 text-xs font-black px-3 py-1 rounded-full border border-emerald-300">
              <Zap className="w-4 h-4 text-emerald-600" /> Kimyoviy Ranglar Laboratoriyasi
            </span>

            <h3 className="text-2xl font-black text-slate-100">
              Ranglarni Aralashtirish Laboratoriyasi 🎨
            </h3>
            <p className="text-xs font-bold text-slate-400">
              Ikkita asosiy rangni tanlang va ular sehrli tarzda qaysi rangga aylanishini ko'ring!
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black uppercase text-slate-300 mb-1">1-Rang Idishi:</label>
                <div className="flex gap-2">
                  {(['red', 'blue', 'yellow'] as const).map(c => (
                    <button
                      key={c}
                      onClick={() => setColor1(c)}
                      className={`flex-1 py-3 rounded-xl font-black text-xs uppercase cursor-pointer ${
                        color1 === c ? 'ring-4 ring-emerald-400 font-extrabold scale-105' : 'opacity-70'
                      } ${c === 'red' ? 'bg-red-500 text-white' : c === 'blue' ? 'bg-blue-500 text-white' : 'bg-yellow-400 text-black'}`}
                    >
                      {c === 'red' ? 'Qizil' : c === 'blue' ? 'Moviy' : 'Sariq'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-300 mb-1">2-Rang Idishi:</label>
                <div className="flex gap-2">
                  {(['red', 'blue', 'yellow'] as const).map(c => (
                    <button
                      key={c}
                      onClick={() => setColor2(c)}
                      className={`flex-1 py-3 rounded-xl font-black text-xs uppercase cursor-pointer ${
                        color2 === c ? 'ring-4 ring-emerald-400 font-extrabold scale-105' : 'opacity-70'
                      } ${c === 'red' ? 'bg-red-500 text-white' : c === 'blue' ? 'bg-blue-500 text-white' : 'bg-yellow-400 text-black'}`}
                    >
                      {c === 'red' ? 'Qizil' : c === 'blue' ? 'Moviy' : 'Sariq'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Flask Result Stage */}
            <div className={`p-6 rounded-2xl ${mixed.bg} text-white text-center font-black text-2xl shadow-lg border-4 border-white/20 space-y-1 transition-all`}>
              <p className="text-xs uppercase font-bold text-white/80">Aralashma Natijasi:</p>
              <p className="text-3xl filter drop-shadow-md">{mixed.name}</p>
            </div>
          </div>

          {/* Experiment 2: Photosynthesis Plant Simulator */}
          <div className="glass-card border-4 border-emerald-300 rounded-3xl p-6 shadow-xl space-y-4">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-100 text-xs font-black px-3 py-1 rounded-full border border-emerald-300">
              <SunIcon className="w-4 h-4 text-emerald-700" /> Botanika Laboratoriyasi
            </span>

            <h3 className="text-2xl font-black text-emerald-100">
              Fotosintez va O'simlik Laboratoriyasi 🌿
            </h3>
            <p className="text-xs font-bold text-emerald-300">
              O'simlikka quyosh nuri va suv bering va u kislorod va shirin mevalar yetishtirishini kuzating!
            </p>

            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setSunlight(prev => !prev)}
                className={`flex-1 py-3 px-4 rounded-2xl border-3 font-black text-sm flex items-center justify-center gap-2 cursor-pointer transition-all min-h-[50px] ${
                  sunlight ? 'bg-amber-400 border-amber-500 text-amber-100 shadow-md' : 'bg-white/5 border-lime-400/20 text-amber-100'
                }`}
              >
                <SunIcon className="w-5 h-5" /> Quyosh {sunlight ? 'BOR ☀️' : 'YO\'Q'}
              </button>

              <button
                onClick={() => setWater(prev => !prev)}
                className={`flex-1 py-3 px-4 rounded-2xl border-3 font-black text-sm flex items-center justify-center gap-2 cursor-pointer transition-all min-h-[50px] ${
                  water ? 'bg-cyan-400 border-cyan-500 text-cyan-100 shadow-md' : 'bg-white/5 border-lime-400/20 text-cyan-100'
                }`}
              >
                <Droplets className="w-5 h-5" /> Suv {water ? 'BOR 💧' : 'YO\'Q'}
              </button>
            </div>

            {/* Plant Stage */}
            <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3 min-h-[160px]">
              <div className="text-7xl animate-pulse">
                {sunlight && water ? '🫐🌳🍓' : sunlight ? '🌿☀️' : water ? '🌱💧' : '🌱'}
              </div>

              <p className="text-sm font-black text-emerald-100">
                {sunlight && water
                  ? '🎉 Fotosintez Muvaffaqiyatli! O\'simligingiz shirin mevalar va toza kislorod ishlab chiqardi! 🍓💨'
                  : 'Sehrli mevalar o\'sishi uchun ham Quyosh ☀️ ham Suv 💧 ulashing!'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
