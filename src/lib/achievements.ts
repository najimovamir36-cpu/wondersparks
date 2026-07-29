import { Badge } from '../types';

// Foydalanuvchi faoliyatini kuzatuvchi hisoblagichlar
interface Activity {
  sparkyQuestions: number;
  planetsSeen: number[];
  animalSounds: number;
  storiesCreated: number;
  kindChoices: number;
  gamesPlayed: number;
}

const ACTIVITY_KEY = 'wondersparks_activity';
const PROGRESS_EVENT = 'wondersparks:progress';

const DEFAULT_ACTIVITY: Activity = {
  sparkyQuestions: 0,
  planetsSeen: [],
  animalSounds: 0,
  storiesCreated: 0,
  kindChoices: 0,
  gamesPlayed: 0,
};

export function getActivity(): Activity {
  try {
    const saved = localStorage.getItem(ACTIVITY_KEY);
    return saved ? { ...DEFAULT_ACTIVITY, ...JSON.parse(saved) } : { ...DEFAULT_ACTIVITY };
  } catch {
    return { ...DEFAULT_ACTIVITY };
  }
}

function saveActivity(a: Activity) {
  try {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(a));
  } catch (e) {}
  // Nishonlarni qayta baholash uchun App'ga xabar beramiz
  try {
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch (e) {}
}

function readList(key: string): any[] {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function readObject(key: string): Record<string, unknown> {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

// --- Faoliyatni qayd qiluvchilar (komponentlardan chaqiriladi) ---

export function recordSparkyQuestion() {
  const a = getActivity();
  a.sparkyQuestions += 1;
  saveActivity(a);
}

export function recordPlanetSeen(index: number) {
  const a = getActivity();
  if (!a.planetsSeen.includes(index)) {
    a.planetsSeen.push(index);
    saveActivity(a);
  }
}

export function recordAnimalSound() {
  const a = getActivity();
  a.animalSounds += 1;
  saveActivity(a);
}

export function recordStoryCreated() {
  const a = getActivity();
  a.storiesCreated += 1;
  saveActivity(a);
}

export function recordKindChoice() {
  const a = getActivity();
  a.kindChoices += 1;
  saveActivity(a);
}

export function recordGamePlayed() {
  const a = getActivity();
  a.gamesPlayed += 1;
  saveActivity(a);
}

// --- Nishonlarni baholash ---

const ROAD_LESSON_IDS = ['road-1', 'road-2', 'road-3', 'road-4', 'road-5', 'road-6'];

export interface EvaluateContext {
  stars: number;
  customBadgesCount: number;
}

/**
 * Joriy nishonlar va foydalanuvchi faoliyatiga qarab yangi nishonlarni ochadi.
 * Hech narsa o'zgarmasa, o'sha `prev` massivning o'zini qaytaradi (qayta render bo'lmasligi uchun).
 */
export function evaluateBadges(
  prev: Badge[],
  ctx: EvaluateContext
): { badges: Badge[]; newlyUnlocked: Badge[] } {
  const a = getActivity();
  const lessons = readList('wondersparks_learning_progress') as string[];
  const quizScores = readObject('wondersparks_quiz_high_scores');
  const music = readList('wondersparks_music_watched') as string[];

  const roadAllDone = ROAD_LESSON_IDS.every(id => lessons.includes(id));

  // Nishon id -> shart
  const unlockRules: Record<string, boolean> = {
    'first-spark': a.sparkyQuestions >= 1,
    'super-curious': a.sparkyQuestions >= 5,
    'space-cadet': a.planetsSeen.length >= 8,
    'animal-whisperer': a.animalSounds >= 5,
    'story-crafter': a.storiesCreated >= 1,
    'kindness-hero': a.kindChoices >= 1,
    'music-maestro': music.length >= 1,
    'badge-creator': ctx.customBadgesCount >= 1,
    // Yangi nishonlar:
    'lesson-starter': lessons.length >= 1,
    'road-master': roadAllDone,
    'quiz-whiz': Object.keys(quizScores).length >= 1,
    'star-collector': ctx.stars >= 50,
    'game-master': a.gamesPlayed >= 1,
  };

  const newlyUnlocked: Badge[] = [];
  let changed = false;

  const badges = prev.map(b => {
    if (!b.unlocked && unlockRules[b.id]) {
      changed = true;
      const updated: Badge = { ...b, unlocked: true, unlockedAt: 'Hozirgina' };
      newlyUnlocked.push(updated);
      return updated;
    }
    return b;
  });

  return { badges: changed ? badges : prev, newlyUnlocked };
}
