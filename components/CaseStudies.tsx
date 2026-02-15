import React from 'react';
import { Language, PageRoute } from '../types';
import { CASE_STUDIES } from '../data';
import { Button } from './Button';

interface CaseStudiesProps {
  lang: Language;
  onNavigate?: (page: PageRoute) => void;
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({ lang, onNavigate }) => {
  const cases = CASE_STUDIES[lang];

  return (
    <section className="py-14 md:py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-alamine-900 dark:text-white mb-3 md:mb-4">
            {lang === Language.EN ? 'Success Stories' : 'Histoires de Réussite'}
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300">
            {lang === Language.EN ? 'Real-world solutions delivering measurable results' : 'Solutions réelles livrant des résultats mesurables'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cases.map((caseStudy) => (
            <div key={caseStudy.id} className="bg-slate-50 dark:bg-slate-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
              {/* Image */}
              <div className="h-48 sm:h-56 overflow-hidden">
                <img src={caseStudy.image} alt={caseStudy.title} className="w-full h-full object-cover" />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4 flex flex-col flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold uppercase text-energy-600 dark:text-energy-400">
                    {caseStudy.industry}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 bg-white dark:bg-slate-800 px-3 py-1 rounded-full">
                    ROI: {caseStudy.roi}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-alamine-900 dark:text-white">
                  {caseStudy.title}
                </h3>

                <div className="space-y-2 text-sm">
                  <p className="text-slate-600 dark:text-slate-400">
                    <span className="font-semibold">{lang === Language.EN ? 'Challenge:' : 'Défi:'}</span> {caseStudy.challenge}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    <span className="font-semibold">{lang === Language.EN ? 'Solution:' : 'Solution:'}</span> {caseStudy.solution}
                  </p>
                </div>

                <div className="p-4 bg-energy-50 dark:bg-energy-950/30 rounded border-l-4 border-energy-500">
                  <p className="text-sm font-semibold text-energy-700 dark:text-energy-300">
                    {lang === Language.EN ? 'Results:' : 'Résultats:'} {caseStudy.results}
                  </p>
                </div>

                <Button variant="outline" className="w-full text-sm mt-auto" onClick={() => onNavigate?.(PageRoute.CONTACT)}>
                  {lang === Language.EN ? 'Read Full Case Study' : 'Lire l\'étude complète'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
