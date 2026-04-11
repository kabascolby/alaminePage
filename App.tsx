import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { HeroCarousel } from './components/HeroCarousel';
import { Testimonials } from './components/Testimonials';
import { CaseStudies } from './components/CaseStudies';
import { Pricing } from './components/Pricing';
import { FAQComponent } from './components/FAQ';
import { Team } from './components/Team';
import { DownloadResource } from './components/DownloadResource';
import { ContactForm } from './components/ContactForm';
import { Language, PageRoute, Theme } from './types';
import { TEXTS, IMAGES } from './constants';
import { initAnalytics, trackEvent, trackPageView } from './utils/analytics';

const LANGUAGE_STORAGE_KEY = 'lang';
const THEME_STORAGE_KEY = 'theme';

// --- SEO: Page title map for dynamic document.title ---
const PAGE_TITLES: Record<PageRoute, Record<Language, string>> = {
  [PageRoute.HOME]: {
    [Language.EN]: 'Alamine | IT Solutions, Solar Energy & Cloud Services — California & Guinea',
    [Language.FR]: 'Alamine | Solutions IT, Énergie Solaire & Cloud — Californie & Guinée',
  },
  [PageRoute.WHO_WE_ARE]: {
    [Language.EN]: 'About Us — Alamine | Our Global Footprint in Tech & Energy',
    [Language.FR]: 'Qui sommes-nous — Alamine | Notre Empreinte Mondiale Tech & Énergie',
  },
  [PageRoute.WHAT_WE_DO]: {
    [Language.EN]: 'Our Services — Alamine | IT, Cloud, Solar Energy & Cybersecurity',
    [Language.FR]: 'Nos Services — Alamine | IT, Cloud, Énergie Solaire & Cybersécurité',
  },
  [PageRoute.CONTACT]: {
    [Language.EN]: 'Contact Us — Alamine | Get a Free IT & Solar Consultation',
    [Language.FR]: 'Contactez-nous — Alamine | Consultation IT & Solaire Gratuite',
  },
  [PageRoute.PRICING]: {
    [Language.EN]: 'Pricing — Alamine | Transparent IT & Energy Pricing',
    [Language.FR]: 'Tarifs — Alamine | Tarifs IT & Énergie Transparents',
  },
  [PageRoute.CAREERS]: {
    [Language.EN]: 'Careers — Alamine | Join Our Global Team',
    [Language.FR]: 'Carrières — Alamine | Rejoignez Notre Équipe Mondiale',
  },
};

// --- Page Components ---

const HomePage: React.FC<{ lang: Language; navigate: (page: PageRoute) => void }> = ({ lang, navigate }) => {
  return (
    <div className="animate-fadeIn">
      <HeroCarousel lang={lang} onNavigate={navigate} />

      {/* Intro Brief */}
      <section className="py-12 md:py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 text-center max-w-4xl">
           <h2 className="text-2xl md:text-3xl font-bold text-alamine-900 dark:text-white mb-4 md:mb-6">
             {TEXTS[lang]['about.mission']}
           </h2>
           <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
             {TEXTS[lang]['about.mission.desc']}
           </p>
        </div>
      </section>

      {/* Services Grid Preview */}
      <section className="py-14 md:py-24 bg-alamine-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-alamine-900 dark:text-white mb-3 md:mb-4">
              {TEXTS[lang]['services.title']}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base">
              {TEXTS[lang]['services.intro']}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            {[
              { title: 'serv.workplace.title', desc: 'serv.workplace.desc', img: IMAGES.workplace },
              { title: 'serv.it.title', desc: 'serv.it.desc', img: IMAGES.it },
              { title: 'serv.cloud.title', desc: 'serv.cloud.desc', img: IMAGES.cloud },
              { title: 'serv.cyber.title', desc: 'serv.cyber.desc', img: IMAGES.cyber },
              { title: 'serv.edu.title', desc: 'serv.edu.desc', img: IMAGES.education },
              { title: 'serv.energy.title', desc: 'serv.energy.desc', img: IMAGES.energy },
            ].map((item) => (
              <button key={item.title} className="group bg-white dark:bg-slate-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-energy-500 text-left w-full border-none p-0 hover:-translate-y-1" onClick={() => navigate(PageRoute.WHAT_WE_DO)}>
                <div className="h-40 sm:h-48 overflow-hidden">
                  <img src={item.img} alt={TEXTS[lang][item.title]} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" decoding="async" />
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-alamine-900 dark:text-white mb-2">{TEXTS[lang][item.title]}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3">
                    {TEXTS[lang][item.desc]}
                  </p>
                  <span className="text-energy-600 dark:text-energy-400 text-sm font-bold uppercase tracking-wider group-hover:underline">
                     {TEXTS[lang]['common.read_more']}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials lang={lang} />

      {/* Case Studies */}
      <CaseStudies lang={lang} onNavigate={navigate} />

      {/* Download Resources */}
      <DownloadResource lang={lang} />

      {/* Pricing */}
      <Pricing lang={lang} onNavigate={navigate} />

      {/* FAQ */}
      <FAQComponent lang={lang} />
    </div>
  );
};

const AboutPage: React.FC<{ lang: Language }> = ({ lang }) => (
  <div className="animate-fadeIn pt-16 md:pt-20">
    <div className="bg-alamine-900 py-16 md:py-24 relative overflow-hidden">
      <img src={IMAGES.about_us} className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Alamine global team collaborating across California and Guinea" loading="lazy" decoding="async" />
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6 border-l-8 border-energy-500 pl-4 md:pl-6">{TEXTS[lang]['about.title']}</h1>
        <p className="text-lg md:text-xl text-alamine-100 max-w-2xl pl-4 md:pl-6">{TEXTS[lang]['about.subtitle']}</p>
      </div>
    </div>
    
    <div className="container mx-auto px-4 sm:px-6 py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
           <h2 className="text-xl md:text-2xl font-bold text-alamine-900 dark:text-white mb-4 md:mb-6 uppercase tracking-wider">{TEXTS[lang]['about.story.title']}</h2>
           <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-4 md:mb-6">
             {TEXTS[lang]['about.desc']}
           </p>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-lg border-l-4 border-alamine-500">
                 <h3 className="font-bold text-alamine-900 dark:text-white mb-2">{TEXTS[lang]['about.hq.title']}</h3>
                 <p className="text-sm text-slate-600 dark:text-slate-400">{TEXTS[lang]['about.hq.desc']}</p>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-lg border-l-4 border-energy-500">
                 <h3 className="font-bold text-alamine-900 dark:text-white mb-2">{TEXTS[lang]['about.gn.title']}</h3>
                 <p className="text-sm text-slate-600 dark:text-slate-400">{TEXTS[lang]['about.gn.desc']}</p>
              </div>
           </div>
        </div>
        <div className="relative">
           <div className="absolute -top-4 -left-4 w-24 h-24 bg-energy-500 rounded-full opacity-20"></div>
           <img src="/images/munching-with-friends.jpg" className="w-full rounded-xl shadow-2xl relative z-10 object-cover aspect-[4/3]" alt="Alamine team collaboration between US and Guinea offices" loading="lazy" decoding="async" />
        </div>
      </div>
    </div>

    {/* Our Team moved here */}
    <Team lang={lang} />
  </div>
);

const ServicesPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const services = [
    {
      id: 'workplace',
      title: TEXTS[lang]['serv.workplace.title'],
      desc: TEXTS[lang]['serv.workplace.desc'],
      img: IMAGES.workplace,
      details: [
        TEXTS[lang]['serv.workplace.d1'],
        TEXTS[lang]['serv.workplace.d2'],
        TEXTS[lang]['serv.workplace.d3'],
        TEXTS[lang]['serv.workplace.d4']
      ]
    },
    {
      id: 'it',
      title: TEXTS[lang]['serv.it.title'],
      desc: TEXTS[lang]['serv.it.desc'],
      img: IMAGES.it,
      details: [
        TEXTS[lang]['serv.it.d1'],
        TEXTS[lang]['serv.it.d2'],
        TEXTS[lang]['serv.it.d3'],
        TEXTS[lang]['serv.it.d4']
      ]
    },
    {
      id: 'cloud',
      title: TEXTS[lang]['serv.cloud.title'],
      desc: TEXTS[lang]['serv.cloud.desc'],
      img: IMAGES.cloud,
      details: [
        TEXTS[lang]['serv.cloud.d1'],
        TEXTS[lang]['serv.cloud.d2'],
        TEXTS[lang]['serv.cloud.d3'],
        TEXTS[lang]['serv.cloud.d4']
      ]
    },
    {
      id: 'cyber',
      title: TEXTS[lang]['serv.cyber.title'],
      desc: TEXTS[lang]['serv.cyber.desc'],
      img: IMAGES.cyber,
      details: [
        TEXTS[lang]['serv.cyber.d1'],
        TEXTS[lang]['serv.cyber.d2'],
        TEXTS[lang]['serv.cyber.d3'],
        TEXTS[lang]['serv.cyber.d4']
      ]
    },
    {
      id: 'edu',
      title: TEXTS[lang]['serv.edu.title'],
      desc: TEXTS[lang]['serv.edu.desc'],
      img: IMAGES.education,
      details: [
        TEXTS[lang]['serv.edu.d1'],
        TEXTS[lang]['serv.edu.d2'],
        TEXTS[lang]['serv.edu.d3'],
        TEXTS[lang]['serv.edu.d4']
      ]
    },
    {
      id: 'energy',
      title: TEXTS[lang]['serv.energy.title'],
      desc: TEXTS[lang]['serv.energy.desc'],
      img: IMAGES.energy,
      details: [
        TEXTS[lang]['serv.energy.d1'],
        TEXTS[lang]['serv.energy.d2'],
        TEXTS[lang]['serv.energy.d3'],
        TEXTS[lang]['serv.energy.d4']
      ]
    }
  ];

  return (
    <div className="animate-fadeIn pt-16 md:pt-20">
       <div className="bg-alamine-50 dark:bg-slate-900 py-12 md:py-16 mb-8 md:mb-12">
         <div className="container mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-alamine-900 dark:text-white mb-4 md:mb-6">{TEXTS[lang]['nav.what_we_do']}</h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">{TEXTS[lang]['services.intro']}</p>
         </div>
       </div>

       <div className="container mx-auto px-4 sm:px-6 pb-16 md:pb-24">
          <div className="space-y-16 md:space-y-24">
             {services.map((service, idx) => (
               <div key={service.id} className={`flex flex-col md:flex-row gap-8 md:gap-12 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="w-full md:w-1/2">
                    <div className="relative h-56 sm:h-72 md:h-80 rounded-xl overflow-hidden shadow-xl group">
                       <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" decoding="async" />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 space-y-4 md:space-y-6 border-t-2 border-energy-500/20 md:border-t-0 pt-4 md:pt-0">
                     <div className="w-16 h-1 bg-energy-500"></div>
                     <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{service.title}</h2>
                     <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{service.desc}</p>
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                        {service.details.map((detail) => (
                          <div key={detail} className="flex items-center gap-2">
                             <span className="w-2 h-2 rounded-full bg-energy-500"></span>
                             <span className="text-slate-700 dark:text-slate-200 font-medium text-sm">{detail}</span>
                          </div>
                        ))}
                     </div>
                  </div>
               </div>
             ))}
          </div>
       </div>
    </div>
  );
};

const ContactPage: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <div className="animate-fadeIn pt-16 md:pt-20 bg-gray-50 dark:bg-slate-950 min-h-screen relative">
      <div className="bg-alamine-900 h-96 sm:h-[28rem] w-full absolute top-0 left-0 z-0">
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10 pt-6 sm:pt-10">
        <div className="text-center text-white mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">{TEXTS[lang]['contact.title']}</h1>
          <p className="text-lg md:text-xl opacity-90">{TEXTS[lang]['contact.desc']}</p>
        </div>

        <div className="max-w-5xl mx-auto bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          {/* Sidebar */}
          <div className="md:w-5/12 p-6 sm:p-8 md:p-10 bg-alamine-800 text-white">
             <h2 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 border-b border-alamine-600 pb-4">{TEXTS[lang]['contact.get_in_touch']}</h2>
             <div className="space-y-8">
                <div className="flex gap-4">
                   <div className="w-10 h-10 bg-alamine-700 rounded-lg flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                   </div>
                   <div>
                      <h3 className="font-bold text-energy-400 mb-1">{TEXTS[lang]['contact.office.us']}</h3>
                      <p className="text-slate-300 text-sm">{TEXTS[lang]['contact.office.us.addr']}</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="w-10 h-10 bg-alamine-700 rounded-lg flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                   </div>
                   <div>
                      <h3 className="font-bold text-energy-400 mb-1">{TEXTS[lang]['contact.office.gn']}</h3>
                      <p className="text-slate-300 text-sm">{TEXTS[lang]['contact.office.gn.addr']}</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="w-10 h-10 bg-alamine-700 rounded-lg flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                   </div>
                   <div>
                      <h3 className="font-bold text-energy-400 mb-1">{TEXTS[lang]['contact.email']}</h3>
                      <p className="text-slate-300 text-sm">contact@aalamine.com</p>
                   </div>
                </div>
             </div>
             <div className="mt-8 md:mt-12 p-4 bg-alamine-900/50 rounded-lg border border-alamine-700">
               <p className="text-xs opacity-80 italic leading-relaxed">
                 {TEXTS[lang]['contact.response_time']}
               </p>
             </div>
          </div>
          
          {/* Form Content */}
          <div className="md:w-7/12 p-6 sm:p-8 md:p-10">
             <ContactForm lang={lang} />
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (globalThis.window !== undefined) {
      const storedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY) as Language | null;
      if (storedLang === Language.EN || storedLang === Language.FR) {
        return storedLang;
      }
    }

    if (globalThis.window !== undefined && navigator.language) {
      const browserLang = navigator.language.split('-')[0];
      return browserLang === 'fr' ? Language.FR : Language.EN;
    }
    return Language.EN;
  });

  const [theme, setTheme] = useState<Theme>(Theme.LIGHT);
  const [currentPage, setCurrentPage] = useState<PageRoute>(PageRoute.HOME);

  useEffect(() => {
    initAnalytics();

    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY) as Theme;
    if (storedTheme) {
      setTheme(storedTheme);
    } else if (globalThis.window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme(Theme.DARK);
    }

    const hash = globalThis.window.location.hash.replace('#', '') as PageRoute;
    if (Object.values(PageRoute).includes(hash)) {
      setCurrentPage(hash);
    }
  }, []);

  useEffect(() => {
    const root = globalThis.window.document.documentElement;
    if (theme === Theme.DARK) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  }, [lang]);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    trackEvent('navigation_click', { destination: page, language: lang });
    globalThis.window.location.hash = page;
    globalThis.window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    trackEvent('language_switch', { language: nextLang });
  };

  useEffect(() => {
    const onHashChange = () => {
      const hash = globalThis.window.location.hash.replace('#', '') as PageRoute;
      if (Object.values(PageRoute).includes(hash)) {
        setCurrentPage(hash);
      } else {
        setCurrentPage(PageRoute.HOME);
      }
    };
    globalThis.window.addEventListener('hashchange', onHashChange);
    return () => globalThis.window.removeEventListener('hashchange', onHashChange);
  }, []);

  // SEO: Dynamic document title and meta description per page
  useEffect(() => {
    const titleMap = PAGE_TITLES[currentPage] || PAGE_TITLES[PageRoute.HOME];
    document.title = titleMap[lang];

    // Update canonical URL
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = `https://aalamine.com${currentPage === PageRoute.HOME ? '' : '/#' + currentPage}`;
    }

    // Update html lang attribute
    document.documentElement.lang = lang;

    const pagePath = currentPage === PageRoute.HOME ? '/' : `/#${currentPage}`;
    trackPageView(pagePath, titleMap[lang], lang);
  }, [currentPage, lang]);

  const toggleTheme = () => {
    setTheme(prev => prev === Theme.LIGHT ? Theme.DARK : Theme.LIGHT);
  };

  const renderPage = () => {
    switch (currentPage) {
      case PageRoute.WHO_WE_ARE: return <AboutPage lang={lang} />;
      case PageRoute.WHAT_WE_DO: return <ServicesPage lang={lang} />;
      case PageRoute.CONTACT: return <ContactPage lang={lang} />;
      case PageRoute.HOME:
      default: return <HomePage lang={lang} navigate={handleNavigate} />;
    }
  };

  return (
    <Layout 
      currentPage={currentPage} 
      onNavigate={handleNavigate} 
      lang={lang} 
      setLang={handleLanguageChange}
      theme={theme}
      toggleTheme={toggleTheme}
    >
      {renderPage()}
    </Layout>
  );
}

export default App;