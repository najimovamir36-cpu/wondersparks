export type NavigationPage =
  | 'home'
  | 'learning'
  | 'wonder-lab'
  | 'story-kingdom'
  | 'explorer'
  | 'sound-studio'
  | 'games'
  | 'klub'
  | 'badge-vault';

export type SparkyEmotion = 'happy' | 'excited' | 'thinking' | 'starry' | 'giggle' | 'cheer';

export type SparkyHat = 'none' | 'wizard' | 'astronaut' | 'party' | 'superhero' | 'crown' | 'flower';

export type LearningTopicId = 'road' | 'fire' | 'internet' | 'waste';

export interface MiniMissionChoice {
  id: string;
  text: string;
  isCorrect: boolean;
  encouragement: string;
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  emoji: string;
  illustrationBg: string;
  story: string;
  knowledgeCard: string;
  safetyTip: string;
  funFact: string;
  didYouKnow: string;
  videoUrl?: string;
  miniMission: {
    title: string;
    description: string;
    question: string;
    choices: MiniMissionChoice[];
  };
}

export interface LearningTopic {
  id: LearningTopicId;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  bgGradient: string;
  borderColor: string;
  accentColor: string;
  lessons: Lesson[];
}

export interface Badge {
  id: string;
  title: string;
  icon: string;
  description: string;
  category: 'wonder' | 'story' | 'space' | 'music' | 'social';
  unlocked: boolean;
  unlockedAt?: string;
  color: string;
}

export interface UserSettings {
  soundEnabled: boolean;
  voiceEnabled: boolean;
  calmMode: boolean;
  highContrast: boolean;
  dyslexicFont: boolean;
  fontScale?: 'sm' | 'md' | 'lg';
  accent?: 'green' | 'blue' | 'purple' | 'pink' | 'orange';
}

export interface CuriosityFact {
  id: string;
  question: string;
  answer: string;
  category: 'space' | 'animals' | 'nature' | 'science' | 'art';
  funFact: string;
  icon: string;
  color: string;
  soundName?: string;
}

export interface StoryPage {
  pageNumber: number;
  text: string;
  imagePrompt?: string;
  illustrationBg?: string;
  interactiveChoice?: {
    question: string;
    options: { label: string; encouragingFeedback: string }[];
  };
}

export interface Story {
  id: string;
  title: string;
  author: string;
  coverIcon: string;
  themeColor: string;
  hero: string;
  realm: string;
  pages: StoryPage[];
  badgeEarned: string;
}

export interface CustomBadge {
  id: string;
  name: string;
  bgShape: 'star' | 'circle' | 'shield' | 'heart';
  bgColor: string;
  sticker: string;
  createdDate: string;
}

export type QuizQuestionType = 'multiple_choice' | 'image_choice' | 'true_false' | 'scenario';

export interface QuizOption {
  id: string;
  text: string;
  emoji?: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  topicId: LearningTopicId;
  questionType: QuizQuestionType;
  questionText: string;
  scenarioContext?: string;
  animationType: string;
  animationTitle: string;
  animationEmoji: string;
  options: QuizOption[];
  explanation: string;
  explanationIllustration: string;
}

export interface QuizResult {
  topicId: LearningTopicId;
  score: number;
  totalQuestions: number;
  xpEarned: number;
  starsEarned: number;
  percentage: number;
  date: string;
}
