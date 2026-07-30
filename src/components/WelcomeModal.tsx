import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface WelcomeModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Premium "Xush kelibsiz" modali.
 * - Har safar ochilganda ko'rsatiladi (hech qanday storage ishlatilmaydi).
 * - Faqat "Loyihani ko'rish" tugmasi bilan yopiladi (ESC / tashqi bosishda emas).
 * - Glassmorphism, backdrop blur, fade + scale animatsiya, body scroll blok, focus trap.
 */
export const WelcomeModal: React.FC<WelcomeModalProps> = ({ open, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Body scroll'ni bloklaymiz
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  // Fokusni tugmaga qo'yamiz + focus trap + ESC'ni bloklaymiz
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => closeBtnRef.current?.focus(), 100);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        // ESC bilan yopilmasin
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (e.key === 'Tab') {
        // Fokus modal ichida qolsin (focus trap)
        const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => { clearTimeout(t); document.removeEventListener('keydown', onKeyDown, true); };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {/* Qora yarim shaffof + blur fon (bosilganda yopilmaydi) */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-[12px]" aria-hidden="true" />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border border-white/15
                       bg-white/[0.07] backdrop-blur-2xl p-7 sm:p-9
                       shadow-[0_24px_80px_-12px_rgba(0,0,0,0.7)]
                       ring-1 ring-white/5"
            style={{
              backgroundImage:
                'radial-gradient(120% 100% at 50% 0%, rgba(126,230,26,0.10) 0%, rgba(255,255,255,0.02) 45%, transparent 100%)',
            }}
          >
            {/* Yuqori nozik yoritqich chiziq */}
            <div className="absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-lime-300/60 to-transparent" aria-hidden="true" />

            {/* Logo/belgi */}
            <div className="flex justify-center mb-5">
              <motion.div
                initial={{ scale: 0.6, rotate: -12, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ delay: 0.12, type: 'spring', stiffness: 260, damping: 18 }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-lime-400 to-green-500
                           flex items-center justify-center shadow-[0_0_30px_rgba(126,230,26,0.45)]"
              >
                <Sparkles className="w-8 h-8 text-green-950" />
              </motion.div>
            </div>

            {/* Sarlavha */}
            <h2 id="welcome-title" className="text-center text-2xl sm:text-3xl font-black text-white tracking-tight">
              Assalomu alaykum, ustoz! <span className="inline-block">👋</span>
            </h2>

            {/* Matn */}
            <div className="mt-5 space-y-3.5 text-[13.5px] sm:text-[15px] leading-relaxed text-slate-300/90 font-medium">
              <p>Avvalo, ushbu loyihani ko‘rib chiqayotganingiz uchun katta rahmat.</p>
              <p>
                Bu loyiha davomida ko‘p narsani aynan sizning darslaringiz orqali <span className="text-lime-300 font-bold">0 dan</span> o‘rgandim.
                Har bir dars menga yangi bilim va tajriba berdi. Shu bilimlar asosida ushbu loyihani yaratishga harakat qildim.
              </p>
              <p>
                Albatta, kamchiliklar bo‘lishi mumkin. Agar tavsiya va fikrlaringizni bildirsangiz, bundan juda xursand bo‘laman
                va keyingi loyihalarimda ularni albatta inobatga olaman.
              </p>
              <p>Menga bergan bilimlaringiz, sabringiz va qo‘llab-quvvatlaganingiz uchun chin dildan rahmat! 🙏</p>
            </div>

            {/* Imzo */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-sm text-slate-400">Hurmat bilan,</p>
              <p className="text-base font-black text-white">Amir Temur Najimov</p>
            </div>

            {/* Tugma */}
            <motion.button
              ref={closeBtnRef}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              aria-label="Loyihani ko‘rish va modalni yopish"
              className="mt-7 w-full ws-neon-btn rounded-2xl py-4 font-black text-base
                         flex items-center justify-center gap-2 cursor-pointer
                         focus:outline-none focus:ring-4 focus:ring-lime-400/40"
            >
              Loyihani ko‘rish <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
