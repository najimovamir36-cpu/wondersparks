// Streak (kunlik seriya), kunlik vazifalar va yordamchi hisoblagichlar

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

// --- Streak ---
export interface StreakState {
  count: number;
  lastActive: string;
  best: number;
  freezes: number;
}

const STREAK_KEY = 'wondersparks_streak';

export function getStreak(): StreakState {
  try {
    const s = localStorage.getItem(STREAK_KEY);
    if (s) return { freezes: 0, ...JSON.parse(s) };
  } catch {}
  return { count: 0, lastActive: '', best: 0, freezes: 0 };
}

function saveStreak(st: StreakState) {
  try {
    localStorage.setItem(STREAK_KEY, JSON.stringify(st));
    window.dispatchEvent(new Event('wondersparks:progress'));
  } catch {}
}

// Muzlatgich qo'shish (do'kondan sotib olinganda)
export function addStreakFreeze(n = 1) {
  const st = getStreak();
  st.freezes += n;
  saveStreak(st);
}

// Har faoliyatda chaqiriladi: bugungi kunni seriyaga qo'shadi
export function touchStreak(): StreakState {
  const st = getStreak();
  const today = todayKey();
  if (st.lastActive === today) return st; // bugun allaqachon hisoblangan
  if (st.lastActive === yesterdayKey() || st.lastActive === '') {
    st.count += 1;
  } else if (st.freezes > 0) {
    // Kun o'tkazib yuborilgan, lekin muzlatgich bor — seriya saqlanadi
    st.freezes -= 1;
    st.count += 1;
  } else {
    st.count = 1; // uzilish
  }
  st.lastActive = today;
  st.best = Math.max(st.best, st.count);
  saveStreak(st);
  return st;
}

// --- Kunlik vazifalar ---
export interface DailyQuest {
  id: string;
  label: string;
  emoji: string;
  goal: number;
  progress: number;
  reward: number; // gems
  done: boolean;
  claimed: boolean;
}

interface DailySnapshot {
  date: string;
  stars: number;
  games: number;
  lessons: number;
  minutes: number;
  claimed: string[];
}

const DAILY_KEY = 'wondersparks_daily_quests';

function readNum(key: string): number {
  try {
    const v = localStorage.getItem(key);
    return v ? Number(JSON.parse(v)) : 0;
  } catch {
    return 0;
  }
}

function currentStats() {
  let games = 0, lessons = 0, minutes = 0;
  try {
    const act = JSON.parse(localStorage.getItem('wondersparks_activity') || '{}');
    games = act.gamesPlayed || 0;
  } catch {}
  try {
    lessons = (JSON.parse(localStorage.getItem('wondersparks_learning_progress') || '[]')).length;
  } catch {}
  minutes = readNum('wondersparks_minutes');
  const stars = readNum('wondersparks_stars');
  return { stars, games, lessons, minutes };
}

function getSnapshot(): DailySnapshot {
  const today = todayKey();
  let snap: DailySnapshot | null = null;
  try {
    snap = JSON.parse(localStorage.getItem(DAILY_KEY) || 'null');
  } catch {}
  if (!snap || snap.date !== today) {
    const c = currentStats();
    snap = { date: today, stars: c.stars, games: c.games, lessons: c.lessons, minutes: c.minutes, claimed: [] };
    try { localStorage.setItem(DAILY_KEY, JSON.stringify(snap)); } catch {}
  }
  return snap;
}

export function getDailyQuests(): DailyQuest[] {
  const snap = getSnapshot();
  const c = currentStats();
  const starsGained = Math.max(0, c.stars - snap.stars);
  const gamesPlayed = Math.max(0, c.games - snap.games);
  const lessonsDone = Math.max(0, c.lessons - snap.lessons);

  const defs = [
    { id: 'q-stars', label: 'Bugun 30 yulduz to\'pla', emoji: '⭐', goal: 30, progress: starsGained, reward: 15 },
    { id: 'q-game', label: 'Bitta o\'yin o\'yna', emoji: '🎮', goal: 1, progress: gamesPlayed, reward: 10 },
    { id: 'q-lesson', label: 'Bitta saboqni tugat', emoji: '📚', goal: 1, progress: lessonsDone, reward: 10 },
  ];

  return defs.map(d => ({
    ...d,
    progress: Math.min(d.progress, d.goal),
    done: d.progress >= d.goal,
    claimed: snap.claimed.includes(d.id),
  }));
}

export function claimQuest(id: string): boolean {
  const snap = getSnapshot();
  const quests = getDailyQuests();
  const q = quests.find(x => x.id === id);
  if (!q || !q.done || q.claimed) return false;
  snap.claimed.push(id);
  try { localStorage.setItem(DAILY_KEY, JSON.stringify(snap)); } catch {}
  return true;
}

// --- Vaqt (daqiqa) hisoblagichi ---
export function addMinute() {
  const m = readNum('wondersparks_minutes') + 1;
  try { localStorage.setItem('wondersparks_minutes', JSON.stringify(m)); } catch {}
}

export function getMinutes(): number {
  return readNum('wondersparks_minutes');
}
