import React from 'react';
import { Language } from '../types';
import { TESTIMONIALS } from '../data';

interface TestimonialsProps {
  lang: Language;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ lang }) => {
  const testimonials = TESTIMONIALS[lang];

  return (
    <section className="py-14 md:py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-alamine-900 dark:text-white mb-3 md:mb-4">
            {lang === Language.EN ? 'What Our Clients Say' : 'Ce Que Disent Nos Clients'}
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300">
            {lang === Language.EN ? 'Real results from real businesses' : 'Résultats réels d\'entreprises réelles'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-energy-500 text-lg">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-700 dark:text-slate-300 italic mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{testimonial.name}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
