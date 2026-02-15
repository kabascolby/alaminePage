import React from 'react';
import { Language, PageRoute } from '../types';
import { PRICING } from '../data';
import { Button } from './Button';

interface PricingProps {
  lang: Language;
  onNavigate?: (page: PageRoute) => void;
}

export const Pricing: React.FC<PricingProps> = ({ lang, onNavigate }) => {
  const pricing = PRICING[lang];

  return (
    <section className="py-14 md:py-24 bg-alamine-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-alamine-900 dark:text-white mb-3 md:mb-4">
            {lang === Language.EN ? 'Simple, Transparent Pricing' : 'Tarification Simple et Transparente'}
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300">
            {lang === Language.EN ? 'Choose the plan that works for your business' : 'Choisissez le plan qui convient à votre entreprise'}
          </p>
        </div>

        {/* Pricing Cards by Service */}
        <div className="space-y-16 md:space-y-24">
          {pricing.map((service) => (
            <div key={service.id}>
              <div className="text-center mb-8 md:mb-12">
                <h3 className="text-2xl md:text-3xl font-bold text-alamine-900 dark:text-white mb-2">
                  {service.name}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">{service.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {service.tiers.map((tier, idx) => (
                  <div
                    key={idx}
                    className={`relative rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-xl flex flex-col ${
                      tier.popular
                        ? 'ring-2 ring-energy-500 bg-gradient-to-br from-energy-50 to-energy-100/50 dark:from-energy-950/50 dark:to-slate-900'
                        : 'bg-white dark:bg-slate-800'
                    }`}
                  >
                    {/* Popular Badge */}
                    {tier.popular && (
                      <div className="absolute top-0 right-0 bg-energy-500 text-white px-4 py-1 text-xs font-bold uppercase">
                        {lang === Language.EN ? 'Popular' : 'Populaire'}
                      </div>
                    )}

                    <div className="p-6 md:p-8 flex flex-col flex-1">
                      {/* Tier Name */}
                      <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                        {tier.name}
                      </h4>

                      {/* Price */}
                      <div className="mb-6">
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-bold text-alamine-900 dark:text-white">
                            {tier.price}
                          </span>
                          <span className="text-slate-600 dark:text-slate-400">/ {tier.period}</span>
                        </div>
                      </div>

                      {/* Features */}
                      <ul className="space-y-3 mb-8 flex-1">
                        {tier.features.map((feature, featureIdx) => (
                          <li key={featureIdx} className="flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-energy-500 flex-shrink-0"></span>
                            <span className="text-slate-700 dark:text-slate-300 text-sm">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* CTA */}
                      <Button
                        variant={tier.popular ? 'secondary' : 'outline'}
                        className="w-full"
                        onClick={() => onNavigate?.(PageRoute.CONTACT)}
                      >
                        {lang === Language.EN ? 'Get Started' : 'Commencer'}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* ROI Info */}
              <div className="mt-8 p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <p className="text-center text-slate-700 dark:text-slate-300">
                  <span className="font-bold text-alamine-900 dark:text-white">
                    {lang === Language.EN ? 'Average ROI: ' : 'ROI Moyen: '}
                  </span>
                  {service.roi}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            {lang === Language.EN
              ? 'Need a custom solution? Contact our team for a free consultation.'
              : 'Besoin d\'une solution personnalisée? Contactez notre équipe pour une consultation gratuite.'}
          </p>
          <Button variant="primary">
            {lang === Language.EN ? 'Schedule Free Consultation' : 'Planifier une Consultation Gratuite'}
          </Button>
        </div>
      </div>
    </section>
  );
};
