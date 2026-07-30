import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Volume2, Mic, Eye, Sparkles, Heart, Settings } from 'lucide-react';
import { UserSettings } from '../types';
import { soundFx } from '../lib/sound';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: UserSettings;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="relative w-full max-w-lg glass-card rounded-3xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={() => {
              soundFx.pop(settings.soundEnabled);
              onClose();
            }}
            aria-label="Sozlamalarni yopish"
            className="absolute top-4 right-4 w-12 h-12 rounded-2xl bg-amber-500/15 hover:bg-amber-500/20 border-2 border-amber-300 flex items-center justify-center text-amber-100 font-bold transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Title */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/15 border-2 border-teal-300 flex items-center justify-center text-teal-300">
              <Settings className="w-6 h-6 text-teal-600" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-100">Platforma Sozlamalari</h2>
              <p className="text-xs font-bold text-slate-500">Bolalarga qulaylik yaratuvchi xususiyatlar</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Sound FX Toggle */}
            <div className="flex items-center justify-between p-4 bg-amber-500/10 rounded-2xl border-2 border-amber-200">
              <div className="flex items-center gap-3">
                <Volume2 className="w-6 h-6 text-amber-600" />
                <div>
                  <p className="font-black text-amber-100 text-base">Quvnoq Ovoz Samaralari</p>
                  <p className="text-xs font-semibold text-amber-700">Tugmalar, musiqalar va tovushlar</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(e) => onUpdateSettings({ soundEnabled: e.target.checked })}
                className="w-8 h-8 rounded-lg accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Voice Speech Synthesis Toggle */}
            <div className="flex items-center justify-between p-4 bg-teal-500/10 rounded-2xl border-2 border-teal-200">
              <div className="flex items-center gap-3">
                <Mic className="w-6 h-6 text-teal-600" />
                <div>
                  <p className="font-black text-teal-100 text-base">Ovozli O'qib Berish</p>
                  <p className="text-xs font-semibold text-teal-700">Sparky ertak va javoblarni ovozli o'qiydi!</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.voiceEnabled}
                onChange={(e) => onUpdateSettings({ voiceEnabled: e.target.checked })}
                className="w-8 h-8 rounded-lg accent-teal-500 cursor-pointer"
              />
            </div>

            {/* Calm Mode */}
            <div className="flex items-center justify-between p-4 bg-emerald-500/10 rounded-2xl border-2 border-emerald-200">
              <div className="flex items-center gap-3">
                <Heart className="w-6 h-6 text-emerald-600" />
                <div>
                  <p className="font-black text-emerald-100 text-base">Sokin va Yumshoq Rejim</p>
                  <p className="text-xs font-semibold text-emerald-700">Tez harakatlarni va animatsiyalarni kamaytiradi</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.calmMode}
                onChange={(e) => onUpdateSettings({ calmMode: e.target.checked })}
                className="w-8 h-8 rounded-lg accent-emerald-500 cursor-pointer"
              />
            </div>

            {/* High Contrast */}
            <div className="flex items-center justify-between p-4 bg-indigo-500/10 rounded-2xl border-2 border-indigo-200">
              <div className="flex items-center gap-3">
                <Eye className="w-6 h-6 text-indigo-600" />
                <div>
                  <p className="font-black text-indigo-100 text-base">Yuqori Kontrastli Matn</p>
                  <p className="text-xs font-semibold text-indigo-700">Matnlarni o'qishni osonlashtiradi</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.highContrast}
                onChange={(e) => onUpdateSettings({ highContrast: e.target.checked })}
                className="w-8 h-8 rounded-lg accent-indigo-500 cursor-pointer"
              />
            </div>

            {/* Dyslexic Friendly Font */}
            <div className="flex items-center justify-between p-4 bg-purple-500/10 rounded-2xl border-2 border-purple-200">
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-purple-600" />
                <div>
                  <p className="font-black text-purple-100 text-base">O'qishni Yengillashtiruvchi Shrift</p>
                  <p className="text-xs font-semibold text-purple-700">Harflar orasidagi masofani kengaytiradi</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.dyslexicFont}
                onChange={(e) => onUpdateSettings({ dyslexicFont: e.target.checked })}
                className="w-8 h-8 rounded-lg accent-purple-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Mavzu rangi */}
          <div className="mt-4 p-4 bg-lime-500/10 rounded-2xl border-2 border-lime-500/20">
            <p className="font-black text-lime-100 text-base mb-2">Mavzu Rangi 🎨</p>
            <div className="flex gap-3 justify-center">
              {([['green', '#7ee61a'], ['blue', '#38bdf8'], ['purple', '#a78bfa'], ['pink', '#f472b6'], ['orange', '#fb923c']] as const).map(([v, hex]) => {
                const active = (settings.accent || 'green') === v;
                return (
                  <button
                    key={v}
                    onClick={() => { soundFx.chime(settings.soundEnabled); onUpdateSettings({ accent: v }); }}
                    aria-label={`${v} rang`}
                    className={`w-11 h-11 rounded-full cursor-pointer transition-all ${active ? 'ring-4 ring-white/70 scale-110' : 'ring-2 ring-white/20'}`}
                    style={{ background: hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Shrift o'lchami */}
          <div className="mt-4 p-4 bg-cyan-500/10 rounded-2xl border-2 border-cyan-500/20">
            <p className="font-black text-cyan-100 text-base mb-2">Shrift O'lchami</p>
            <div className="flex gap-2">
              {([['sm', 'Kichik'], ['md', 'O\'rta'], ['lg', 'Katta']] as const).map(([v, label]) => {
                const active = (settings.fontScale || 'md') === v;
                return (
                  <button
                    key={v}
                    onClick={() => { soundFx.pop(settings.soundEnabled); onUpdateSettings({ fontScale: v }); }}
                    className={`flex-1 py-2.5 rounded-xl font-black text-sm cursor-pointer ${active ? 'bg-gradient-to-b from-lime-400 to-green-500 text-green-950' : 'bg-white/5 text-slate-300 border border-lime-400/20'}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Progressni tiklash */}
          <div className="mt-4 p-4 bg-red-500/10 rounded-2xl border-2 border-red-500/20 flex items-center justify-between gap-3">
            <div>
              <p className="font-black text-red-200 text-base">Progressni Tiklash</p>
              <p className="text-xs font-semibold text-red-300/70">Barcha yulduz, nishon va yutuqlar o'chadi</p>
            </div>
            <button
              onClick={() => {
                if (confirm('Haqiqatan barcha progressni tiklamoqchimisiz? Bu qaytarib bo\'lmaydi.')) {
                  Object.keys(localStorage).filter(k => k.startsWith('wondersparks_')).forEach(k => localStorage.removeItem(k));
                  location.reload();
                }
              }}
              className="bg-red-500/20 hover:bg-red-500/30 border border-red-400/40 text-red-200 font-black text-sm px-4 py-2.5 rounded-xl cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              Tiklash
            </button>
          </div>

          <div className="mt-6 pt-4 border-t-2 border-slate-100 flex justify-end">
            <button
              onClick={() => {
                soundFx.chime(settings.soundEnabled);
                onClose();
              }}
              className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-black py-3.5 px-6 rounded-2xl shadow-[0_4px_0_#b45309] active:translate-y-1 active:shadow-none transition-all cursor-pointer min-h-[48px]"
            >
              Saqlash va Yopish 🎉
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
