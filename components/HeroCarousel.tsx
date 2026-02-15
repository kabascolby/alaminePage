
import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { PageRoute, Language } from '../types';
import { IMAGES } from '../constants';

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

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ lang, onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Process slides to resolve random images only on mount (or when slides change)
  const [activeSlides, setActiveSlides] = useState<Slide[]>([]);

  useEffect(() => {
    // Defines the content for each slide, resolving any arrays to a single random image
    const resolvedSlides = [
      {
        image: Array.isArray(IMAGES.hero1) 
          ? IMAGES.hero1[Math.floor(Math.random() * IMAGES.hero1.length)] 
          : IMAGES.hero1,
        title: lang === 'en' ? 'Enterprise IT & Cloud, Two Continents' : 'IT & Cloud Entreprise, Deux Continents',
        subtitle: lang === 'en' ? '99.9% uptime guaranteed — from Conakry to California, your infrastructure never sleeps.' : '99,9 % de disponibilité garantie — de Conakry à la Californie, votre infrastructure ne dort jamais.',
        cta: lang === 'en' ? 'Get Your Free IT Assessment' : 'Obtenez votre audit IT gratuit',
        link: PageRoute.CONTACT
      },
      {
        // image: IMAGES.hero2,
        // Select random image from array if provided
        image: Array.isArray(IMAGES.hero2) 
          ? IMAGES.hero2[Math.floor(Math.random() * IMAGES.hero2.length)] 
          : IMAGES.hero2,
        title: lang === 'en' ? 'Solar That Cuts Bills 40%' : 'Le Solaire Qui Réduit Vos Coûts de 40 %',
        subtitle: lang === 'en' ? 'Turnkey solar and battery storage — permits, installation, and monitoring handled for you.' : 'Solaire et stockage clé en main — permis, installation et suivi pris en charge pour vous.',
        cta: lang === 'en' ? 'Get a Free Solar Assessment' : 'Évaluation solaire gratuite',
        link: PageRoute.CONTACT
      },
      {
        // Select random image from array if provided
        image: Array.isArray(IMAGES.hero3) 
          ? IMAGES.hero3[Math.floor(Math.random() * IMAGES.hero3.length)] 
          : IMAGES.hero3,
        title: lang === 'en' ? 'Move-In-Ready Offices, Conakry' : 'Bureaux Prêts à l\'Emploi, Conakry',
        subtitle: lang === 'en' ? 'Flexible leases, enterprise connectivity, zero setup hassle — workspaces that grow with you.' : 'Baux flexibles, connectivité entreprise, zéro tracas — des espaces qui grandissent avec vous.',
        cta: lang === 'en' ? 'Explore Workspace Options' : 'Découvrir les espaces disponibles',
        link: PageRoute.CONTACT
      }
    ];
    setActiveSlides(resolvedSlides);

    // Preload all images (including those in arrays) for cache performance
    const preloadImages = () => {
      const allImages = [
        IMAGES.hero1, 
        IMAGES.hero2, 
        ...(Array.isArray(IMAGES.hero3) ? IMAGES.hero3 : [IMAGES.hero3])
      ];
      
      allImages.forEach((src) => {
        if (typeof src === 'string') {
          const img = new Image();
          img.src = src;
        }
      });
    };
    
    preloadImages();
  }, [lang]);

  useEffect(() => {
    if (activeSlides.length === 0) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeSlides.length]);

  return (
    <div className="relative h-[75vh] sm:h-[80vh] md:h-[85vh] w-full overflow-hidden bg-slate-900">
      {activeSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            fetchPriority={index === 0 ? 'high' : 'auto'}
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
            key={index}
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
