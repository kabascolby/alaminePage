
import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { PageRoute, Language } from '../types';
import { IMAGES, TEXTS } from '../constants';

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  cta: string;
  link: PageRoute;
}

interface HeroCarouselProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

interface RemoteCarouselEntry {
  id: string;
  slideKey: string;
  imageUrl: string;
  order: number;
  variant: number;
  title: { en?: string; fr?: string };
  subtitle: { en?: string; fr?: string };
  cta: { en?: string; fr?: string };
  link: string;
}

const resolveCarouselApiUrl = (rawUrl?: string) => {
  if (!rawUrl?.trim()) {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!/^https?:\/\//i.test(trimmed)) {
    const normalizedPath = trimmed.replace(/\/+$/, '');
    if (normalizedPath.endsWith('/carousel-content')) {
      return normalizedPath;
    }
    if (normalizedPath.endsWith('/create-lead') || normalizedPath.endsWith('/api/contact')) {
      return normalizedPath.replace(/\/(create-lead|api\/contact)$/i, '/carousel-content');
    }
    return `${normalizedPath}/carousel-content`;
  }

  const normalizedUrl = trimmed.replace(/\/+$/, '');
  if (normalizedUrl.endsWith('/carousel-content')) {
    return normalizedUrl;
  }

  if (normalizedUrl.endsWith('/create-lead') || normalizedUrl.endsWith('/api/contact')) {
    return normalizedUrl.replace(/\/(create-lead|api\/contact)$/i, '/carousel-content');
  }

  return `${normalizedUrl}/carousel-content`;
};

const CAROUSEL_API_URL = resolveCarouselApiUrl(import.meta.env.VITE_CONTACT_API_URL);

const toPageRoute = (value: string): PageRoute => {
  if (value === PageRoute.HOME || value === PageRoute.WHO_WE_ARE || value === PageRoute.WHAT_WE_DO || value === PageRoute.CONTACT) {
    return value;
  }
  return PageRoute.CONTACT;
};

const getFallbackSlides = (lang: Language): Slide[] => {
  return [
    {
      image: Array.isArray(IMAGES.hero1)
        ? IMAGES.hero1[Math.floor(Math.random() * IMAGES.hero1.length)]
        : IMAGES.hero1,
      title: TEXTS[lang]['hero.slide1.title'],
      subtitle: TEXTS[lang]['hero.slide1.subtitle'],
      cta: TEXTS[lang]['contact.form.submit'],
      link: PageRoute.CONTACT,
    },
    {
      image: Array.isArray(IMAGES.hero2)
        ? IMAGES.hero2[Math.floor(Math.random() * IMAGES.hero2.length)]
        : IMAGES.hero2,
      title: TEXTS[lang]['hero.slide2.title'],
      subtitle: TEXTS[lang]['hero.slide2.subtitle'],
      cta: TEXTS[lang]['contact.form.submit'],
      link: PageRoute.CONTACT,
    },
    {
      image: Array.isArray(IMAGES.hero3)
        ? IMAGES.hero3[Math.floor(Math.random() * IMAGES.hero3.length)]
        : IMAGES.hero3,
      title: TEXTS[lang]['hero.slide3.title'],
      subtitle: TEXTS[lang]['hero.slide3.subtitle'],
      cta: TEXTS[lang]['contact.form.submit'],
      link: PageRoute.CONTACT,
    },
  ];
};

const getSlidesFromRemote = (entries: RemoteCarouselEntry[], lang: Language): Slide[] => {
  const grouped = new Map<string, RemoteCarouselEntry[]>();

  for (const entry of entries) {
    const key = entry.slideKey || `group-${entry.order}`;
    const bucket = grouped.get(key) || [];
    bucket.push(entry);
    grouped.set(key, bucket);
  }

  const randomized = [...grouped.values()]
    .map((group) => {
      const sortedGroup = [...group].sort((a, b) => (a.variant || 0) - (b.variant || 0));
      return sortedGroup[Math.floor(Math.random() * sortedGroup.length)];
    })
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  return randomized
    .filter((item) => item?.imageUrl)
    .map((item) => {
      const title = lang === Language.FR ? item.title?.fr : item.title?.en;
      const subtitle = lang === Language.FR ? item.subtitle?.fr : item.subtitle?.en;
      const cta = lang === Language.FR ? item.cta?.fr : item.cta?.en;

      return {
        image: item.imageUrl,
        title: title || TEXTS[lang]['hero.slide1.title'],
        subtitle: subtitle || TEXTS[lang]['hero.slide1.subtitle'],
        cta: cta || TEXTS[lang]['contact.form.submit'],
        link: toPageRoute(String(item.link || 'contact')),
      };
    });
};

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ lang, onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [remoteEntries, setRemoteEntries] = useState<RemoteCarouselEntry[]>([]);
  const [activeSlides, setActiveSlides] = useState<Slide[]>(getFallbackSlides(lang));

  useEffect(() => {
    if (!CAROUSEL_API_URL || import.meta.env.MODE === 'test') {
      return;
    }

    const controller = new AbortController();

    const loadCarousel = async () => {
      try {
        const response = await fetch(CAROUSEL_API_URL, {
          method: 'GET',
          headers: { Accept: 'application/json' },
          signal: controller.signal,
        });

        if (!response.ok) {
          return;
        }

        const payload = await response.json() as { slides?: RemoteCarouselEntry[] };
        if (Array.isArray(payload.slides)) {
          setRemoteEntries(payload.slides);
        }
      } catch {
        // Keep local fallback when remote content is unavailable.
      }
    };

    void loadCarousel();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const slidesFromRemote = remoteEntries.length > 0 ? getSlidesFromRemote(remoteEntries, lang) : [];
    setActiveSlides(slidesFromRemote.length > 0 ? slidesFromRemote : getFallbackSlides(lang));
  }, [lang, remoteEntries]);

  useEffect(() => {
    activeSlides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, [activeSlides]);

  useEffect(() => {
    if (activeSlides.length === 0) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeSlides.length]);

  return (
    <div className="relative h-[68vh] sm:h-[75vh] md:h-[84vh] w-full overflow-hidden bg-slate-900">
      {activeSlides.map((slide, index) => (
        <div
          key={`${slide.title}-${slide.image}-${slide.link}`}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25 pointer-events-none"></div>
          
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4 sm:px-6">
              <div className="max-w-3xl animate-fadeIn pl-4 md:pl-0 border-l-4 border-energy-500 md:border-l-0 p-5 md:p-0 bg-black/10 md:bg-transparent rounded-2xl backdrop-blur-[2px] md:backdrop-blur-none">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-100 mb-6 sm:mb-8 font-light leading-relaxed drop-shadow-md max-w-2xl">
                  {slide.subtitle}
                </p>
                <Button onClick={() => onNavigate(slide.link)} variant="secondary" className="shadow-xl shadow-energy-500/25 transform hover:scale-105 text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4 ring-1 ring-white/20">
                  {slide.cta}
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Indicators */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 bg-black/20 backdrop-blur-sm rounded-full px-4 py-2">
        {activeSlides.map((_, index) => (
          <button
            key={`hero-indicator-${activeSlides[index]?.title ?? index}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className="relative flex items-center justify-center w-11 h-11"
          >
            <span className={`block rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-energy-500 w-8 h-3' : 'bg-white/50 hover:bg-white w-3 h-3'
            }`} />
          </button>
        ))}
      </div>
    </div>
  );
};
