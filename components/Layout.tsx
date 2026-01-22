
import React, { useState, useEffect } from 'react';
import { Language, PageRoute, Theme } from '../types';
import { TEXTS, IMAGES } from '../constants';
import { LanguageSwitcher } from './LanguageSwitcher';
import { WhatsAppWidget } from './WhatsAppWidget';
import { CONTACT_INFO } from '../data';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  currentPage,
  onNavigate,
  lang,
  setLang,
  theme,
  toggleTheme
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Changed threshold to 10 for quicker reaction
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: PageRoute.HOME, label: TEXTS[lang]['nav.home'] },
    { id: PageRoute.WHO_WE_ARE, label: TEXTS[lang]['nav.who_we_are'] },
    { id: PageRoute.WHAT_WE_DO, label: TEXTS[lang]['nav.what_we_do'] },
    { id: PageRoute.CONTACT, label: TEXTS[lang]['nav.contact'] },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header
        className={`fixed w-full top-0 left-0 z-[100] transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-md border-b border-gray-100 dark:border-slate-800'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'
        }`}
      >
        {/* Contact Top Bar */}
        <div className="bg-alamine-900 text-white py-2.5 text-sm">
          <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-2">
            <div className="flex items-center gap-6">
              <a href={`tel:${CONTACT_INFO.us.phone}`} className="flex items-center gap-2 hover:text-energy-400 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <span className="font-semibold">{CONTACT_INFO.us.phone}</span>
              </a>
              <a href={`https://wa.me/${CONTACT_INFO.us.whatsapp.replace(/[^\d]/g, '')}`} className="hidden md:flex items-center gap-2 hover:text-energy-400 transition-colors" target="_blank" rel="noopener noreferrer">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/></svg>
                <span className="font-semibold">WhatsApp</span>
              </a>
            </div>
            <span className="text-xs text-slate-300 hidden md:block">{lang === Language.EN ? 'Response time: 2 hours during business hours' : 'Temps de réponse: 2 heures pendant les heures ouvrables'}</span>
          </div>
        </div>

        <div className="container mx-auto px-6 flex justify-between items-center mt-3">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => onNavigate(PageRoute.HOME)}
          >
            <div className={`transition-transform duration-300 group-hover:scale-110`}>
                <img 
                  src={isScrolled ? '/alamine_logo.png' : '/alamine_logo_dark.svg'} 
                  alt="Alamine Logo" 
                  className={`h-10 w-10 object-contain`} 
                />
            </div>
            <span className={`text-2xl font-bold tracking-tight transition-colors duration-300 ${isScrolled ? 'text-alamine-900 dark:text-white' : 'text-white drop-shadow-md'}`}>
              ALAMINE
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10" role="navigation" aria-label="Main Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-bold uppercase tracking-widest relative px-1 py-2 transition-colors duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy-500 rounded-sm ${
                  currentPage === item.id
                    ? isScrolled ? 'text-energy-600 dark:text-energy-400' : 'text-energy-400'
                    : isScrolled ? 'text-slate-600 dark:text-slate-300 hover:text-alamine-600 dark:hover:text-white' : 'text-white/90 hover:text-white'
                }`}
                aria-current={currentPage === item.id ? 'page' : undefined}
              >
                {item.label}
                {/* Underline Animation */}
                <span className={`absolute -bottom-0.5 left-0 h-1 bg-energy-500 transition-all duration-300 ease-out ${
                    currentPage === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </button>
            ))}
          </nav>

          {/* Controls */}
          <div className="hidden md:flex items-center gap-4">
            <div className={`${isScrolled ? 'bg-gray-100 dark:bg-slate-800' : 'bg-white/20 backdrop-blur-sm'} rounded-full p-1 transition-colors duration-300`}>
                 <LanguageSwitcher currentLang={lang} onToggle={setLang} variant={isScrolled ? 'dark' : 'light'} />
            </div>
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 ${isScrolled ? 'text-slate-600 hover:bg-gray-100 dark:text-slate-300 dark:hover:bg-slate-800' : 'text-white hover:bg-white/20'}`}
              aria-label="Toggle Theme"
            >
              {theme === Theme.LIGHT ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className={`md:hidden p-2 rounded-md transition-colors ${isScrolled ? 'text-slate-900 dark:text-white' : 'text-white bg-black/20 backdrop-blur-sm'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
             </svg>
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-t dark:border-slate-800 shadow-2xl fixed w-full left-0 top-[calc(var(--header-height,110px))] flex flex-col z-50 max-h-[calc(100vh-110px)] overflow-y-auto">
             {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left text-base font-semibold p-5 border-b border-gray-100 dark:border-slate-800 transition-all duration-200 ${
                  currentPage === item.id
                    ? 'bg-gradient-to-r from-energy-50 to-transparent dark:from-slate-800 dark:to-transparent text-energy-600 dark:text-energy-400 border-l-4 border-l-energy-500'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 active:bg-gray-100 dark:active:bg-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="flex flex-col gap-3 p-5 bg-gray-50 dark:bg-slate-950 border-t-2 border-gray-200 dark:border-slate-800">
               <div className="flex justify-center">
                 <LanguageSwitcher currentLang={lang} onToggle={setLang} variant="dark" />
               </div>
               <button
                  onClick={toggleTheme}
                  className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 px-4 py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
                >
                  <span>{theme === Theme.LIGHT ? 'Dark Mode' : 'Light Mode'}</span>
                  {theme === Theme.LIGHT ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                  )}
                </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-[110px]">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
               <div className="flex items-center gap-2">
                 <img src="/alamine_logo.png" alt="Alamine Logo" className="h-8 w-8 object-contain" />
                 <span className="text-xl font-bold text-white">ALAMINE</span>
               </div>
               <div className="space-y-2 text-sm opacity-80 mt-4">
                 <p className="flex items-center gap-2">
                   <svg className="w-4 h-4 text-energy-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                   {TEXTS[lang]['footer.loc.us']} <br/>California, USA
                 </p>
                 <p className="flex items-center gap-2">
                   <svg className="w-4 h-4 text-energy-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                   {TEXTS[lang]['footer.loc.gn']} <br/>Conakry, Guinea
                 </p>
               </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider border-b border-energy-600 inline-block pb-1">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => onNavigate(PageRoute.WHAT_WE_DO)} className="hover:text-energy-500 transition-colors">Workplace Solutions</button></li>
                <li><button onClick={() => onNavigate(PageRoute.WHAT_WE_DO)} className="hover:text-energy-500 transition-colors">Global IT & Cloud</button></li>
                <li><button onClick={() => onNavigate(PageRoute.WHAT_WE_DO)} className="hover:text-energy-500 transition-colors">Cybersecurity</button></li>
                <li><button onClick={() => onNavigate(PageRoute.WHAT_WE_DO)} className="hover:text-energy-500 transition-colors">Renewable Energy</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider border-b border-energy-600 inline-block pb-1">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => onNavigate(PageRoute.WHO_WE_ARE)} className="hover:text-energy-500 transition-colors">{TEXTS[lang]['nav.who_we_are']}</button></li>
                <li><button onClick={() => onNavigate(PageRoute.CONTACT)} className="hover:text-energy-500 transition-colors">{TEXTS[lang]['nav.contact']}</button></li>
              </ul>
            </div>

            <div>
               <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider border-b border-energy-600 inline-block pb-1">Connect</h4>
               <p className="text-sm mb-4">solutions@aalamine.com</p>
               <div className="flex gap-4">
                 {/* Social placeholders */}
                 <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center hover:bg-energy-600 transition-colors cursor-pointer">In</div>
                 <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center hover:bg-energy-600 transition-colors cursor-pointer">X</div>
               </div>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs opacity-50 flex flex-col md:flex-row justify-between items-center">
            <span>{TEXTS[lang]['footer.rights']}</span>
            <span className="mt-2 md:mt-0">Designed for Impact across Continents</span>
          </div>
        </div>
      </footer>

      {/* WhatsApp Chat Widget */}
      <WhatsAppWidget lang={lang} currentPage={currentPage} />
    </div>
  );
};
