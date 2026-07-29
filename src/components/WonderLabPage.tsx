import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Send, Volume2, HelpCircle, CheckCircle, Lightbulb, RefreshCw } from 'lucide-react';
import { SparkyAvatar } from './SparkyAvatar';
import { SparkyEmotion, UserSettings } from '../types';
import { soundFx, speakText } from '../lib/sound';
import { recordSparkyQuestion } from '../lib/achievements';
import { CURIOSITY_FACTS } from '../data/mockData';

interface WonderLabPageProps {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

export const WonderLabPage: React.FC<WonderLabPageProps> = ({ onAddStars, settings }) => {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [sparkyResponse, setSparkyResponse] = useState<string | null>(null);
  const [followUps, setFollowUps] = useState<string[]>([]);
  const [sparkyEmotion, setSparkyEmotion] = useState<SparkyEmotion>('happy');
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);

  const sampleQuestions = [
    "Nima uchun osmon ko'k rangda?",
    "Qushlar qanday qilib baland uchishadi?",
    "Mushuklar nega maza qilib poylaydi?",
    "Sovun pufagi nega yumaloq?",
    "Nega kuzda barglar sarg'ayadi?"
  ];

  const handleAskSparky = async (customPrompt?: string) => {
    const textToAsk = customPrompt || question;
    if (!textToAsk.trim()) return;

    setLoading(true);
    setSparkyEmotion('thinking');
    soundFx.pop(settings.soundEnabled);

    try {
      const res = await fetch('/api/sparky/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToAsk, category: 'curiosity' })
      });

      const data = await res.json();
      setSparkyResponse(data.reply || "Sparky sizning qiziquvchanligingizni juda yaxshi ko'radi!");
      setFollowUps(data.followUps || []);
      setSparkyEmotion((data.emotion as SparkyEmotion) || 'starry');
      
      onAddStars(3);
      recordSparkyQuestion();
      soundFx.chime(settings.soundEnabled);

      if (settings.voiceEnabled) {
        speakText(data.reply, true);
      }
    } catch (e) {
      setSparkyResponse("✨ Ooh, Sparky sehrli shoxi bilan o'ylab ko'rdi! Siz juda aqllisiz! Yana qiziqarli savol berib ko'rasizmi?");
      setSparkyEmotion('happy');
    } finally {
      setLoading(false);
    }
  };

  const handleQuizAnswer = (optionIdx: number) => {
    setSelectedQuizOption(optionIdx);
    onAddStars(5);
    soundFx.chime(settings.soundEnabled);
  };

  const currentFact = CURIOSITY_FACTS[quizIndex % CURIOSITY_FACTS.length];

  return (
    <div className="space-y-8 pb-24">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-300 border-4 border-teal-400 rounded-3xl p-6 md:p-8 shadow-xl text-teal-950 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-white/80 border border-teal-500 rounded-full px-3.5 py-1 text-xs font-black uppercase text-teal-900">
            <Sparkles className="w-4 h-4 text-teal-600" /> Sparky AI Aqlli Hamroh
          </span>
          <h2 className="text-3xl md:text-4xl font-black">
            Sparky AI Boshqarmasi
          </h2>
          <p className="text-sm md:text-base font-bold text-teal-900 max-w-xl">
            Sparky ga tabiat, koinot, hayvonot va xavfsizlik haqida istalgan savolingizni bering! U juda quvnoq tushuntirib beradi.
          </p>
        </div>

        <SparkyAvatar
          emotion={sparkyEmotion}
          size="lg"
          speechBubble={loading ? "Sparky o'ylamoqda..." : "Menga savol bering!"}
          soundEnabled={settings.soundEnabled}
        />
      </div>

      {/* Interactive AI Question Input Section */}
      <div className="bg-white border-4 border-teal-300 rounded-3xl p-6 shadow-xl space-y-4">
        <h3 className="text-xl md:text-2xl font-black text-slate-900 flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-teal-600" /> Bugun nimaga qiziqayapsiz?
        </h3>

        {/* Suggestion Chips */}
        <div className="flex flex-wrap gap-2">
          {sampleQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuestion(q);
                handleAskSparky(q);
              }}
              className="bg-teal-50 hover:bg-teal-100 border-2 border-teal-300 text-teal-950 font-bold text-xs md:text-sm px-3.5 py-2 rounded-2xl transition-all cursor-pointer min-h-[44px]"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Question Input Form */}
        <div className="flex gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAskSparky()}
            placeholder="Savolingizni bu yerga yozing (masalan: 'Quyosh qanday yonadi?')"
            className="flex-1 bg-teal-50/50 border-3 border-teal-300 rounded-2xl px-4 py-3 font-bold text-slate-900 text-base focus:outline-none focus:ring-4 focus:ring-teal-400 min-h-[52px]"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            onClick={() => handleAskSparky()}
            className="bg-teal-400 hover:bg-teal-500 text-teal-950 font-black px-6 py-3 rounded-2xl shadow-[0_4px_0_#0d9488] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2 text-base cursor-pointer min-h-[52px]"
          >
            {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            So'rash!
          </motion.button>
        </div>

        {/* Sparky AI Output Box */}
        {sparkyResponse && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 border-3 border-teal-400 rounded-3xl p-6 shadow-inner space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-black text-teal-950 text-lg">
                🐉 Sparky Aytadi:
              </span>
              <button
                onClick={() => speakText(sparkyResponse, true)}
                className="flex items-center gap-1.5 bg-teal-200 hover:bg-teal-300 text-teal-950 font-bold text-xs px-3 py-1.5 rounded-xl border border-teal-400 cursor-pointer min-h-[38px]"
              >
                <Volume2 className="w-4 h-4" /> Tinglash
              </button>
            </div>

            <p className="text-base md:text-lg font-bold text-slate-900 leading-relaxed">
              {sparkyResponse}
            </p>

            {/* Follow-up Questions */}
            {followUps.length > 0 && (
              <div className="pt-3 border-t border-teal-200 space-y-2">
                <p className="text-xs font-black text-teal-900 uppercase">
                  Sparky AI ning navbatdagi qiziqarli g'oyalari:
                </p>
                <div className="flex flex-wrap gap-2">
                  {followUps.map((fu, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setQuestion(fu);
                        handleAskSparky(fu);
                      }}
                      className="bg-white hover:bg-teal-100 border border-teal-300 text-teal-950 font-bold text-xs px-3 py-1.5 rounded-xl cursor-pointer"
                    >
                      ✨ {fu}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Curiosity Quiz & Science Card */}
      <div className="bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 border-4 border-amber-300 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 bg-amber-200 text-amber-950 text-xs font-black px-3 py-1 rounded-full border border-amber-300">
            <Lightbulb className="w-4 h-4 text-amber-700" /> Ilmiy Maza va Sir
          </span>
          <button
            onClick={() => {
              setQuizIndex(prev => prev + 1);
              setSelectedQuizOption(null);
            }}
            className="flex items-center gap-1 text-xs font-black text-amber-900 bg-amber-200/80 hover:bg-amber-200 px-3 py-1.5 rounded-xl border border-amber-300 cursor-pointer"
          >
            Navbatdagi Sir ➔
          </button>
        </div>

        <div className="space-y-2">
          <span className="text-5xl">{currentFact.icon}</span>
          <h3 className="text-2xl font-black text-amber-950">
            {currentFact.question}
          </h3>
          <p className="text-base font-bold text-slate-800 leading-relaxed">
            {currentFact.answer}
          </p>
        </div>

        <div className="bg-white border-2 border-amber-300 rounded-2xl p-4 space-y-3">
          <p className="text-xs font-black uppercase text-amber-900">
            🌟 Qiziqarli Fakt Sirlari:
          </p>
          <p className="text-sm font-bold text-slate-800">
            {currentFact.funFact}
          </p>

          <div className="pt-2">
            <p className="text-xs font-bold text-amber-800 mb-2">
              Bu fakt sizda qanday kayfiyat uyg'otdi?
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                "Juda Hayratlandim! 🤩",
                "Aqlim Lol Qoldi! 🤯",
                "Juda Bilimdonman! 🧠"
              ].map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuizAnswer(idx)}
                  className={`p-2.5 rounded-xl border-2 font-bold text-xs transition-all cursor-pointer min-h-[44px] ${
                    selectedQuizOption === idx
                      ? 'bg-amber-300 border-amber-500 text-amber-950 font-black'
                      : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-950'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {selectedQuizOption !== null && (
            <div className="p-2.5 bg-emerald-100 border border-emerald-300 rounded-xl text-xs font-black text-emerald-950 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" /> Ofarin! Izlanishingiz uchun +5 Yulduz qozondingiz!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
