
import React from 'react';
import { Language } from '../types';

interface LanguageSwitcherProps {
  currentLang: Language;
  onToggle: (lang: Language) => void;
  variant?: 'light' | 'dark'; // 'light' for dark background contexts (header top), 'dark' for light background contexts (header scrolled)
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ currentLang, onToggle, variant = 'dark' }) => {
  const containerClass = variant === 'light' 
    ? 'bg-white/10 border border-white/20' 
    : 'bg-gray-100 dark:bg-slate-700';

  const activeClass = variant === 'light'
    ? 'bg-white text-alamine-900' 
    : 'bg-white text-alamine-900 shadow-sm dark:bg-slate-800 dark:text-white';

  const inactiveClass = variant === 'light'
    ? 'text-white/70 hover:text-white'
    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200';

  return (
    <div className={`flex items-center space-x-1 rounded-full p-1 transition-colors duration-300 ${containerClass}`}>
      <button
        type="button"
        onClick={() => onToggle(Language.EN)}
        disabled={currentLang === Language.EN}
        aria-label="Switch to English"
        className={`px-3 py-2 min-h-[36px] min-w-[36px] rounded-full text-xs font-bold transition-all ${
          currentLang === Language.EN ? activeClass : inactiveClass
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onToggle(Language.FR)}
        disabled={currentLang === Language.FR}
        aria-label="Basculer en francais"
        className={`px-3 py-2 min-h-[36px] min-w-[36px] rounded-full text-xs font-bold transition-all ${
          currentLang === Language.FR ? activeClass : inactiveClass
        }`}
      >
        FR
      </button>
    </div>
  );
}
