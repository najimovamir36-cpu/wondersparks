import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, Volume2, ArrowRight, ArrowLeft, RefreshCw, CheckCircle, Heart } from 'lucide-react';
import { PREMADE_STORIES } from '../data/mockData';
import { Story, UserSettings } from '../types';
import { soundFx, speakText } from '../lib/sound';
import { recordStoryCreated, recordKindChoice } from '../lib/achievements';
import confetti from 'canvas-confetti';

interface StoryKingdomPageProps {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
}

export const StoryKingdomPage: React.FC<StoryKingdomPageProps> = ({ onAddStars, settings }) => {
  const [selectedStory, setSelectedStory] = useState<Story | null>(PREMADE_STORIES[0]);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [interactiveDecision, setInteractiveDecision] = useState<string | null>(null);
  const [customHero, setCustomHero] = useState('Sparky Ajdarho');
  const [customRealm, setCustomRealm] = useState('Bulutlar Mamlakati');
  const [customLesson, setCustomLesson] = useState('Do\'stlik va G\'amxo\'rlik');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSelectStory = (story: Story) => {
    soundFx.pop(settings.soundEnabled);
    setSelectedStory(story);
    setCurrentPageIndex(0);
    setInteractiveDecision(null);
  };

  const handleNextPage = () => {
    if (!selectedStory) return;
    if (currentPageIndex < selectedStory.pages.length - 1) {
      soundFx.pop(settings.soundEnabled);
      setCurrentPageIndex(prev => prev + 1);
      setInteractiveDecision(null);
      if (settings.voiceEnabled) {
        speakText(selectedStory.pages[currentPageIndex + 1].text, true);
      }
    } else {
      // Completed story
      soundFx.fanfare(settings.soundEnabled);
      onAddStars(10);
      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }
  };

  const handlePrevPage = () => {
    if (currentPageIndex > 0) {
      soundFx.pop(settings.soundEnabled);
      setCurrentPageIndex(prev => prev - 1);
      setInteractiveDecision(null);
    }
  };

  const handleGenerateCustomStory = async () => {
    setIsGenerating(true);
    soundFx.pop(settings.soundEnabled);

    try {
      const res = await fetch('/api/sparky/story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hero: customHero, realm: customRealm, lesson: customLesson })
      });

      const data = await res.json();
      const newStory: Story = {
        id: `custom-${Date.now()}`,
        title: data.title || `${customHero} ning Sehrli Sarguzashti`,
        author: 'Sparky AI va Siz',
        coverIcon: '📖',
        themeColor: 'bg-emerald-400 text-emerald-950',
        hero: customHero,
        realm: customRealm,
        badgeEarned: data.badgeEarned || 'Sehrli Ertakchi ⭐',
        pages: data.pages || PREMADE_STORIES[0].pages
      };

      setSelectedStory(newStory);
      setCurrentPageIndex(0);
      setInteractiveDecision(null);
      onAddStars(10);
      recordStoryCreated();
      soundFx.fanfare(settings.soundEnabled);
    } catch (e) {
      // Fallback to first story
      setSelectedStory(PREMADE_STORIES[0]);
    } finally {
      setIsGenerating(false);
    }
  };

  const currentPage = selectedStory?.pages[currentPageIndex];

  return (
    <div className="space-y-8 pb-24">
      {/* Kingdom Header Banner */}
      <div className="bg-gradient-to-r from-pink-300 via-rose-300 to-amber-200 border-4 border-pink-400 rounded-3xl p-6 md:p-8 shadow-xl text-pink-950 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-white/80 border border-pink-400 rounded-full px-3.5 py-1 text-xs font-black uppercase text-pink-900">
            <BookOpen className="w-4 h-4 text-pink-600" /> Interaktiv Ertaklar Oalami
          </span>
          <h2 className="text-3xl md:text-4xl font-black">
            Sehrli Ertaklar Saltanati
          </h2>
          <p className="text-sm md:text-base font-bold text-pink-900 max-w-xl">
            Suratli ertaklarni ovozli eshitib o'qing, ertak qahramoniga qaror berishda yordamlashing yoki o'zingizning shaxsiy sehrli ertagingizni yarating!
          </p>
        </div>

        <div className="w-24 h-24 rounded-full bg-white border-4 border-pink-400 flex items-center justify-center shadow-inner p-4">
          <BookOpen className="w-12 h-12 text-pink-600" />
        </div>
      </div>

      {/* Main Storybook Reader View */}
      {selectedStory && currentPage && (
        <div className="bg-white border-4 border-pink-400 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
          {/* Story Bar */}
          <div className="flex items-center justify-between border-b-2 border-pink-100 pb-4">
            <div>
              <span className="text-xs font-black uppercase text-pink-700 bg-pink-100 px-3 py-1 rounded-full">
                {currentPageIndex + 1}-Sahifa ({selectedStory.pages.length} tadan)
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mt-1">
                {selectedStory.title}
              </h3>
            </div>

            <button
              onClick={() => speakText(currentPage.text, true)}
              className="flex items-center gap-2 bg-pink-200 hover:bg-pink-300 text-pink-950 font-black text-xs md:text-sm px-4 py-2 rounded-2xl border border-pink-400 shadow-sm cursor-pointer min-h-[44px]"
            >
              <Volume2 className="w-5 h-5" /> Sahifani Tinglash 🔊
            </button>
          </div>

          {/* Story Page Content Box */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPageIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Page Illustration Stage */}
              <div className={`w-full min-h-[200px] md:min-h-[260px] rounded-3xl bg-gradient-to-tr ${currentPage.illustrationBg || 'from-pink-100 via-amber-100 to-indigo-100'} border-3 border-pink-300 p-6 flex flex-col items-center justify-center text-center shadow-inner relative overflow-hidden`}>
                <div className="text-7xl md:text-8xl mb-2 animate-pulse filter drop-shadow-lg">
                  {selectedStory.coverIcon}
                </div>
                <p className="text-xs font-black text-slate-700 uppercase tracking-widest bg-white/80 px-3 py-1 rounded-full border border-pink-200">
                  {selectedStory.hero} — {selectedStory.realm} da
                </p>
              </div>

              {/* Story Narrative Text */}
              <p className="text-lg md:text-2xl font-bold text-slate-900 leading-relaxed font-sans px-2">
                "{currentPage.text}"
              </p>

              {/* Interactive Story Decision Choice */}
              {currentPage.interactiveChoice && (
                <div className="bg-amber-50 border-3 border-amber-300 rounded-2xl p-5 space-y-3">
                  <p className="text-sm font-black text-amber-950 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-600" /> {currentPage.interactiveChoice.question}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {currentPage.interactiveChoice.options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          soundFx.chime(settings.soundEnabled);
                          setInteractiveDecision(opt.encouragingFeedback);
                          recordKindChoice();
                        }}
                        className={`p-3.5 rounded-2xl border-2 font-black text-sm text-left transition-all min-h-[50px] cursor-pointer ${
                          interactiveDecision === opt.encouragingFeedback
                            ? 'bg-amber-300 border-amber-500 text-amber-950 shadow-md'
                            : 'bg-white hover:bg-amber-100 border-amber-300 text-amber-950'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {interactiveDecision && (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="p-3 bg-emerald-100 border-2 border-emerald-300 rounded-xl text-xs font-black text-emerald-950 flex items-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-600" /> {interactiveDecision}
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls for Story */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-pink-100">
            <button
              disabled={currentPageIndex === 0}
              onClick={handlePrevPage}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-sm cursor-pointer min-h-[48px] ${
                currentPageIndex === 0
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-pink-100 hover:bg-pink-200 text-pink-950 border-2 border-pink-300'
              }`}
            >
              <ArrowLeft className="w-5 h-5" /> Oldingi Sahifa
            </button>

            <button
              onClick={handleNextPage}
              className="flex items-center gap-2 bg-pink-400 hover:bg-pink-500 text-pink-950 font-black px-6 py-3 rounded-2xl shadow-[0_4px_0_#be185d] active:translate-y-1 active:shadow-none transition-all cursor-pointer min-h-[48px] text-base"
            >
              {currentPageIndex < selectedStory.pages.length - 1 ? (
                <>Navbatdagi Sahifa ➔</>
              ) : (
                <>Tugatish va Nishon Yutish ⭐</>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Story Carousel & AI Builder Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Story Library Cards */}
        <div className="bg-white border-4 border-pink-300 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-xl md:text-2xl font-black text-slate-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-pink-600" /> Ertaklar Kutubxonasi
          </h3>

          <div className="space-y-3">
            {PREMADE_STORIES.map((story) => (
              <div
                key={story.id}
                onClick={() => handleSelectStory(story)}
                className={`p-4 rounded-2xl border-3 flex items-center justify-between gap-4 cursor-pointer transition-all min-h-[70px] ${
                  selectedStory?.id === story.id
                    ? 'bg-pink-100 border-pink-400 shadow-md'
                    : 'bg-pink-50/50 hover:bg-pink-100/60 border-pink-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-4xl p-2 bg-white rounded-2xl border border-pink-200 shadow-sm">
                    {story.coverIcon}
                  </span>
                  <div>
                    <h4 className="font-black text-base text-slate-900">{story.title}</h4>
                    <p className="text-xs font-bold text-slate-500">{story.hero} • {story.pages.length} Sahifa</p>
                  </div>
                </div>

                <span className="text-xs font-black text-pink-800 bg-white px-3 py-1.5 rounded-xl border border-pink-300">
                  O'qish ➔
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Custom Story Crafter */}
        <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 border-4 border-purple-300 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-xl md:text-2xl font-black text-purple-950 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-600" /> Sparky AI Ertak Yaratuvchi
          </h3>
          <p className="text-xs font-bold text-purple-800">
            O'zingiz yoqtirgan qahramon, sehrli olam va hikmatli mavzuni tanlang va yangi ertak yarating!
          </p>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-black uppercase text-purple-900 mb-1">
                Qahramonni Tanlang:
              </label>
              <select
                value={customHero}
                onChange={(e) => setCustomHero(e.target.value)}
                className="w-full bg-white border-2 border-purple-300 rounded-2xl p-3 font-bold text-slate-900 text-sm focus:outline-none min-h-[48px]"
              >
                <option value="Sparky Ajdarho 🐉">Sparky Ajdarho 🐉</option>
                <option value="Pip Quyoncha 🐰">Pip Quyoncha 🐰</option>
                <option value="Mehribon Robot 🤖">Mehribon Robot 🤖</option>
                <option value="Sehrli Qanotli Ot 🦄">Sehrli Qanotli Ot 🦄</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-purple-900 mb-1">
                Sehrli Olamni Tanlang:
              </label>
              <select
                value={customRealm}
                onChange={(e) => setCustomRealm(e.target.value)}
                className="w-full bg-white border-2 border-purple-300 rounded-2xl p-3 font-bold text-slate-900 text-sm focus:outline-none min-h-[48px]"
              >
                <option value="Pashsha Bulutlar Mamlakati ☁️">Pashsha Bulutlar Mamlakati ☁️</option>
                <option value="Shirinlik va Meva O'rmoni 🍓">Shirinlik va Meva O'rmoni 🍓</option>
                <option value="Porloq Okean Marjoni 🪸">Porloq Okean Marjoni 🪸</option>
                <option value="Koinot Yulduzlar Maskani 🚀">Koinot Yulduzlar Maskani 🚀</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-purple-900 mb-1">
                Ertak Hikmati va Mavzusi:
              </label>
              <select
                value={customLesson}
                onChange={(e) => setCustomLesson(e.target.value)}
                className="w-full bg-white border-2 border-purple-300 rounded-2xl p-3 font-bold text-slate-900 text-sm focus:outline-none min-h-[48px]"
              >
                <option value="Do'stlik va G'amxo'rlik 💖">Do'stlik va G'amxo'rlik 💖</option>
                <option value="Jasorat va Yangi Boshlanish 🦁">Jasorat va Yangi Boshlanish 🦁</option>
                <option value="Yo'qolgan Do'stlarga Yordam 🐶">Yo'qolgan Do'stlarga Yordam 🐶</option>
                <option value="Bilim va Ilmiy Kashfiyotlar 🔬">Bilim va Ilmiy Kashfiyotlar 🔬</option>
              </select>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              disabled={isGenerating}
              onClick={handleGenerateCustomStory}
              className="w-full bg-purple-400 hover:bg-purple-500 text-purple-950 font-black py-4 px-6 rounded-2xl shadow-[0_4px_0_#7e22ce] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 text-base cursor-pointer min-h-[52px]"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" /> Sehrli Ertak To'qilmoqda...
                </>
              ) : (
                <>Ertak Yaratish ✨ (+10 ⭐)</>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};
