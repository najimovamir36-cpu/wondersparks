import { useState, useEffect } from 'react';

/**
 * useState kabi, lekin qiymatni localStorage'da saqlaydi.
 * Sahifa yangilangandan keyin ham progress yo'qolmaydi.
 */
export function usePersistentState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? (JSON.parse(saved) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`localStorage saqlashda xato (${key}):`, e);
    }
  }, [key, value]);

  return [value, setValue] as const;
}
