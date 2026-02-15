
import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { PageRoute, Language } from '../types';
import { TEXTS, IMAGES } from '../constants';

interface HeroCarouselProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ lang, onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Process slides to resolve random images only on mount (or when slides change)
  const [activeSlides, setActiveSlides] = useState<typeof slides>([]);

  useEffect(() => {
    // Defines the content for each slide, resolving any arrays to a single random image
    const resolvedSlides = [
      {
        image: Array.isArray(IMAGES.hero1) 
          ? IMAGES.hero1[Math.floor(Math.random() * IMAGES.hero1.length)] 
          : IMAGES.hero1,
        title: lang === 'en' ? 'African‑Led IT & Cloud from Guinea' : 'IT & Cloud pilotés par l\'Afrique depuis la Guinée',
        subtitle: lang === 'en' ? 'Enterprise-grade services from Conakry to Silicon Valley.' : 'Services de niveau entreprise de Conakry à la Silicon Valley.',
        cta: lang === 'en' ? 'Talk to Our Guinea Team' : 'Parlez à notre équipe en Guinée',
        link: PageRoute.CONTACT
      },
      {
        // image: IMAGES.hero2,
        // Select random image from array if provided
        image: Array.isArray(IMAGES.hero2) 
          ? IMAGES.hero2[Math.floor(Math.random() * IMAGES.hero2.length)] 
          : IMAGES.hero2,
        title: lang === 'en' ? 'Solar for West Africa, Real ROI' : 'Solaire pour l\'Afrique de l\'Ouest, ROI réel',
        subtitle: lang === 'en' ? 'Permits, installation, monitoring—tailored for Guinea businesses.' : 'Permis, installation, suivi—adaptés aux entreprises guinéennes.',
        cta: lang === 'en' ? 'Free Solar Assessment' : 'Évaluation solaire gratuite',
        link: PageRoute.CONTACT
      },
      {
        // Select random image from array if provided
        image: Array.isArray(IMAGES.hero3) 
          ? IMAGES.hero3[Math.floor(Math.random() * IMAGES.hero3.length)] 
          : IMAGES.hero3,
        title: lang === 'en' ? 'Modern Workspaces in Conakry' : 'Espaces de travail modernes à Conakry',
        subtitle: lang === 'en' ? 'Flexible offices and collaboration spaces that grow with you.' : 'Bureaux flexibles et espaces collaboratifs qui évoluent avec vous.',
        cta: lang === 'en' ? 'Explore Workspace Options' : 'Explorer les Options d\'Espace de Travail',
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
          />
          <div className="absolute inset-0 bg-gradient-to-r from-alamine-900/50 via-alamine-900/20 to-transparent pointer-events-none"></div>
          
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4 sm:px-6">
              <div className="max-w-3xl animate-fadeIn pl-4 md:pl-0 border-l-4 border-energy-500 md:border-none p-4 md:p-0">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-100 mb-6 sm:mb-8 font-light leading-relaxed drop-shadow-md max-w-2xl">
                  {slide.subtitle}
                </p>
                <Button onClick={() => onNavigate(slide.link)} variant="secondary" className="shadow-lg transform hover:scale-105 text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4">
                  {slide.cta}
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Indicators */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {activeSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-3 rounded-full transition-all duration-300 min-w-[12px] ${
              index === currentSlide ? 'bg-energy-500 w-8' : 'bg-white/50 hover:bg-white w-3'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
