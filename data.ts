import { Language } from './types';

// Testimonials
export const TESTIMONIALS = {
  [Language.EN]: [
    {
      name: 'Mamadi Kourouma',
      title: 'CEO, Kour Construction SARLU',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      quote: 'Alamine reduced our IT infrastructure costs by 42% in just 6 months. Their expertise bridging US standards with local execution is unmatched.',
      rating: 5
    },
    {
      name: 'Marie Diallo',
      title: 'Facilities Director, Conakry Manufacturing',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      quote: 'Our solar installation was completed 3 weeks ahead of schedule. The team understood both the technical and cultural aspects perfectly.',
      rating: 5
    },
    {
      name: 'David Chen',
      title: 'Operations Manager, Bay Area Logistics',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      quote: 'Best workplace solutions provider we\'ve worked with. Their flexibility and responsiveness are exceptional.',
      rating: 5
    }
  ],
  [Language.FR]: [
    {
      name: 'James Richardson',
      title: 'PDG, TechVenture Inc.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      quote: 'Alamine a réduit nos coûts d\'infrastructure informatique de 42% en seulement 6 mois. Leur expertise en bridging les normes US avec l\'exécution locale est inégalée.',
      rating: 5
    },
    {
      name: 'Marie Diallo',
      title: 'Directrice des Installations, Conakry Manufacturing',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      quote: 'Notre installation solaire a été complétée 3 semaines avant la date prévue. L\'équipe a compris à la fois les aspects techniques et culturels parfaitement.',
      rating: 5
    },
    {
      name: 'David Chen',
      title: 'Directeur des Opérations, Bay Area Logistics',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      quote: 'Meilleur fournisseur de solutions de lieu de travail avec lequel nous avons travaillé. Leur flexibilité et réactivité sont exceptionnelles.',
      rating: 5
    }
  ]
};

// Case Studies
export const CASE_STUDIES = {
  [Language.EN]: [
    {
      id: 'case1',
      title: 'Reduced IT Costs by 42% for TechVenture Inc.',
      industry: 'Technology',
      challenge: 'Legacy IT infrastructure causing downtime and high operational costs',
      solution: 'Hybrid cloud migration + managed IT services',
      results: '42% cost reduction, 99.9% uptime, 3-day deployment',
      roi: '7 months',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 'case2',
      title: 'Solar Installation for Conakry Manufacturing',
      industry: 'Manufacturing',
      challenge: 'High energy costs and unreliable grid infrastructure',
      solution: 'Off-grid solar + battery storage system',
      results: '$120K annual savings, 95% energy independence',
      roi: '6.8 years',
      image: 'https://images.unsplash.com/photo-1509391366360-2e938286d961?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 'case3',
      title: 'Workplace Modernization for Bay Area Startup',
      industry: 'Startups',
      challenge: 'Scaling team from 50 to 200 people without office space',
      solution: 'Flexible workplace design + equipment rental program',
      results: '30% faster hiring, 45% improved employee satisfaction',
      roi: 'Immediate (cost avoidance)',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=500'
    }
  ],
  [Language.FR]: [
    {
      id: 'case1',
      title: 'Réduction des Coûts Informatiques de 42% pour TechVenture Inc.',
      industry: 'Technologie',
      challenge: 'Infrastructure informatique héritée causant des temps d\'arrêt et des coûts opérationnels élevés',
      solution: 'Migration cloud hybride + services informatiques gérés',
      results: 'Réduction de 42%, disponibilité de 99.9%, déploiement en 3 jours',
      roi: '7 mois',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 'case2',
      title: 'Installation Solaire pour Conakry Manufacturing',
      industry: 'Fabrication',
      challenge: 'Coûts énergétiques élevés et infrastructure réseau peu fiable',
      solution: 'Système solaire hors réseau + stockage par batterie',
      results: '120K$ d\'économies annuelles, indépendance énergétique de 95%',
      roi: '6.8 ans',
      image: 'https://images.unsplash.com/photo-1509391366360-2e938286d961?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 'case3',
      title: 'Modernisation du Lieu de Travail pour Startup Bay Area',
      industry: 'Startups',
      challenge: 'Scaling équipe de 50 à 200 personnes sans espace bureaux',
      solution: 'Conception flexible du lieu de travail + programme de location d\'équipement',
      results: 'Embauche 30% plus rapide, satisfaction des employés améliorée de 45%',
      roi: 'Immédiat (économie de coûts)',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=500'
    }
  ]
};

// Pricing
export const PRICING = {
  [Language.EN]: [
    {
      id: 'it',
      name: 'Global IT Services',
      description: 'Workstation configuration, mobility management & support',
      tiers: [
        {
          name: 'Starter',
          price: '$2,500',
          period: 'per month',
          features: [
            '10-50 workstations',
            'Standard hardware support',
            'Email & helpdesk',
            'Business hours support'
          ]
        },
        {
          name: 'Professional',
          price: '$6,500',
          period: 'per month',
          features: [
            '50-200 workstations',
            'Premium hardware support',
            'Enterprise mobility management',
            '24/7 global support',
            'Custom integrations'
          ],
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: 'quote',
          features: [
            '200+ workstations',
            'Dedicated account manager',
            'SLA guarantees',
            'AI-driven optimization',
            'Strategic consulting'
          ]
        }
      ],
      roi: 'Typical savings: 35-40% vs in-house IT'
    },
    {
      id: 'energy',
      name: 'Renewable Energy',
      description: 'Solar installation, battery storage & energy audits',
      tiers: [
        {
          name: 'Residential',
          price: '$15,000',
          period: 'starting price',
          features: [
            '5-10 kW solar system',
            'Installation & permitting',
            '10-year warranty',
            '3-month timeline',
            'ROI: 7-9 years'
          ]
        },
        {
          name: 'Commercial',
          price: '$50,000+',
          period: 'starting price',
          features: [
            '20-100 kW systems',
            'Battery storage options',
            'Grid integration',
            'Tax incentive processing',
            'ROI: 5-7 years'
          ],
          popular: true
        },
        {
          name: 'Industrial',
          price: 'Custom',
          period: 'quote',
          features: [
            '100+ kW systems',
            'Off-grid capable',
            'Microgrids design',
            'Ongoing optimization',
            'ROI: 4-6 years'
          ]
        }
      ],
      roi: 'Average annual savings: $1,200-$5,000+ per system'
    },
    {
      id: 'workplace',
      name: 'Workplace Solutions',
      description: 'Office design, equipment rental & collaboration spaces',
      tiers: [
        {
          name: 'Monthly Lease',
          price: '$3,000',
          period: 'per desk/month',
          features: [
            'Fully equipped office space',
            'Internet & utilities included',
            'Meeting rooms (5 hrs/mo)',
            'Flexible 1-month terms'
          ]
        },
        {
          name: 'Full Suite',
          price: '$8,000',
          period: 'per month',
          features: [
            '500-1000 sq ft office',
            'Custom design & layout',
            'Equipment package included',
            'Dedicated support team',
            '12-month contract'
          ],
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: 'quote',
          features: [
            'Unlimited floor space',
            'Build-to-suit options',
            'Flexible terms',
            'Global coordination',
            'Dedicated facilities manager'
          ]
        }
      ],
      roi: 'Save 30-50% vs traditional real estate'
    }
  ],
  [Language.FR]: [
    {
      id: 'it',
      name: 'Services IT Mondiaux',
      description: 'Configuration de postes de travail, gestion de la mobilité et support',
      tiers: [
        {
          name: 'Démarrage',
          price: '2 500$',
          period: 'par mois',
          features: [
            '10-50 postes de travail',
            'Support matériel standard',
            'E-mail et helpdesk',
            'Support pendant les heures ouvrables'
          ]
        },
        {
          name: 'Professionnel',
          price: '6 500$',
          period: 'par mois',
          features: [
            '50-200 postes de travail',
            'Support matériel premium',
            'Gestion de la mobilité d\'entreprise',
            'Support mondial 24/7',
            'Intégrations personnalisées'
          ],
          popular: true
        },
        {
          name: 'Entreprise',
          price: 'Personnalisé',
          period: 'devis',
          features: [
            '200+ postes de travail',
            'Gestionnaire de compte dédié',
            'Garanties SLA',
            'Optimisation pilotée par IA',
            'Conseil stratégique'
          ]
        }
      ],
      roi: 'Économies typiques: 35-40% vs IT interne'
    },
    {
      id: 'energy',
      name: 'Énergie Renouvelable',
      description: 'Installation solaire, stockage par batterie et audits énergétiques',
      tiers: [
        {
          name: 'Résidentiel',
          price: '15 000$',
          period: 'prix de départ',
          features: [
            'Système solaire 5-10 kW',
            'Installation et permis',
            'Garantie 10 ans',
            'Calendrier 3 mois',
            'ROI: 7-9 ans'
          ]
        },
        {
          name: 'Commercial',
          price: '50 000$+',
          period: 'prix de départ',
          features: [
            'Systèmes 20-100 kW',
            'Options de stockage par batterie',
            'Intégration réseau',
            'Traitement des incitations fiscales',
            'ROI: 5-7 ans'
          ],
          popular: true
        },
        {
          name: 'Industriel',
          price: 'Personnalisé',
          period: 'devis',
          features: [
            'Systèmes 100+ kW',
            'Capable hors réseau',
            'Conception microgrids',
            'Optimisation continue',
            'ROI: 4-6 ans'
          ]
        }
      ],
      roi: 'Économies annuelles moyennes: 1 200-5 000$+ par système'
    },
    {
      id: 'workplace',
      name: 'Solutions Lieu de Travail',
      description: 'Conception de bureaux, location d\'équipement et espaces collaboratifs',
      tiers: [
        {
          name: 'Location Mensuelle',
          price: '3 000$',
          period: 'par bureau/mois',
          features: [
            'Espace de bureau entièrement équipé',
            'Internet et services publics inclus',
            'Salles de réunion (5 hrs/mois)',
            'Conditions flexibles 1 mois'
          ]
        },
        {
          name: 'Suite Complète',
          price: '8 000$',
          period: 'par mois',
          features: [
            'Bureau 500-1000 pi² ca',
            'Conception et disposition personnalisées',
            'Forfait équipement inclus',
            'Équipe de support dédiée',
            'Contrat 12 mois'
          ],
          popular: true
        },
        {
          name: 'Entreprise',
          price: 'Personnalisé',
          period: 'devis',
          features: [
            'Espace étage illimité',
            'Options build-to-suit',
            'Conditions flexibles',
            'Coordination mondiale',
            'Gestionnaire d\'installations dédié'
          ]
        }
      ],
      roi: 'Économisez 30-50% vs immobilier traditionnel'
    }
  ]
};

// FAQ
export const FAQ = {
  [Language.EN]: [
    {
      id: 'faq1',
      question: 'What makes Alamine different from other service providers?',
      answer: 'We\'re the only provider bridging Silicon Valley innovation with West African implementation. Our dual-market expertise means we deliver US-standard quality at emerging-market efficiency. We also bundle services—tech + energy + workplace—for integrated solutions competitors can\'t offer.'
    },
    {
      id: 'faq2',
      question: 'How long does a typical solar installation take?',
      answer: 'Residential systems: 3-4 weeks. Commercial: 4-8 weeks. Industrial: 8-16 weeks. Timeline includes site assessment, permitting, and final inspection. We handle all paperwork and can often expedite through relationships with local authorities.'
    },
    {
      id: 'faq3',
      question: 'What\'s the typical ROI for solar energy?',
      answer: 'Residential: 7-9 years. Commercial: 5-7 years. Industrial: 4-6 years. After payoff, systems generate 25-30 years of free energy. We provide detailed ROI calculators specific to your location and usage patterns.'
    },
    {
      id: 'faq4',
      question: 'Do you offer IT support in both the US and Guinea?',
      answer: 'Yes. We provide 24/7 global support with local teams in both regions. US clients get Silicon Valley expertise; Guinea clients benefit from local understanding. Hybrid operations let us respond in 2 hours during business hours.'
    },
    {
      id: 'faq5',
      question: 'What if I\'m a small business without a full IT team?',
      answer: 'Perfect fit for our Starter tier IT Services. We handle everything from workstation setup to ongoing support. No need to hire—just pay a monthly fee and we manage your infrastructure like an outsourced CTO.'
    },
    {
      id: 'faq6',
      question: 'Can you customize workplace solutions for my team size?',
      answer: 'Absolutely. From 1-person hot desks to 500-person office suites, we scale. Monthly, quarterly, or annual terms available. Flexible, no long-term lock-in required.'
    },
    {
      id: 'faq7',
      question: 'How do you handle the cultural differences between US and Guinea operations?',
      answer: 'It\'s our strength. Our team is bilingual, multi-cultural, and understands local business practices. We adapt timelines, communication styles, and solutions to fit both markets—no cookie-cutter approach.'
    },
    {
      id: 'faq8',
      question: 'What certifications do you hold?',
      answer: 'ISO 27001 (Information Security), SOC 2 Type II (Data Protection), Renewable Energy Association member, Licensed solar installers in California and Guinea. Full cert list on request.'
    }
  ],
  [Language.FR]: [
    {
      id: 'faq1',
      question: 'Qu\'est-ce qui distingue Alamine des autres fournisseurs de services?',
      answer: 'Nous sommes le seul fournisseur bridging l\'innovation de la Silicon Valley avec l\'implémentation ouest-africaine. Notre expertise du double marché signifie que nous offrons la qualité des normes US à l\'efficacité du marché émergent. Nous regroupons également les services—tech + énergie + lieu de travail—pour des solutions intégrées que les concurrents ne peuvent pas offrir.'
    },
    {
      id: 'faq2',
      question: 'Combien de temps prend une installation solaire typique?',
      answer: 'Systèmes résidentiels: 3-4 semaines. Commercial: 4-8 semaines. Industriel: 8-16 semaines. La chronologie comprend l\'évaluation du site, la permitting et l\'inspection finale. Nous gérons toute la paperasse et pouvons souvent accélérer par le biais de relations avec les autorités locales.'
    },
    {
      id: 'faq3',
      question: 'Quel est le ROI typique pour l\'énergie solaire?',
      answer: 'Résidentiel: 7-9 ans. Commercial: 5-7 ans. Industriel: 4-6 ans. Après remboursement, les systèmes génèrent 25-30 ans d\'énergie gratuite. Nous fournissons des calculatrices ROI détaillées spécifiques à votre localisation et modèles d\'utilisation.'
    },
    {
      id: 'faq4',
      question: 'Offrez-vous un support informatique aux États-Unis et en Guinée?',
      answer: 'Oui. Nous fournissons un support mondial 24/7 avec des équipes locales dans les deux régions. Les clients américains obtiennent l\'expertise de la Silicon Valley; les clients guinéens bénéficient de la compréhension locale. Les opérations hybrides nous permettent de répondre en 2 heures pendant les heures ouvrables.'
    },
    {
      id: 'faq5',
      question: 'Que faire si je suis une petite entreprise sans équipe informatique complète?',
      answer: 'Parfait pour notre niveau Starter IT Services. Nous gérons tout, de la configuration des postes de travail au support continu. Pas besoin d\'embaucher—il suffit de payer une redevance mensuelle et nous gérons votre infrastructure comme un CTO externalisé.'
    },
    {
      id: 'faq6',
      question: 'Pouvez-vous personnaliser les solutions de lieu de travail pour mon équipe?',
      answer: 'Absolument. De 1 à 500 personnes, nous adaptons. Conditions mensuelle, trimestrielle ou annuelle disponibles. Flexible, aucun engagement à long terme requis.'
    },
    {
      id: 'faq7',
      question: 'Comment gérez-vous les différences culturelles entre les opérations américaines et guinéennes?',
      answer: 'C\'est notre force. Notre équipe est bilingue, multiculturelle et comprend les pratiques commerciales locales. Nous adaptons les chronologies, les styles de communication et les solutions pour s\'adapter aux deux marchés—pas d\'approche clé-en-main.'
    },
    {
      id: 'faq8',
      question: 'Quelles certifications détenez-vous?',
      answer: 'ISO 27001 (Sécurité de l\'information), SOC 2 Type II (Protection des données), Membre de l\'Association des énergies renouvelables, Installateurs solaires agréés en Californie et en Guinée. Liste complète des certificats sur demande.'
    }
  ]
};

// Team Members
export const TEAM = {
  [Language.EN]: [
    {
      id: 'team1',
      name: 'Alamine Kaba',
      role: 'Founder & CEO',
      bio: 'Tech entrepreneur with 15+ years bridging US and West African markets. Stanford graduate. Passionate about sustainable energy and equitable tech access.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300'
    },
    {
      id: 'team2',
      name: 'Sarah Johnson',
      role: 'Head of IT Services',
      bio: 'Former Google infrastructure engineer. Led global IT teams across 5 continents. Specializes in cloud migration and enterprise systems.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300'
    },
    {
      id: 'team3',
      name: 'Pierre Guéno',
      role: 'Director of Energy Solutions',
      bio: 'Renewable energy expert with 12 years in solar installation and microgrids. Based in Guinea, deep knowledge of emerging market challenges.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300'
    },
    {
      id: 'team4',
      name: 'Jessica Martinez',
      role: 'Head of Workplace Solutions',
      bio: 'Commercial real estate strategist and office design specialist. 10 years creating innovative workspace solutions for Fortune 500 companies.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=300'
    }
  ],
  [Language.FR]: [
    {
      id: 'team1',
      name: 'Alamine Kaba',
      role: 'Fondateur et PDG',
      bio: 'Entrepreneur technologique avec 15+ ans de bridging entre les marchés américains et ouest-africains. Diplômé de Stanford. Passionné par l\'énergie durable et l\'accès technologique équitable.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300'
    },
    {
      id: 'team2',
      name: 'Sarah Johnson',
      role: 'Responsable des Services IT',
      bio: 'Ancien ingénieur d\'infrastructure chez Google. A dirigé des équipes informatiques mondiales sur 5 continents. Spécialisée en migration cloud et systèmes d\'entreprise.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300'
    },
    {
      id: 'team3',
      name: 'Pierre Guéno',
      role: 'Directeur des Solutions Énergétiques',
      bio: 'Expert en énergies renouvelables avec 12 ans d\'installation solaire et de microgrids. Basé en Guinée, connaissance approfondie des défis des marchés émergents.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300'
    },
    {
      id: 'team4',
      name: 'Jessica Martinez',
      role: 'Responsable des Solutions de Lieu de Travail',
      bio: 'Stratège immobilier commercial et spécialiste de la conception de bureaux. 10 ans de création de solutions spatiales innovantes pour les sociétés Fortune 500.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=300'
    }
  ]
};

// Contact Info
export const CONTACT_INFO = {
  us: {
    phone: '+1 (650) 555-0123',
    whatsapp: '+1 (650) 555-0123',
    email: 'contact@aalamine.com',
    address: 'Silicon Valley, California',
    hours: 'Mon-Fri: 9AM-6PM PST'
  },
  gn: {
    phone: '+224 622 555 123',
    whatsapp: '+224 622 555 123',
    email: 'contact-gn@aalamine.com',
    address: 'Conakry, Guinea',
    hours: 'Mon-Fri: 9AM-6PM GMT'
  }
};
