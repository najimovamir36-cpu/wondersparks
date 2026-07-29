import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  CheckCircle2,
  HelpCircle,
  Play,
  RotateCcw,
  ArrowRight,
  Volume2,
  Award,
  Shield,
  Zap,
  Heart,
  ChevronRight,
  Tv,
  Star,
  Check,
  Flame,
  Info,
  X
} from 'lucide-react';
import { LearningTopicId, QuizQuestion, QuizResult, UserSettings } from '../types';
import { QUIZ_QUESTIONS, ENCOURAGEMENT_MESSAGES_CORRECT, ENCOURAGEMENT_MESSAGES_WRONG } from '../data/quizData';
import { LEARNING_TOPICS } from '../data/learningData';
import { SparkyAvatar } from './SparkyAvatar';
import { VectorIcon } from './VectorIcon';
import { soundFx } from '../lib/sound';

interface QuizSystemProps {
  onAddStars: (amount: number) => void;
  settings: UserSettings;
  initialTopicId?: LearningTopicId;
  onNavigateToBadges?: () => void;
}

export const QuizSystem: React.FC<QuizSystemProps> = ({
  onAddStars,
  settings,
  initialTopicId = 'road',
  onNavigateToBadges
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState<LearningTopicId>(initialTopicId);
  const [quizState, setQuizState] = useState<'topic_select' | 'video_intro' | 'question' | 'explanation' | 'result'>('topic_select');
  
  // Shuffled questions for current quiz run
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  
  // State for Video/Animation stage (8-10s timer)
  const [videoTimer, setVideoTimer] = useState<number>(8);
  const [isVideoPaused, setIsVideoPaused] = useState<boolean>(false);
  
  // Answer state
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean>(false);
  
  // Scoring & Gamification
  const [scoreCount, setScoreCount] = useState<number>(0);
  const [xpEarned, setXpEarned] = useState<number>(0);
  const [comboCount, setComboCount] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [incorrectCount, setIncorrectCount] = useState<number>(0);
  
  // Bilimjon encouraging message state
  const [bilimjonMessage, setBilimjonMessage] = useState<string>('');

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load high scores from localStorage
  const [highScores, setHighScores] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('wondersparks_quiz_high_scores');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const activeTopic = LEARNING_TOPICS.find(t => t.id === selectedTopicId) || LEARNING_TOPICS[0];
  const currentQuestion = activeQuestions[currentQuestionIndex] || null;

  // Initialize or restart quiz for selected topic
  const startQuiz = (topicId: LearningTopicId) => {
    setSelectedTopicId(topicId);
    
    // Filter questions for topic and shuffle them
    const topicQuestions = QUIZ_QUESTIONS.filter(q => q.topicId === topicId);
    const shuffledQuestions = [...topicQuestions].sort(() => Math.random() - 0.5).map(q => ({
      ...q,
      // also shuffle options
      options: [...q.options].sort(() => Math.random() - 0.5)
    }));

    setActiveQuestions(shuffledQuestions);
    setCurrentQuestionIndex(0);
    setScoreCount(0);
    setXpEarned(0);
    setComboCount(0);
    setMaxCombo(0);
    setIncorrectCount(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    
    // Start with video animation countdown
    startVideoStage();
  };

  const startVideoStage = () => {
    setQuizState('video_intro');
    setVideoTimer(8);
    setIsVideoPaused(false);
  };

  // Video countdown timer effect
  useEffect(() => {
    if (quizState === 'video_intro' && !isVideoPaused) {
      timerRef.current = setInterval(() => {
        setVideoTimer(prev => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            // Transition to question stage automatically
            proceedToQuestion();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [quizState, isVideoPaused]);

  const proceedToQuestion = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    soundFx.pop(settings.soundEnabled);
    setQuizState('question');
    setSelectedOptionId(null);
    setIsAnswered(false);
    
    // Bilimjon speaks initial question greeting
    const greeting = "Diqqat bilan o'ylang va to'g'ri javobni tanlang! 💡";
    setBilimjonMessage(greeting);
    
    if (settings.voiceEnabled && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(currentQuestion ? currentQuestion.questionText : greeting);
        utterance.lang = 'uz-UZ';
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      } catch (e) {}
    }
  };

  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optionId);
    soundFx.pop(settings.soundEnabled);
  };

  const handleSubmitAnswer = () => {
    if (!selectedOptionId || !currentQuestion || isAnswered) return;

    setIsAnswered(true);
    const chosenOption = currentQuestion.options.find(o => o.id === selectedOptionId);
    const correct = chosenOption?.isCorrect ?? false;

    setIsAnswerCorrect(correct);

    if (correct) {
      soundFx.fanfare(settings.soundEnabled);
      const newScore = scoreCount + 1;
      const newCombo = comboCount + 1;
      setScoreCount(newScore);
      setComboCount(newCombo);
      if (newCombo > maxCombo) setMaxCombo(newCombo);

      // Award +10 XP & Stars
      setXpEarned(prev => prev + 10);
      onAddStars(10);

      // Random encouragement message
      const randomMsg = ENCOURAGEMENT_MESSAGES_CORRECT[Math.floor(Math.random() * ENCOURAGEMENT_MESSAGES_CORRECT.length)];
      setBilimjonMessage(randomMsg);

      try {
        confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (e) {}

    } else {
      soundFx.pop(settings.soundEnabled);
      setComboCount(0);
      setIncorrectCount(prev => prev + 1);

      // Positive reinforcement message - never punish
      const randomMsg = ENCOURAGEMENT_MESSAGES_WRONG[Math.floor(Math.random() * ENCOURAGEMENT_MESSAGES_WRONG.length)];
      setBilimjonMessage(randomMsg);
    }

    setQuizState('explanation');
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < activeQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      // Start video intro for next question
      startVideoStage();
    } else {
      // Finished all 10 questions!
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    setQuizState('result');
    soundFx.fanfare(settings.soundEnabled);

    const percentage = Math.round((scoreCount / activeQuestions.length) * 100);

    // Save high score
    const newHighScores = {
      ...highScores,
      [selectedTopicId]: Math.max(highScores[selectedTopicId] || 0, percentage)
    };
    setHighScores(newHighScores);
    try {
      localStorage.setItem('wondersparks_quiz_high_scores', JSON.stringify(newHighScores));
    } catch (e) {}

    try {
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5 }
      });
    } catch (e) {}
  };

  // Speak Bilimjon speech
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'uz-UZ';
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      } catch (e) {}
    }
  };

  return (
    <div className="space-y-6 pb-24">
      {/* HEADER BAR & TOPIC SELECTION */}
      <div className="glass-card rounded-3xl p-6 md:p-8 shadow-xl border-2 border-amber-200 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 border border-amber-300 rounded-full px-3.5 py-1 text-xs font-black uppercase tracking-wider">
            <Zap className="w-4 h-4 text-amber-600 fill-amber-400" /> Premium Gamified Quiz Experience
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            Sehrli Bilim va Qahramonlik Testi
          </h2>
          <p className="text-sm md:text-base font-bold text-slate-600 max-w-xl">
            Har bir mavzuda 10 ta qiziqarli o'yin-savol! Videolavhani tomosha qiling, to'g'ri javob bering va +10 XP yuting!
          </p>
        </div>

        {/* TOPIC SELECTOR TABS */}
        <div className="flex flex-wrap gap-2 bg-slate-100/90 p-2 rounded-2xl border border-slate-200 shadow-inner">
          {LEARNING_TOPICS.map((topic) => {
            const isCurrent = topic.id === selectedTopicId && quizState !== 'topic_select';
            const highScore = highScores[topic.id];

            return (
              <button
                key={topic.id}
                onClick={() => {
                  soundFx.pop(settings.soundEnabled);
                  startQuiz(topic.id);
                }}
                className={`px-3.5 py-2.5 rounded-xl font-black text-xs md:text-sm transition-all cursor-pointer flex items-center gap-2 min-h-[48px] ${
                  isCurrent
                    ? `${topic.color} text-white shadow-lg scale-105 ring-4 ring-amber-300`
                    : 'bg-white hover:bg-amber-50 text-slate-800 border border-slate-200'
                }`}
              >
                <VectorIcon name={topic.id} className="w-5 h-5" />
                <div className="text-left">
                  <p className="whitespace-nowrap leading-none">{topic.title}</p>
                  {highScore !== undefined && (
                    <span className="text-[10px] font-bold text-amber-600 opacity-90">
                      Rekord: {highScore}%
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* TOPIC SELECTOR / DASHBOARD SCREEN */}
      {quizState === 'topic_select' && (
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900">
              Test Oynash Uchun Mavzuni Tanlang
            </h3>
            <p className="text-xs md:text-sm font-bold text-slate-500">
              Har bir mavzu 10 ta interaktiv va quvnoq savollardan iborat!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEARNING_TOPICS.map((topic) => {
              const highScore = highScores[topic.id];

              return (
                <motion.div
                  key={topic.id}
                  whileHover={{ scale: 1.03, y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => startQuiz(topic.id)}
                  className={`rounded-3xl border-4 p-6 shadow-xl bg-gradient-to-br ${topic.bgGradient} text-white flex flex-col justify-between transition-all cursor-pointer min-h-[280px] relative overflow-hidden group`}
                >
                  <div className="space-y-3 z-10">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-md floating p-3">
                      <VectorIcon name={topic.id} className="w-9 h-9 text-white" />
                    </div>

                    <h4 className="text-2xl font-black leading-tight drop-shadow-md">
                      {topic.title}
                    </h4>
                    <p className="text-xs font-bold text-white/90 line-clamp-2">
                      {topic.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/20 flex items-center justify-between z-10">
                    <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1 rounded-full text-xs font-black">
                      <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" /> 10 Savol
                    </div>

                    {highScore !== undefined ? (
                      <span className="bg-amber-400 text-amber-950 font-black text-xs px-3 py-1 rounded-full shadow-md">
                        {highScore}% Natija
                      </span>
                    ) : (
                      <span className="bg-white text-slate-900 font-black text-xs px-3 py-1 rounded-full group-hover:bg-amber-300 transition-colors">
                        Boshlash →
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* ACTIVE QUIZ SCREEN (STAGES: VIDEO INTRO, QUESTION, EXPLANATION) */}
      {quizState !== 'topic_select' && quizState !== 'result' && currentQuestion && (
        <div className="space-y-6 max-w-4xl mx-auto">
          
          {/* QUIZ HUD & GAMIFICATION SCOREBAR */}
          <div className="glass-card rounded-2xl p-4 md:p-5 border-2 border-amber-200 shadow-lg flex flex-wrap items-center justify-between gap-4">
            
            {/* Question Counter & Progress Bar */}
            <div className="flex items-center gap-3 min-w-[200px]">
              <span className="text-xs md:text-sm font-black text-amber-950 bg-amber-100 border border-amber-300 px-3.5 py-1.5 rounded-full whitespace-nowrap">
                Savol {currentQuestionIndex + 1} / {activeQuestions.length}
              </span>

              <div className="flex-1 bg-slate-200 h-3 rounded-full overflow-hidden border border-slate-300">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestionIndex + 1) / activeQuestions.length) * 100}%` }}
                  className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full"
                />
              </div>
            </div>

            {/* Score, Stars & Combo */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-emerald-100 border border-emerald-300 px-3.5 py-1 rounded-full text-xs font-black text-emerald-900">
                <Sparkles className="w-4 h-4 text-emerald-600" /> +{xpEarned} XP
              </div>

              {comboCount > 1 && (
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: [1, 1.2, 1] }}
                  className="flex items-center gap-1 bg-rose-500 text-white font-black text-xs px-3 py-1 rounded-full shadow-md animate-pulse"
                >
                  <Flame className="w-4 h-4 fill-amber-300 text-amber-300" /> {comboCount}x Combo!
                </motion.div>
              )}

              <button
                onClick={() => {
                  soundFx.pop(settings.soundEnabled);
                  setQuizState('topic_select');
                }}
                className="text-xs font-black text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl cursor-pointer flex items-center gap-1"
              >
                Chiqish <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* STAGE 1: EDUCATIONAL ANIMATED VIDEO / SCENARIO INTRO (8-10 SEC) */}
          {quizState === 'video_intro' && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card rounded-3xl p-6 md:p-10 border-4 border-indigo-300 shadow-2xl space-y-6 text-center"
            >
              {/* Top Video Tag & Timer */}
              <div className="flex items-center justify-between border-b border-indigo-100 pb-4">
                <span className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-900 border border-indigo-300 px-3.5 py-1 rounded-full text-xs font-black">
                  <Tv className="w-4 h-4 text-indigo-600" /> {currentQuestion.animationTitle}
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">Tayyorlanish:</span>
                  <span className="w-9 h-9 rounded-full bg-amber-400 text-amber-950 font-black flex items-center justify-center text-sm shadow-md animate-pulse">
                    {videoTimer}s
                  </span>
                </div>
              </div>

              {/* ANIMATED VIDEO PLACEHOLDER STAGE */}
              <div className="relative rounded-3xl p-8 md:p-12 bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 text-white shadow-2xl overflow-hidden border-4 border-indigo-400 flex flex-col items-center justify-center min-h-[280px]">
                
                {/* Background Sparkles / Particles */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0,transparent_100%)]" />

                {/* Main Animated Vector Graphic */}
                <motion.div
                  animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="my-3 filter drop-shadow-2xl floating select-none flex items-center justify-center"
                >
                  <VectorIcon name={currentQuestion.animationType || currentQuestion.topicId} className="w-20 h-20 md:w-28 md:h-28 text-amber-300" />
                </motion.div>

                {/* Scenario text or caption */}
                <div className="max-w-md space-y-2 relative z-10">
                  <h4 className="text-xl md:text-2xl font-black text-amber-300 flex items-center justify-center gap-2">
                    <Tv className="w-6 h-6 text-amber-300" /> Videolavhani Tomosha Qiling
                  </h4>
                  <p className="text-xs md:text-sm font-bold text-indigo-200 leading-relaxed">
                    "{currentQuestion.scenarioContext || "Ushbu xavfsizlik va tabiat sabog'iga diqqat bilan qarang! Bilimjon hozir sizga savol beradi."}"
                  </p>
                </div>

                {/* Animated Progress Bar at bottom of Video */}
                <div className="w-full max-w-xs bg-indigo-950 h-2 rounded-full mt-6 overflow-hidden border border-indigo-700">
                  <motion.div
                    initial={{ width: '100%' }}
                    animate={{ width: `${(videoTimer / 8) * 100}%` }}
                    transition={{ duration: 1, ease: 'linear' }}
                    className="h-full bg-amber-400"
                  />
                </div>
              </div>

              {/* Sparky / Bilimjon Dialog & Action */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <SparkyAvatar
                    emotion="thinking"
                    size="sm"
                    soundEnabled={settings.soundEnabled}
                  />
                  <p className="text-xs md:text-sm font-black text-slate-700 text-left">
                    🤖 Bilimjon: "Tayyormisiz? Hozir o'rgangan xavfsizlik qoidangiz bo'yicha savol keladi!"
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={proceedToQuestion}
                  className="bg-emerald-400 hover:bg-emerald-500 text-emerald-950 font-black py-3.5 px-6 rounded-2xl shadow-[0_4px_0_#047857] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2 text-sm cursor-pointer whitespace-nowrap min-h-[48px]"
                >
                  Savolga O'tish <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* STAGE 2 & 3: QUESTION & EXPLANATION CARD */}
          {(quizState === 'question' || quizState === 'explanation') && (
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-card rounded-3xl p-6 md:p-10 border-4 border-amber-300 shadow-2xl space-y-8"
            >
              
              {/* BILIMJON QUESTION HEADER */}
              <div className="flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 border-3 border-amber-300 p-6 rounded-3xl shadow-md">
                <SparkyAvatar
                  emotion={quizState === 'explanation' ? (isAnswerCorrect ? 'cheer' : 'thinking') : 'happy'}
                  size="md"
                  soundEnabled={settings.soundEnabled}
                />

                <div className="space-y-2 text-center sm:text-left flex-1">
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <span className="text-xs font-black uppercase text-amber-900 bg-amber-200/80 px-3 py-1 rounded-full border border-amber-300">
                      🤖 Bilimjon So'ramoqda
                    </span>
                    {settings.voiceEnabled && (
                      <button
                        onClick={() => speakText(currentQuestion.questionText)}
                        className="p-1.5 bg-amber-200 hover:bg-amber-300 text-amber-950 rounded-full cursor-pointer"
                        title="Ovozli o'qish"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <h3 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
                    {currentQuestion.questionText}
                  </h3>
                </div>
              </div>

              {/* OPTIONS GRID / CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedOptionId === option.id;
                  const showResultState = quizState === 'explanation';
                  const isCorrectOption = option.isCorrect;

                  let optionStyle = 'bg-white hover:bg-amber-50 border-slate-200 text-slate-900 hover:border-amber-400';

                  if (isSelected && !showResultState) {
                    optionStyle = 'bg-amber-400 border-amber-500 text-amber-950 shadow-lg scale-[1.02] ring-4 ring-amber-300';
                  }

                  if (showResultState) {
                    if (isCorrectOption) {
                      optionStyle = 'bg-emerald-100 border-emerald-400 text-emerald-950 font-black shadow-md ring-4 ring-emerald-300';
                    } else if (isSelected && !isCorrectOption) {
                      optionStyle = 'bg-amber-100 border-amber-300 text-amber-950 opacity-90';
                    } else {
                      optionStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                    }
                  }

                  return (
                    <motion.button
                      key={option.id}
                      whileHover={!showResultState ? { scale: 1.02 } : {}}
                      whileTap={!showResultState ? { scale: 0.98 } : {}}
                      disabled={showResultState}
                      onClick={() => handleSelectOption(option.id)}
                      className={`p-5 md:p-6 rounded-3xl border-4 text-left font-black text-base md:text-lg transition-all flex items-center justify-between cursor-pointer min-h-[72px] ${optionStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <VectorIcon name={option.emoji || currentQuestion.topicId} className="w-8 h-8 shrink-0" />
                        <span className="leading-snug">{option.text}</span>
                      </div>

                      {showResultState && isCorrectOption && (
                        <CheckCircle2 className="w-7 h-7 text-emerald-600 fill-emerald-300" />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* ACTION BUTTON (SUBMIT ANSWER) */}
              {quizState === 'question' && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={!selectedOptionId}
                  onClick={handleSubmitAnswer}
                  className={`w-full py-4 px-6 rounded-2xl font-black text-lg shadow-xl transition-all cursor-pointer min-h-[56px] ${
                    selectedOptionId
                      ? 'bg-amber-400 hover:bg-amber-500 text-amber-950 shadow-[0_4px_0_#b45309]'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Javobni Tasdiqlash
                </motion.button>
              )}

              {/* STAGE 3: EXPLANATION CARD (CORRECT OR FRIENDLY WRONG) */}
              {quizState === 'explanation' && (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="space-y-6 pt-2"
                >
                  {/* Bilimjon Encouragement Message Banner */}
                  <div className={`p-6 rounded-3xl border-3 flex flex-col md:flex-row items-center justify-between gap-4 ${
                    isAnswerCorrect
                      ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                      : 'bg-amber-100 border-amber-300 text-amber-950'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-white rounded-2xl shadow-sm">
                        <Award className="w-7 h-7 text-amber-600" />
                      </div>
                      <div>
                        <h4 className="text-xl font-black">{bilimjonMessage}</h4>
                        <p className="text-xs font-bold opacity-80">
                          {isAnswerCorrect ? "+10 XP Mukofoti va Stars jamg'arildi!" : "Hechqisi yo'q, xavfsizlik qoidasini birga o'rganamiz!"}
                        </p>
                      </div>
                    </div>

                    {isAnswerCorrect && (
                      <span className="bg-emerald-500 text-white font-black px-4 py-2 rounded-full text-sm shadow-md">
                        +10 XP
                      </span>
                    )}
                  </div>

                  {/* EXPLANATION CARD WITH ILLUSTRATION */}
                  <div className="bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50 border-3 border-sky-300 rounded-3xl p-6 md:p-8 shadow-md flex flex-col md:flex-row items-center gap-6">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-white border-3 border-sky-200 flex items-center justify-center shadow-inner floating shrink-0 p-3">
                      <VectorIcon name={currentQuestion.explanationIllustration || currentQuestion.topicId} className="w-12 h-12 text-sky-600" />
                    </div>

                    <div className="space-y-2 text-center md:text-left">
                      <span className="text-xs font-black uppercase text-sky-900 bg-sky-200/80 px-3 py-1 rounded-full border border-sky-300">
                        Nima Uchun? (Tushuntirish)
                      </span>
                      <p className="text-base md:text-lg font-bold text-sky-950 leading-relaxed">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>

                  {/* NEXT QUESTION BUTTON */}
                  <button
                    onClick={handleNextQuestion}
                    className="w-full bg-amber-400 hover:bg-amber-500 text-amber-950 font-black py-4 px-6 rounded-2xl shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 text-lg cursor-pointer min-h-[56px]"
                  >
                    {currentQuestionIndex < activeQuestions.length - 1 ? (
                      <>Navbatdagi Savolga O'tish 🚀 <ArrowRight className="w-6 h-6" /></>
                    ) : (
                      <>Natijani Ko'rish 🏆 <Award className="w-6 h-6" /></>
                    )}
                  </button>
                </motion.div>
              )}

            </motion.div>
          )}

        </div>
      )}

      {/* RESULT PAGE (FINAL CELEBRATION) */}
      {quizState === 'result' && (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card rounded-3xl p-8 md:p-12 border-4 border-yellow-400 shadow-2xl max-w-2xl mx-auto text-center space-y-8"
        >
          {/* Hero Avatar & Trophy */}
          <div className="relative inline-block">
            <SparkyAvatar
              emotion="cheer"
              hat="superhero"
              size="lg"
              soundEnabled={settings.soundEnabled}
            />
            <div className="absolute -bottom-2 -right-2 text-5xl animate-bounce">🏆</div>
          </div>

          <div className="space-y-2">
            <span className="bg-amber-100 border-2 border-amber-400 text-amber-950 font-black text-xs uppercase px-4 py-1.5 rounded-full">
              {activeTopic.title} Testi Yakunlandi
            </span>

            <h3 className="text-4xl md:text-5xl font-black text-slate-900">
              {Math.round((scoreCount / activeQuestions.length) * 100) === 100 ? (
                "Siz haqiqiy Xavfsizlik Qahramonisiz! 🏆"
              ) : Math.round((scoreCount / activeQuestions.length) * 100) >= 80 ? (
                "Juda Yaxshi Natija! 🌟"
              ) : Math.round((scoreCount / activeQuestions.length) * 100) >= 60 ? (
                "Yaxshi Natija! 👍"
              ) : (
                "Yana Bir Bor Urinib Ko'raylik! 💪"
              )}
            </h3>

            <p className="text-base font-bold text-slate-600 max-w-md mx-auto">
              Siz ajoyib g'ayrat ko'rsatdingiz! Barcha bilimlaringiz hayotda sizni asraydi.
            </p>
          </div>

          {/* STATS GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 text-center">
              <span className="text-xs font-black text-amber-800 uppercase">Natija</span>
              <p className="text-2xl font-black text-amber-950">
                {Math.round((scoreCount / activeQuestions.length) * 100)}%
              </p>
            </div>

            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 text-center">
              <span className="text-xs font-black text-emerald-800 uppercase">To'g'ri</span>
              <p className="text-2xl font-black text-emerald-950">
                {scoreCount} / {activeQuestions.length}
              </p>
            </div>

            <div className="bg-sky-50 border-2 border-sky-300 rounded-2xl p-4 text-center">
              <span className="text-xs font-black text-sky-800 uppercase">XP Ishlandi</span>
              <p className="text-2xl font-black text-sky-950">
                +{xpEarned} XP
              </p>
            </div>

            <div className="bg-purple-50 border-2 border-purple-300 rounded-2xl p-4 text-center">
              <span className="text-xs font-black text-purple-800 uppercase">Max Combo</span>
              <p className="text-2xl font-black text-purple-950">
                {maxCombo}x 🔥
              </p>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => startQuiz(selectedTopicId)}
              className="w-full bg-amber-400 hover:bg-amber-500 text-amber-950 font-black py-4 px-6 rounded-2xl shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 text-base cursor-pointer min-h-[52px]"
            >
              <RotateCcw className="w-5 h-5" /> Testni Qayta O'ynash (Aralashtirilgan) 🔄
            </button>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setQuizState('topic_select')}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-900 font-black py-3.5 px-6 rounded-2xl border-2 border-slate-300 transition-all cursor-pointer min-h-[48px]"
              >
                Boshqa Mavzu Tanlash 🗺️
              </button>

              {onNavigateToBadges && (
                <button
                  onClick={onNavigateToBadges}
                  className="flex-1 bg-emerald-400 hover:bg-emerald-500 text-emerald-950 font-black py-3.5 px-6 rounded-2xl shadow-[0_4px_0_#047857] active:translate-y-1 active:shadow-none transition-all cursor-pointer min-h-[48px]"
                >
                  Nishonlarni Ko'rish 🏆
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}

    </div>
  );
};
