import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NavigationPage, SparkyHat, UserSettings, Badge, CustomBadge } from './types';
import { INITIAL_BADGES } from './data/mockData';
import { evaluateBadges } from './lib/achievements';
import { Header } from './components/Header';
import { NavigationNav } from './components/NavigationNav';
import { HomeWorld } from './components/HomeWorld';
import { LearningModule } from './components/LearningModule';
import { WonderLabPage } from './components/WonderLabPage';
import { StoryKingdomPage } from './components/StoryKingdomPage';
import { ExplorerPage } from './components/ExplorerPage';
import { SoundStudioPage } from './components/SoundStudioPage';
import { GamesPage } from './components/GamesPage';
import { KlubPage } from './components/KlubPage';
import { BadgeVaultPage } from './components/BadgeVaultPage';
import { SettingsModal } from './components/SettingsModal';
import { WelcomeModal } from './components/WelcomeModal';
import { usePersistentState } from './lib/usePersistentState';
import { touchStreak, getStreak, addMinute } from './lib/gamification';

export default function App() {
  const [currentPage, setCurrentPage] = useState<NavigationPage>('home');
  const [stars, setStars] = usePersistentState<number>('wondersparks_stars', 12);
  const [gems, setGems] = usePersistentState<number>('wondersparks_gems', 20);
  const [sparkyHat, setSparkyHat] = usePersistentState<SparkyHat>('wondersparks_hat', 'none');
  const [unlockedHats, setUnlockedHats] = usePersistentState<SparkyHat[]>('wondersparks_unlocked_hats', ['none']);
  const [badges, setBadges] = usePersistentState<Badge[]>('wondersparks_badges', INITIAL_BADGES);
  const [customBadges, setCustomBadges] = usePersistentState<CustomBadge[]>('wondersparks_custom_badges', []);
  const [streak, setStreak] = useState(() => getStreak().count);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  // Har safar sayt ochilganda/refreshda ko'rsatiladi (storage ishlatilmaydi)
  const [welcomeOpen, setWelcomeOpen] = useState<boolean>(true);

  const [settings, setSettings] = usePersistentState<UserSettings>('wondersparks_settings', {
    soundEnabled: true,
    voiceEnabled: true,
    calmMode: false,
    highContrast: false,
    dyslexicFont: false,
  });

  const handleAddStars = (amount: number) => {
    setStars(prev => prev + amount);
    // Har faoliyat: gems beriladi va kunlik seriya (streak) yangilanadi
    if (amount > 0) {
      setGems(prev => prev + Math.max(1, Math.round(amount / 2)));
      const st = touchStreak();
      setStreak(st.count);
    }
  };

  const handleBuyHat = (hat: SparkyHat, cost: number): boolean => {
    if (unlockedHats.includes(hat) || gems < cost) return false;
    setGems(prev => prev - cost);
    setUnlockedHats(prev => [...prev, hat]);
    return true;
  };

  // Har daqiqada "sarflangan vaqt" hisoblagichini oshiramiz
  useEffect(() => {
    const iv = setInterval(() => addMinute(), 60000);
    return () => clearInterval(iv);
  }, []);

  // Accent (mavzu) rangini CSS o'zgaruvchilariga qo'llaymiz
  useEffect(() => {
    const palette: Record<string, { hex: string; rgb: string; dark: string; deep: string }> = {
      green: { hex: '#7ee61a', rgb: '126, 230, 26', dark: '#4e9a0b', deep: '#10250a' },
      blue: { hex: '#38bdf8', rgb: '56, 189, 248', dark: '#0284c7', deep: '#082f49' },
      purple: { hex: '#a78bfa', rgb: '167, 139, 250', dark: '#7c3aed', deep: '#2e1065' },
      pink: { hex: '#f472b6', rgb: '244, 114, 182', dark: '#db2777', deep: '#500724' },
      orange: { hex: '#fb923c', rgb: '251, 146, 60', dark: '#ea580c', deep: '#431407' },
    };
    const p = palette[settings.accent || 'green'];
    const root = document.documentElement.style;
    root.setProperty('--ws-accent', p.hex);
    root.setProperty('--ws-accent-rgb', p.rgb);
    root.setProperty('--ws-accent-dark', p.dark);
    root.setProperty('--ws-accent-deep', p.deep);
  }, [settings.accent]);

  const handleUpdateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const handleAddCustomBadge = (badge: CustomBadge) => {
    setCustomBadges(prev => [...prev, badge]);
  };

  // --- Nishonlarni avtomatik ochish tizimi ---
  const [badgeToast, setBadgeToast] = useState<Badge | null>(null);
  const shownToastsRef = useRef<Set<string>>(new Set());

  // Yangi qo'shilgan nishonlarni (kod yangilanganda) mavjud ro'yxatga qo'shamiz
  useEffect(() => {
    setBadges(prev => {
      const ids = new Set(prev.map(b => b.id));
      const missing = INITIAL_BADGES.filter(b => !ids.has(b.id));
      return missing.length === 0 ? prev : [...prev, ...missing];
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Yulduz, faoliyat, maxsus nishon yoki nishonlar ro'yxati o'zgarganda qayta baholaymiz
  useEffect(() => {
    const run = () => {
      const res = evaluateBadges(badges, { stars, customBadgesCount: customBadges.length });
      if (res.newlyUnlocked.length > 0) {
        setBadges(res.badges);
        const fresh = res.newlyUnlocked.find(b => !shownToastsRef.current.has(b.id));
        if (fresh) {
          shownToastsRef.current.add(fresh.id);
          setBadgeToast(fresh);
        }
      }
    };
    run();
    window.addEventListener('wondersparks:progress', run);
    return () => window.removeEventListener('wondersparks:progress', run);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [badges, stars, customBadges.length]);

  // Toast avtomatik yopilishi
  useEffect(() => {
    if (!badgeToast) return;
    const t = setTimeout(() => setBadgeToast(null), 4000);
    return () => clearTimeout(t);
  }, [badgeToast]);

  const curiosityLevel = Math.floor(stars / 10) + 1;

  return (
    <div className={`ws-app-bg min-h-screen text-slate-100 selection:bg-lime-400/30 font-sans ${
      settings.highContrast ? 'contrast-125' : ''
    } ${settings.dyslexicFont ? 'tracking-wider leading-relaxed font-mono' : ''} ${
      settings.fontScale === 'lg' ? 'text-[1.12em]' : settings.fontScale === 'sm' ? 'text-[0.92em]' : ''
    }`}>

      {/* Top Bar Header */}
      <Header
        stars={stars}
        gems={gems}
        streak={streak}
        curiosityLevel={curiosityLevel}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onNavigateToVault={() => setCurrentPage('badge-vault')}
      />

      {/* Main Page View Container */}
      <main className="max-w-7xl mx-auto px-4 pt-6 pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: settings.calmMode ? 0 : 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: settings.calmMode ? 0 : -15 }}
            transition={{ duration: settings.calmMode ? 0.1 : 0.25 }}
          >
            {currentPage === 'home' && (
              <HomeWorld
                stars={stars}
                onAddStars={handleAddStars}
                onNavigate={(page) => setCurrentPage(page)}
                settings={settings}
                sparkyHat={sparkyHat}
              />
            )}

            {currentPage === 'learning' && (
              <LearningModule
                onAddStars={handleAddStars}
                settings={settings}
                onNavigateToBadges={() => setCurrentPage('badge-vault')}
              />
            )}

            {currentPage === 'wonder-lab' && (
              <WonderLabPage
                onAddStars={handleAddStars}
                settings={settings}
              />
            )}

            {currentPage === 'story-kingdom' && (
              <StoryKingdomPage
                onAddStars={handleAddStars}
                settings={settings}
              />
            )}

            {currentPage === 'explorer' && (
              <ExplorerPage
                onAddStars={handleAddStars}
                settings={settings}
              />
            )}

            {currentPage === 'sound-studio' && (
              <SoundStudioPage
                onAddStars={handleAddStars}
                settings={settings}
              />
            )}

            {currentPage === 'games' && (
              <GamesPage
                onAddStars={handleAddStars}
                settings={settings}
              />
            )}

            {currentPage === 'klub' && (
              <KlubPage
                stars={stars}
                gems={gems}
                streak={streak}
                sparkyHat={sparkyHat}
                unlockedHats={unlockedHats}
                badges={badges}
                onBuyHat={handleBuyHat}
                onSelectHat={setSparkyHat}
                onEarnGems={(n) => setGems(prev => prev + n)}
                onAddStars={handleAddStars}
                settings={settings}
              />
            )}

            {currentPage === 'badge-vault' && (
              <BadgeVaultPage
                badges={badges}
                customBadges={customBadges}
                onAddCustomBadge={handleAddCustomBadge}
                sparkyHat={sparkyHat}
                onSelectHat={setSparkyHat}
                onAddStars={handleAddStars}
                settings={settings}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Floating Navigation Bar */}
      <NavigationNav
        currentPage={currentPage}
        onNavigate={(page) => setCurrentPage(page)}
        soundEnabled={settings.soundEnabled}
      />

      {/* Premium Welcome Modal — har ochilishda chiqadi, faqat tugma bilan yopiladi */}
      <WelcomeModal open={welcomeOpen} onClose={() => setWelcomeOpen(false)} />

      {/* Settings & Accessibility Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
      />

      {/* Yangi nishon ochilganda bildirishnoma */}
      <AnimatePresence>
        {badgeToast && (
          <motion.button
            key={badgeToast.id}
            initial={{ opacity: 0, y: 60, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => { setBadgeToast(null); setCurrentPage('badge-vault'); }}
            className="fixed left-1/2 -translate-x-1/2 bottom-28 z-[60] cursor-pointer max-w-[92%]"
          >
            <div className="flex items-center gap-3 bg-white border-4 border-amber-400 rounded-3xl pl-3 pr-5 py-3 shadow-2xl">
              <motion.span
                animate={{ rotate: [0, -12, 12, -12, 0], scale: [1, 1.15, 1] }}
                transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 0.6 }}
                className="text-4xl"
              >
                {badgeToast.icon}
              </motion.span>
              <div className="text-left">
                <p className="text-[11px] font-black uppercase text-amber-700 tracking-wide">Yangi nishon ochildi! 🎉</p>
                <p className="text-base font-black text-slate-900 leading-tight">{badgeToast.title}</p>
              </div>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
