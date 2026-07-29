import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  CheckCircle2,
  Lock,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Award,
  HelpCircle,
  Lightbulb,
  ShieldAlert,
  ChevronLeft,
  Volume2,
  Heart,
  Gamepad2,
  Zap
} from 'lucide-react';
import { LearningTopic, Lesson, LearningTopicId, UserSettings } from '../types';
import { LEARNING_TOPICS } from '../data/learningData';
import { QuizSystem } from './QuizSystem';
import { VectorIcon } from './VectorIcon';
import { soundFx } from '../lib/sound';

interface LearningModuleProps {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
  onNavigateToBadges?: () => void;
}

export const LearningModule: React.FC<LearningModuleProps> = ({ onAddStars, settings, onNavigateToBadges }) => {
  const [activeTopicId, setActiveTopicId] = useState<LearningTopicId>('road');
  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'lessons' | 'quiz'>('lessons');
  
  // LocalStorage state for completed lesson IDs e.g. ['road-1', 'road-2']
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('wondersparks_learning_progress');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Track user's answer choice in current mini mission
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [missionSubmitted, setMissionSubmitted] = useState<boolean>(false);
  const [showRewardModal, setShowRewardModal] = useState<boolean>(false);

  const activeTopic = LEARNING_TOPICS.find(t => t.id === activeTopicId) || LEARNING_TOPICS[0];
  const currentLesson: Lesson | null = selectedLessonIndex !== null ? activeTopic.lessons[selectedLessonIndex] : null;

  useEffect(() => {
    try {
      localStorage.setItem('wondersparks_learning_progress', JSON.stringify(completedLessonIds));
    } catch (e) {
      console.error(e);
    }
  }, [completedLessonIds]);

  const isLessonUnlocked = (lessonIndex: number): boolean => {
    if (lessonIndex === 0) return true;
    const prevLessonId = activeTopic.lessons[lessonIndex - 1].id;
    return completedLessonIds.includes(prevLessonId);
  };

  const isLessonCompleted = (lessonId: string): boolean => {
    return completedLessonIds.includes(lessonId);
  };

  const handleStartLesson = (index: number) => {
    if (!isLessonUnlocked(index)) {
      soundFx.pop(settings.soundEnabled);
      return;
    }
    soundFx.chime(settings.soundEnabled);
    setSelectedLessonIndex(index);
    setSelectedChoiceId(null);
    setMissionSubmitted(false);
    setShowRewardModal(false);
  };

  const handleSelectChoice = (choiceId: string) => {
    if (missionSubmitted) return;
    setSelectedChoiceId(choiceId);
  };

  const handleSubmitMission = () => {
    if (!selectedChoiceId || !currentLesson) return;
    setMissionSubmitted(true);
    soundFx.fanfare(settings.soundEnabled);

    // If lesson wasn't previously completed, award +10 XP
    if (!completedLessonIds.includes(currentLesson.id)) {
      setCompletedLessonIds(prev => [...prev, currentLesson.id]);
      onAddStars(10);
    }

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {}

    setShowRewardModal(true);
  };

  const handleCompleteVideo = () => {
    if (!currentLesson) return;
    setMissionSubmitted(true);
    soundFx.fanfare(settings.soundEnabled);

    if (!completedLessonIds.includes(currentLesson.id)) {
      setCompletedLessonIds(prev => [...prev, currentLesson.id]);
      onAddStars(10);
    }

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {}

    setShowRewardModal(true);
  };

  const handleNextLesson = () => {
    setShowRewardModal(false);
    if (selectedLessonIndex !== null && selectedLessonIndex < activeTopic.lessons.length - 1) {
      setSelectedLessonIndex(selectedLessonIndex + 1);
      setSelectedChoiceId(null);
      setMissionSubmitted(false);
    } else {
      // Finished all lessons in this topic!
      setSelectedLessonIndex(null);
    }
  };

  // Calculate overall topic progress
  const topicCompletedCount = activeTopic.lessons.filter(l => completedLessonIds.includes(l.id)).length;
  const topicProgressPercentage = Math.round((topicCompletedCount / activeTopic.lessons.length) * 100);

  return (
    <div className="space-y-6 pb-24">
      {/* View Mode Switcher Header Bar */}
      <div className="glass-card rounded-3xl p-4 md:p-6 shadow-xl border-2 border-sky-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              soundFx.pop(settings.soundEnabled);
              setViewMode('lessons');
            }}
            className={`px-5 py-3 rounded-2xl font-black text-sm md:text-base transition-all cursor-pointer flex items-center gap-2 min-h-[48px] ${
              viewMode === 'lessons'
                ? 'bg-sky-500 text-white shadow-lg scale-105 ring-4 ring-sky-300'
                : 'bg-white hover:bg-sky-50 text-slate-700 border border-slate-200'
            }`}
          >
            <BookOpen className="w-5 h-5" /> Saboqlar Xaritasi
          </button>

          <button
            onClick={() => {
              soundFx.pop(settings.soundEnabled);
              setViewMode('quiz');
            }}
            className={`px-5 py-3 rounded-2xl font-black text-sm md:text-base transition-all cursor-pointer flex items-center gap-2 min-h-[48px] ${
              viewMode === 'quiz'
                ? 'bg-amber-400 text-amber-950 shadow-lg scale-105 ring-4 ring-amber-300'
                : 'bg-white hover:bg-amber-50 text-slate-700 border border-slate-200'
            }`}
          >
            <Gamepad2 className="w-5 h-5 text-amber-600" /> Viktorina & Qahramonlik Testi
          </button>
        </div>

        <div className="text-xs font-bold text-slate-500 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200">
          {viewMode === 'lessons' ? 'Saboqlarni tartib bilan o\'rganing' : '10 ta o\'yin-savol va +10 XP mukofot!'}
        </div>
      </div>

      {/* RENDER QUIZ SYSTEM WHEN QUIZ MODE IS ACTIVE */}
      {viewMode === 'quiz' ? (
        <QuizSystem
          onAddStars={onAddStars}
          settings={settings}
          initialTopicId={activeTopicId}
          onNavigateToBadges={onNavigateToBadges}
        />
      ) : (
        <>
          {/* Sleek Theme Top Header / Topic Selector Bar */}
          <div className="glass-card rounded-3xl p-6 md:p-8 shadow-xl border-2 border-sky-100 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-900 border border-sky-300 rounded-full px-3.5 py-1 text-xs font-black uppercase tracking-wider">
                <BookOpen className="w-4 h-4 text-sky-600" /> Interaktiv O'quv Sarguzashti
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                Bolalar Uchun Xavfsizlik Dunyosi
              </h2>
              <p className="text-sm md:text-base font-bold text-slate-600 max-w-xl">
                Sarguzashtli saboqlarni o'rganing, sehrli topshiriqlarni bajaring va har bir qadamda +10 XP yutib oling!
              </p>
            </div>

            {/* Topic Selector Tabs */}
            <div className="flex flex-wrap gap-2 bg-slate-100/80 p-2 rounded-2xl border border-slate-200 shadow-inner">
              {LEARNING_TOPICS.map((topic) => {
                const isActive = topic.id === activeTopicId;
                return (
                  <button
                    key={topic.id}
                    onClick={() => {
                      soundFx.pop(settings.soundEnabled);
                      setActiveTopicId(topic.id);
                      setSelectedLessonIndex(null);
                    }}
                    className={`px-3.5 py-2.5 rounded-xl font-black text-xs md:text-sm transition-all cursor-pointer flex items-center gap-2 min-h-[44px] ${
                      isActive
                        ? `${topic.color} text-white shadow-md scale-105`
                        : 'bg-white hover:bg-sky-50 text-slate-700 border border-slate-200'
                    }`}
                  >
                    <VectorIcon name={topic.id} className="w-5 h-5" />
                    <span className="whitespace-nowrap">{topic.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

      {/* TOPIC SUMMARY BANNER & PROGRESS */}
      {selectedLessonIndex === null && (
        <div className="space-y-6">
          <div className={`rounded-3xl p-6 md:p-8 text-white shadow-xl bg-gradient-to-r ${activeTopic.bgGradient} border-4 ${activeTopic.borderColor} flex flex-col md:flex-row items-center justify-between gap-6`}>
            <div className="space-y-3 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/40 px-3.5 py-1 rounded-full text-xs font-black text-white uppercase">
                <VectorIcon name={activeTopic.id} className="w-4 h-4 text-white" /> Mavzu Sharhi
              </div>
              <h3 className="text-3xl md:text-4xl font-black">{activeTopic.title}</h3>
              <p className="text-sm md:text-base font-bold text-white/95 max-w-lg">
                {activeTopic.subtitle}
              </p>

              {/* Progress Bar & Quiz Launch Button */}
              <div className="space-y-3 pt-2 max-w-md">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-black text-white/90">
                    <span>Saboqlar Bajarilishi:</span>
                    <span>{topicCompletedCount} / {activeTopic.lessons.length} ({topicProgressPercentage}%)</span>
                  </div>
                  <div className="w-full bg-black/20 h-3.5 rounded-full p-0.5 border border-white/30 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${topicProgressPercentage}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full bg-yellow-300 rounded-full shadow-md"
                    />
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    soundFx.fanfare(settings.soundEnabled);
                    setViewMode('quiz');
                  }}
                  className="w-full bg-amber-400 hover:bg-amber-300 text-amber-950 font-black py-3 px-5 rounded-2xl shadow-lg border-2 border-yellow-200 flex items-center justify-center gap-2 text-sm cursor-pointer min-h-[48px]"
                >
                  <Gamepad2 className="w-5 h-5 text-amber-900" />
                  <span>10-Savolli Test / Viktorinani Boshlash (+10 XP)</span>
                </motion.button>
              </div>
            </div>

            <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-white/20 backdrop-blur-md border-4 border-white/40 flex items-center justify-center shadow-2xl floating p-4">
              <VectorIcon name={activeTopic.id} className="w-16 h-16 text-white" />
            </div>
          </div>

          {/* DUOLINGO / KHAN ACADEMY KIDS LESSON ROADMAP PATH */}
          <div className="glass-card rounded-3xl p-6 md:p-10 border-2 border-sky-100 shadow-xl space-y-6">
            <div className="text-center space-y-1">
              <h4 className="text-2xl font-black text-slate-900 flex items-center justify-center gap-2">
                <BookOpen className="w-7 h-7 text-sky-600" /> Saboqlar Xaritasi
              </h4>
              <p className="text-xs font-bold text-slate-500">
                Har bir saboqni tartib bilan o'rganing va navbatdagi bosqichni oching!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
              {activeTopic.lessons.map((lesson, idx) => {
                const unlocked = isLessonUnlocked(idx);
                const completed = isLessonCompleted(lesson.id);

                return (
                  <motion.div
                    key={lesson.id}
                    initial={settings.calmMode ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: settings.calmMode ? 0 : idx * 0.06 }}
                    whileHover={unlocked ? { scale: 1.04, y: -4 } : {}}
                    whileTap={unlocked ? { scale: 0.96 } : {}}
                    onClick={() => handleStartLesson(idx)}
                    className={`relative rounded-3xl border-4 p-6 shadow-lg flex flex-col justify-between transition-all cursor-pointer min-h-[220px] ${
                      completed
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950 shadow-emerald-900/10'
                        : unlocked
                        ? 'bg-white border-sky-300 hover:border-sky-500 text-slate-900 shadow-sky-900/10'
                        : 'bg-slate-100 border-slate-300 text-slate-400 opacity-70 cursor-not-allowed'
                    }`}
                  >
                    {/* Lesson Top Badge */}
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-black uppercase border ${
                        completed
                          ? 'bg-emerald-200 border-emerald-400 text-emerald-900'
                          : unlocked
                          ? 'bg-sky-100 border-sky-300 text-sky-900'
                          : 'bg-slate-200 border-slate-300 text-slate-500'
                      }`}>
                        Saboq #{lesson.number}
                      </span>

                      <div className="text-3xl">
                        {completed ? (
                          <span className="text-emerald-500 text-2xl font-black flex items-center gap-1">
                            <CheckCircle2 className="w-7 h-7 fill-emerald-500 text-white" />
                          </span>
                        ) : unlocked ? (
                          <VectorIcon name={activeTopic.id} className="w-8 h-8 text-sky-600" />
                        ) : (
                          <Lock className="w-6 h-6 text-slate-400" />
                        )}
                      </div>
                    </div>

                    {/* Lesson Title */}
                    <div className="space-y-1">
                      <h5 className="text-xl font-black leading-tight">
                        {lesson.title}
                      </h5>
                      <p className="text-xs font-bold opacity-80 line-clamp-2">
                        {lesson.story.substring(0, 75)}...
                      </p>
                    </div>

                    {/* Footer Action Tag */}
                    <div className="mt-4 pt-3 border-t border-black/10 flex items-center justify-between text-xs font-black">
                      {completed ? (
                        <span className="text-emerald-700 flex items-center gap-1">
                          <Sparkles className="w-4 h-4 text-emerald-500" /> Bajarildi (+10 XP)
                        </span>
                      ) : unlocked ? (
                        <span className="text-sky-600 flex items-center gap-1">
                          Boshlash →
                        </span>
                      ) : (
                        <span className="text-slate-400">
                          Oldingi saboqni tugating
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* FULL INTERACTIVE LESSON EXPERIENCE SCREEN */}
      {selectedLessonIndex !== null && currentLesson && (
        <div className="space-y-6">
          {/* Top Bar with Return Button & Lesson Step Counter */}
          <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4 border border-sky-200 shadow-md">
            <button
              onClick={() => {
                soundFx.pop(settings.soundEnabled);
                setSelectedLessonIndex(null);
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-black text-xs md:text-sm cursor-pointer min-h-[44px]"
            >
              <ChevronLeft className="w-5 h-5" /> Xaritaga Qaytish
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs md:text-sm font-black text-sky-900 bg-sky-100 border border-sky-300 px-3.5 py-1.5 rounded-full">
                {activeTopic.title} • Saboq #{currentLesson.number} / {activeTopic.lessons.length}
              </span>
            </div>
          </div>

          {/* MAIN LESSON CONTAINER */}
          <div className="glass-card rounded-3xl p-6 md:p-10 border-4 border-sky-200 shadow-2xl space-y-8">
            
            {/* 1. HERO ILLUSTRATION & VECTOR SCENE */}
            <div className={`rounded-3xl p-8 text-center space-y-4 shadow-inner border-4 border-white/60 flex flex-col items-center justify-center ${currentLesson.illustrationBg}`}>
              <motion.div
                initial={{ scale: 0.8, rotate: -5 }}
                animate={{ scale: 1, rotate: 0 }}
                className="my-2 inline-block filter drop-shadow-xl select-none"
              >
                <VectorIcon name={activeTopic.id} className="w-20 h-20 md:w-28 md:h-28 text-slate-900" />
              </motion.div>

              <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                {currentLesson.title}
              </h3>
            </div>

            {/* 2-4 TEXT CARDS: hidden when the lesson has a video */}
            {!currentLesson.videoUrl && (
            <>
            {/* 2. STORY CARD ("Ali maktabga ketayotgan edi...") */}
            <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 border-3 border-amber-300 rounded-3xl p-6 md:p-8 shadow-md space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-700" />
                <span className="text-xs font-black uppercase text-amber-900 bg-amber-200/80 px-3 py-1 rounded-full border border-amber-300">
                  Ertak va Hikoya
                </span>
              </div>
              <p className="text-base md:text-xl font-bold text-amber-950 leading-relaxed">
                "{currentLesson.story}"
              </p>
            </div>

            {/* 3. KNOWLEDGE CARD */}
            <div className="bg-gradient-to-r from-sky-50 via-blue-50 to-indigo-50 border-3 border-sky-300 rounded-3xl p-6 md:p-8 shadow-md space-y-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-sky-600" />
                <span className="text-xs font-black uppercase text-sky-900 bg-sky-200/80 px-3 py-1 rounded-full border border-sky-300">
                  Muhim Bilim
                </span>
              </div>
              <p className="text-sm md:text-base font-bold text-sky-950 leading-relaxed">
                {currentLesson.knowledgeCard}
              </p>
            </div>

            {/* 4. SAFETY TIP CARD */}
            <div className="bg-gradient-to-r from-emerald-100 via-teal-100 to-green-100 border-3 border-emerald-400 rounded-3xl p-6 md:p-8 shadow-md space-y-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-6 h-6 text-emerald-700" />
                <span className="text-xs font-black uppercase text-emerald-950 bg-emerald-300/80 px-3 py-1 rounded-full border border-emerald-400">
                  Oltin Xavfsizlik Qoidasi
                </span>
              </div>
              <p className="text-base md:text-lg font-black text-emerald-950 leading-relaxed">
                {currentLesson.safetyTip}
              </p>
            </div>
            </>
            )}

            {/* 5. FUN FACT & DID YOU KNOW */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-purple-50 to-fuchsia-50 border-3 border-purple-300 rounded-3xl p-6 shadow-md space-y-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  <span className="text-xs font-black uppercase text-purple-900">Qiziqarli Fakt</span>
                </div>
                <p className="text-xs md:text-sm font-bold text-purple-950 leading-relaxed">
                  {currentLesson.funFact}
                </p>
              </div>

              <div className="bg-gradient-to-br from-pink-50 to-rose-50 border-3 border-pink-300 rounded-3xl p-6 shadow-md space-y-2">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-pink-600" />
                  <span className="text-xs font-black uppercase text-pink-900">Bilasizmi?</span>
                </div>
                <p className="text-xs md:text-sm font-bold text-pink-950 leading-relaxed">
                  {currentLesson.didYouKnow}
                </p>
              </div>
            </div>

            {/* 6. VIDEO LESSON (replaces mini mission when videoUrl exists) */}
            {currentLesson.videoUrl ? (
            <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 border-4 border-indigo-400 rounded-3xl p-6 md:p-8 text-white shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-indigo-700/60 pb-4">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-6 h-6 text-amber-400" />
                  <span className="text-xs font-black uppercase text-amber-300 bg-indigo-950 border border-indigo-400 px-3 py-1 rounded-full">
                    Sehrli Video Dars
                  </span>
                </div>
                <span className="text-xs font-black text-amber-300 bg-amber-400/20 px-3 py-1 rounded-full border border-amber-400/40">
                  Mukofot: +10 XP
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden border-4 border-indigo-400/60 shadow-2xl bg-black">
                <video
                  src={currentLesson.videoUrl}
                  controls
                  playsInline
                  className="w-full h-auto block"
                />
              </div>

              <p className="text-sm font-bold text-indigo-200 text-center">
                Videoni oxirigacha tomosha qiling, so'ng tugmani bosib +10 XP oling! 🎬
              </p>

              {!missionSubmitted ? (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCompleteVideo}
                  className="w-full py-4 px-6 rounded-2xl font-black text-base shadow-xl transition-all cursor-pointer min-h-[52px] bg-emerald-400 hover:bg-emerald-500 text-emerald-950 shadow-[0_4px_0_#047857]"
                >
                  Videoni Ko'rdim & +10 XP Olish
                </motion.button>
              ) : (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-5 bg-emerald-500/20 border-2 border-emerald-400 rounded-2xl text-center space-y-3"
                >
                  <p className="text-base font-black text-emerald-300 flex items-center justify-center gap-2">
                    <Heart className="w-5 h-5 text-emerald-400 fill-emerald-400" />
                    Ofarin! Videoni tomosha qildingiz! 🌟
                  </p>
                  <button
                    onClick={handleNextLesson}
                    className="w-full bg-amber-400 hover:bg-amber-500 text-amber-950 font-black py-4 px-6 rounded-2xl shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 text-base cursor-pointer min-h-[52px]"
                  >
                    Navbatdagi Saboqqa O'tish <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </div>
            ) : (
            <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 border-4 border-indigo-400 rounded-3xl p-6 md:p-8 text-white shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-indigo-700/60 pb-4">
                <div className="flex items-center gap-2">
                  <Award className="w-6 h-6 text-amber-400" />
                  <span className="text-xs font-black uppercase text-amber-300 bg-indigo-950 border border-indigo-400 px-3 py-1 rounded-full">
                    {currentLesson.miniMission.title}
                  </span>
                </div>
                <span className="text-xs font-black text-amber-300 bg-amber-400/20 px-3 py-1 rounded-full border border-amber-400/40">
                  Mukofot: +10 XP
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-2xl font-black text-amber-300">
                  {currentLesson.miniMission.question}
                </h4>
                <p className="text-xs font-bold text-indigo-200">
                  {currentLesson.miniMission.description}
                </p>
              </div>

              {/* Choices */}
              <div className="space-y-3 pt-2">
                {currentLesson.miniMission.choices.map((choice) => {
                  const isSelected = selectedChoiceId === choice.id;
                  return (
                    <button
                      key={choice.id}
                      onClick={() => handleSelectChoice(choice.id)}
                      className={`w-full text-left p-4 md:p-5 rounded-2xl border-3 font-black text-sm md:text-base transition-all flex items-center justify-between cursor-pointer min-h-[56px] ${
                        isSelected
                          ? 'bg-amber-400 border-yellow-300 text-amber-950 shadow-lg scale-[1.01]'
                          : 'bg-indigo-950/80 hover:bg-indigo-900 border-indigo-700 text-white'
                      }`}
                    >
                      <span>{choice.text}</span>
                      {isSelected && <CheckCircle2 className="w-6 h-6 text-amber-950" />}
                    </button>
                  );
                })}
              </div>

              {/* Mission Submit Button */}
              {!missionSubmitted ? (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={!selectedChoiceId}
                  onClick={handleSubmitMission}
                  className={`w-full py-4 px-6 rounded-2xl font-black text-base shadow-xl transition-all cursor-pointer min-h-[52px] ${
                    selectedChoiceId
                      ? 'bg-emerald-400 hover:bg-emerald-500 text-emerald-950 shadow-[0_4px_0_#047857]'
                      : 'bg-slate-700 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Javobni Tasdiqlash & +10 XP Olish
                </motion.button>
              ) : (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-5 bg-emerald-500/20 border-2 border-emerald-400 rounded-2xl text-center space-y-3"
                >
                  <p className="text-base font-black text-emerald-300 flex items-center justify-center gap-2">
                    <Heart className="w-5 h-5 text-emerald-400 fill-emerald-400" />
                    {currentLesson.miniMission.choices.find(c => c.id === selectedChoiceId)?.encouragement || "Ajoyib topshiriq ijro etildi!"}
                  </p>

                  <button
                    onClick={handleNextLesson}
                    className="w-full bg-amber-400 hover:bg-amber-500 text-amber-950 font-black py-4 px-6 rounded-2xl shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 text-base cursor-pointer min-h-[52px]"
                  >
                    Navbatdagi Saboqqa O'tish <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </div>
            )}

          </div>
        </div>
      )}

      {/* CELEBRATION MODAL FOR LESSON COMPLETION */}
      <AnimatePresence>
        {showRewardModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-md bg-white border-4 border-yellow-400 rounded-3xl p-8 shadow-2xl text-center space-y-5"
            >
              <Award className="w-20 h-20 text-amber-500 mx-auto animate-bounce" />
              <h3 className="text-3xl font-black text-slate-900">
                Ofarin! Juda Zo'r!
              </h3>
              <div className="inline-flex items-center gap-2 bg-amber-100 border-2 border-amber-400 px-4 py-2 rounded-full text-lg font-black text-amber-950">
                <Zap className="w-5 h-5 text-amber-600 fill-amber-400" /> Siz +10 XP Qozondingiz!
              </div>

              <p className="text-sm font-bold text-slate-600 leading-relaxed">
                Siz xavfsizlik va tabiatni asrash qoidasini muvaffaqiyatli o'rgandingiz!
              </p>

              <button
                onClick={handleNextLesson}
                className="w-full bg-amber-400 hover:bg-amber-500 text-amber-950 font-black py-4 px-6 rounded-2xl shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none transition-all cursor-pointer text-base min-h-[52px]"
              >
                Davom Etish
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
        </>
      )}
    </div>
  );
};
