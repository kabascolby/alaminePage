import React from 'react';
import { Language } from '../types';
import { TEAM } from '../data';

interface TeamProps {
  lang: Language;
}

export const Team: React.FC<TeamProps> = ({ lang }) => {
  const team = TEAM[lang];

  return (
    <section className="py-12 md:py-24 bg-alamine-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-alamine-900 dark:text-white mb-3 md:mb-4">
            {lang === Language.EN ? 'Our Team' : 'Notre Équipe'}
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            {lang === Language.EN
              ? 'Experienced leaders driving innovation across markets'
              : 'Leaders expérimentés stimulant l\'innovation à travers les marchés'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {team.map((member) => (
            <div key={member.id} className="text-center group">
              {/* Image */}
              <div className="relative mb-4 md:mb-6 overflow-hidden rounded-xl shadow-lg">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-60 sm:h-64 md:h-72 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                {/* Desktop: show on hover. Mobile: always visible for touch access */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 pointer-events-auto transition-opacity duration-300 flex items-end justify-center p-4 md:p-6">
                  <a href="mailto:contact@aalamine.com" className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white hover:text-energy-400 active:text-energy-300 transition-colors min-h-[44px] px-4">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    {lang === Language.EN ? 'Get in Touch' : 'Nous Contacter'}
                  </a>
                </div>
              </div>

              {/* Name & Role */}
              <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-1 md:mb-2">
                {member.name}
              </h3>
              <p className="text-energy-600 dark:text-energy-400 font-semibold mb-3 md:mb-4 text-sm md:text-base">
                {member.role}
              </p>

              {/* Bio */}
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        {/* Hiring */}
        <div className="mt-10 md:mt-16 p-6 md:p-8 bg-white dark:bg-slate-800 rounded-xl text-center border border-slate-200 dark:border-slate-700">
          <h3 className="text-xl md:text-2xl font-bold text-alamine-900 dark:text-white mb-2">
            {lang === Language.EN ? 'Join Our Team' : 'Rejoignez Notre Équipe'}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm md:text-base">
            {lang === Language.EN
              ? 'We\'re hiring passionate people who care about bridging markets.'
              : 'Nous embauchons des personnes passionnées qui se soucient de bridger les marchés.'}
          </p>
          <a
            href="mailto:careers@aalamine.com"
            className="inline-block px-6 py-3 min-h-[44px] bg-energy-500 text-white font-semibold rounded-lg hover:bg-energy-600 transition-colors leading-tight flex items-center justify-center"
          >
            {lang === Language.EN ? 'View Open Positions' : 'Voir les Positions Ouvertes'}
          </a>
        </div>
      </div>
    </section>
  );
};
