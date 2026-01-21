import React, { useState } from 'react';
import { Language } from '../types';
import { FAQ } from '../data';

interface FAQProps {
  lang: Language;
}

export const FAQComponent: React.FC<FAQProps> = ({ lang }) => {
  const faqs = FAQ[lang];
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-alamine-900 dark:text-white mb-4">
            {lang === Language.EN ? 'Frequently Asked Questions' : 'Questions Fréquemment Posées'}
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            {lang === Language.EN ? 'Everything you need to know about our services' : 'Tout ce que vous devez savoir sur nos services'}
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.id} className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
              {/* Question */}
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full p-6 text-left bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-between"
              >
                <span className="text-lg font-semibold text-slate-900 dark:text-white">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-energy-500 transition-transform duration-300 ${
                    openId === faq.id ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </button>

              {/* Answer */}
              {openId === faq.id && (
                <div className="p-6 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-700 animate-fadeIn">
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 bg-alamine-50 dark:bg-slate-900 rounded-lg text-center">
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            {lang === Language.EN
              ? "Didn't find what you're looking for?"
              : "Vous n'avez pas trouvé ce que vous cherchiez?"}
          </p>
          <a
            href="mailto:contact@aalamine.com"
            className="text-energy-600 dark:text-energy-400 font-bold hover:underline"
          >
            {lang === Language.EN ? 'Contact our team' : 'Contactez notre équipe'}
          </a>
        </div>
      </div>
    </section>
  );
};
