import React, { useState } from 'react';
import { Language } from '../types';
import { Button } from './Button';

interface DownloadResourceProps {
  lang: Language;
}

export const DownloadResource: React.FC<DownloadResourceProps> = ({ lang }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const resources = [
    {
      id: 'itcost',
      title: lang === Language.EN ? 'IT Cost Reduction Checklist' : 'Liste de Contrôle de Réduction des Coûts IT',
      description: lang === Language.EN ? 'Discover 12 proven ways to cut IT infrastructure costs by 30-40%' : 'Découvrez 12 façons éprouvées de réduire les coûts d\'infrastructure informatique de 30 à 40%',
      icon: '📋'
    },
    {
      id: 'solarroi',
      title: lang === Language.EN ? 'Solar ROI Calculator' : 'Calculatrice Solar ROI',
      description: lang === Language.EN ? 'Calculate your exact solar payback period and annual savings' : 'Calculez votre période de remboursement solaire exacte et vos économies annuelles',
      icon: '☀️'
    },
    {
      id: 'securityguide',
      title: lang === Language.EN ? 'Cybersecurity Risk Assessment' : 'Évaluation des Risques de Cybersécurité',
      description: lang === Language.EN ? 'Identify vulnerabilities in your current security posture' : 'Identifiez les vulnérabilités dans votre posture de sécurité actuelle',
      icon: '🔒'
    }
  ];

  const handleSubmit = async (e: React.FormEvent, resourceId: string) => {
    e.preventDefault();
    setError('');

    if (!email || !email.includes('@')) {
      setError(lang === Language.EN ? 'Please enter a valid email' : 'Veuillez entrer un email valide');
      return;
    }

    try {
      // Simulate email capture (in production, send to email service)
      console.log(`Downloading ${resourceId} to ${email}`);
      setSubmitted(true);
      setEmail('');
      
      // Reset after 3 seconds
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      setError(lang === Language.EN ? 'Download failed. Please try again.' : 'Le téléchargement a échoué. Veuillez réessayer.');
    }
  };

  return (
    <section className="py-14 md:py-24 bg-gradient-to-r from-alamine-900 to-alamine-800 text-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">
            {lang === Language.EN ? 'Free Resources to Maximize ROI' : 'Ressources Gratuites pour Maximiser le ROI'}
          </h2>
          <p className="text-lg md:text-xl text-alamine-100 max-w-2xl mx-auto">
            {lang === Language.EN 
              ? 'Get instant access to our expert guides and calculators'
              : 'Obtenez un accès instantané à nos guides et calculatrices d\'experts'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
          {resources.map((resource) => (
            <div key={resource.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-white/20 hover:border-energy-400 transition-all duration-300 hover:bg-white/[0.15]">
              <div className="text-4xl mb-4">{resource.icon}</div>
              <h3 className="text-xl font-bold mb-2">{resource.title}</h3>
              <p className="text-alamine-100 text-sm mb-6">{resource.description}</p>

              {submitted ? (
                <div className="p-4 bg-energy-500 rounded text-center font-semibold">
                  {lang === Language.EN ? 'Check your email!' : 'Vérifiez votre email!'}
                </div>
              ) : (
                <form onSubmit={(e) => handleSubmit(e, resource.id)} className="space-y-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={lang === Language.EN ? 'your@email.com' : 'votre@email.com'}
                    className="w-full px-3 py-2 rounded bg-white/20 border border-white/30 text-white placeholder:text-white/60 focus:border-energy-400 outline-none transition-colors"
                  />
                  <Button type="submit" variant="secondary" className="w-full">
                    {lang === Language.EN ? 'Download Free' : 'Télécharger Gratuitement'}
                  </Button>
                </form>
              )}
            </div>
          ))}
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-500/20 border border-red-400 rounded text-center text-sm">
            {error}
          </div>
        )}
      </div>
    </section>
  );
};
