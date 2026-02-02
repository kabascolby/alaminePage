import React from 'react';
import { Language } from '../types';
import { TEAM } from '../data';

interface TeamProps {
  lang: Language;
}

export const Team: React.FC<TeamProps> = ({ lang }) => {
  const team = TEAM[lang];

  return (
    <section className="py-24 bg-alamine-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-alamine-900 dark:text-white mb-4">
            {lang === Language.EN ? 'Our Team' : 'Notre Équipe'}
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            {lang === Language.EN
              ? 'Experienced leaders driving innovation across markets'
              : 'Leaders expérimentés stimulant l\'innovation à travers les marchés'}
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {team.map((member) => (
            <div key={member.id} className="text-center group">
              {/* Image */}
              <div className="relative mb-6 overflow-hidden rounded-lg shadow-lg">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 backdrop-blur-sm">
                  <div className="text-white">
                    <p className="text-sm font-semibold mb-2">{lang === Language.EN ? 'Connect:' : 'Connecter:'}</p>
                    <div className="flex justify-center gap-3">
                      <a href="#" className="hover:text-energy-400">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.39v-1.2h-2.5v8.5h2.5v-4.34c0-.84.63-1.63 1.79-1.63 1.11 0 1.97.98 1.97 2.18v3.79h2.5zM6.88 8.56a1.68 1.68 0 1 1 0-3.36 1.68 1.68 0 0 1 0 3.36m1.39 9.94h-2.5v-8.5h2.5v8.5z" />
                        </svg>
                      </a>
                      <a href="#" className="hover:text-energy-400">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2s9 5 20 5a9.5 9.5 0 0 0-9-5.5c4.75 2.25 9-2 9-2z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Name & Role */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {member.name}
              </h3>
              <p className="text-energy-600 dark:text-energy-400 font-semibold mb-4">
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
        <div className="mt-16 p-8 bg-white dark:bg-slate-800 rounded-lg text-center border border-slate-200 dark:border-slate-700">
          <h3 className="text-2xl font-bold text-alamine-900 dark:text-white mb-2">
            {lang === Language.EN ? 'Join Our Team' : 'Rejoignez Notre Équipe'}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            {lang === Language.EN
              ? 'We\'re hiring passionate people who care about bridging markets.'
              : 'Nous embauchons des personnes passionnées qui se soucient de bridger les marchés.'}
          </p>
          <a
            href="mailto:careers@aalamine.com"
            className="inline-block px-6 py-3 bg-energy-500 text-white font-semibold rounded-sm hover:bg-energy-600 transition-colors"
          >
            {lang === Language.EN ? 'View Open Positions' : 'Voir les Positions Ouvertes'}
          </a>
        </div>
      </div>
    </section>
  );
};
