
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

  const slides = [
    {
      image: IMAGES.hero1,
      title: lang === 'en' ? 'Reduce IT Costs by Up to 42%' : 'Réduisez les Coûts Informatiques jusqu\'à 42%',
      subtitle: lang === 'en' ? 'Enterprise-grade IT services without the enterprise costs. Global support from Silicon Valley to Conakry.' : 'Services informatiques de classe entreprise sans les coûts d\'entreprise. Support mondial de la Silicon Valley à Conakry.',
      cta: lang === 'en' ? 'Get Free IT Audit' : 'Obtenir un Audit IT Gratuit',
      link: PageRoute.CONTACT
    },
    {
      image: IMAGES.hero2,
      title: lang === 'en' ? 'Go Solar, Save $50K+/Year' : 'Passez au Solaire, Économisez 50K$/An+',
      subtitle: lang === 'en' ? 'Complete solar installations with 7-9 year ROI. We handle permits, installation, and monitoring.' : 'Installations solaires complètes avec ROI 7-9 ans. Nous gérons les permis, l\'installation et la surveillance.',
      cta: lang === 'en' ? 'Schedule Free Solar Assessment' : 'Planifier une Évaluation Solaire Gratuite',
      link: PageRoute.CONTACT
    },
    {
      image: IMAGES.hero3,
      title: lang === 'en' ? 'Modern Workplace, 30% Less Cost' : 'Lieu de Travail Moderne, 30% Moins Cher',
      subtitle: lang === 'en' ? 'Flexible workspace solutions that scale with your business. No long-term leases. No surprises.' : 'Solutions d\'espace de travail flexibles qui s\'adaptent à votre entreprise. Pas de baux à long terme. Pas de surprises.',
      cta: lang === 'en' ? 'Explore Workspace Options' : 'Explorer les Options d\'Espace de Travail',
      link: PageRoute.CONTACT
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative h-[85vh] w-full overflow-hidden bg-slate-900">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-alamine-900/90 via-alamine-900/50 to-transparent"></div>
          
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl animate-fadeIn pl-4 md:pl-0 border-l-4 border-energy-500 md:border-none p-4 md:p-0">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl text-slate-100 mb-8 font-light leading-relaxed drop-shadow-md max-w-2xl">
                  {slide.subtitle}
                </p>
                <Button onClick={() => onNavigate(slide.link)} variant="secondary" className="shadow-lg transform hover:scale-105">
                  {slide.cta}
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-energy-500 w-8' : 'bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
