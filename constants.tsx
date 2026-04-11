
import React from 'react';
import { Language, Translations } from './types';

export const TEXTS: Translations = {
  [Language.EN]: {
    'nav.home': 'Home',
    'nav.who_we_are': 'Who We Are',
    'nav.what_we_do': 'What We Do',
    'nav.contact': 'Get a Free Consultation',
    'common.read_more': 'Explore Solutions',
    
    'hero.slide1.title': 'Innovation Without Borders',
    'hero.slide1.subtitle': 'Enterprise IT, cloud, and cybersecurity trusted by organizations across California and Africa — with 99.9% uptime guaranteed.',
    'hero.slide2.title': 'Solar That Pays Back',
    'hero.slide2.subtitle': 'Cut energy costs up to 40% with turnkey solar and battery storage — from permits to monitoring, we handle everything.',
    'hero.slide3.title': 'Workspaces That Perform',
    'hero.slide3.subtitle': 'Move-in-ready offices and collaboration hubs in Conakry — flexible leases, enterprise-grade connectivity, zero setup hassle.',

    'about.title': 'Two Continents. One Mission.',
    'about.subtitle': 'We started with a bold question: what if Silicon Valley expertise could power Africa\'s transformation?',
    'about.desc': 'Founded by engineers who\'ve built infrastructure for Fortune 500 companies, Alamine was born from a simple conviction — Africa\'s businesses deserve world-class technology and reliable energy. Today, we operate from California and Conakry, serving 50+ clients with IT systems that stay up, solar grids that pay for themselves, and training programs that create real careers.',
    'about.mission': 'Our Mission',
    'about.mission.desc': 'To accelerate Africa\'s digital and energy transformation by delivering enterprise-grade solutions that are built locally, backed globally, and designed to pay for themselves.',
    'about.story.title': 'Our Story',
    'about.hq.title': 'USA HQ',
    'about.hq.desc': 'Silicon Valley R&D, vendor partnerships, and 24/7 global support operations.',
    'about.gn.title': 'Guinea Operations',
    'about.gn.desc': 'On-the-ground delivery, solar installations, workspace management, and workforce training in Conakry.',

    'services.title': 'Our Solutions',
    'services.intro': 'Six integrated service pillars — one partner for your entire technology and energy stack.',

    // Services - English
    'serv.workplace.title': 'Workplace Solutions',
    'serv.workplace.desc': 'Move-in-ready offices that boost team productivity by up to 30% — fully equipped, flexibly leased, enterprise-connected.',
    'serv.workplace.d1': 'Turnkey Office Design & Build',
    'serv.workplace.d2': 'Flexible Equipment Leasing',
    'serv.workplace.d3': 'Remote Work Infrastructure',
    'serv.workplace.d4': 'Collaboration & Meeting Hubs',

    'serv.it.title': 'Global IT Services',
    'serv.it.desc': '99.9% uptime guaranteed. From workstation rollouts to 24/7 support, we keep your teams productive across continents.',
    'serv.it.d1': 'Workstation Deployment & Config',
    'serv.it.d2': 'Enterprise Mobility Management',
    'serv.it.d3': 'Hardware Procurement & Lifecycle',
    'serv.it.d4': '24/7 Multilingual Support',

    'serv.cloud.title': 'Cloud & Infrastructure',
    'serv.cloud.desc': 'Migrate in weeks, not months. Hybrid cloud, AI-ready platforms, and data analytics — with up to 35% infrastructure cost reduction.',
    'serv.cloud.d1': 'Hybrid Cloud Migration',
    'serv.cloud.d2': 'AI Application Development',
    'serv.cloud.d3': 'Real-Time Data Analytics',
    'serv.cloud.d4': 'Managed Server & Uptime Monitoring',

    'serv.cyber.title': 'Cyber Security',
    'serv.cyber.desc': 'Protect your business before threats strike. 24/7 monitoring, rapid incident response under 15 min SLA, and full compliance audits.',
    'serv.cyber.d1': 'Threat Detection & Rapid Response',
    'serv.cyber.d2': 'Compliance & Regulatory Audits',
    'serv.cyber.d3': 'Zero-Trust Network Security',
    'serv.cyber.d4': 'Security Awareness Training',

    'serv.edu.title': 'Education & Training',
    'serv.edu.desc': '500+ professionals certified through Channel Academy. Industry-recognized programs that turn talent into career-ready technologists.',
    'serv.edu.d1': 'Channel Academy Program',
    'serv.edu.d2': 'Industry-Recognized Certifications',
    'serv.edu.d3': 'Custom Corporate Workshops',
    'serv.edu.d4': 'Youth STEM Initiatives',

    'serv.energy.title': 'Renewable Energy',
    'serv.energy.desc': 'Cut energy bills up to 40% with turnkey solar, battery storage, and roofing — fully permitted, installed, and monitored.',
    'serv.energy.d1': 'Solar Panel Design & Installation',
    'serv.energy.d2': 'Battery Storage & Backup',
    'serv.energy.d3': 'Solar-Ready Roofing',
    'serv.energy.d4': 'Energy Efficiency & ROI Audits',

    'contact.title': 'Get Your Free Consultation',
    'contact.desc': 'Tell us your challenge — our teams in California and Conakry respond within 24 hours.',
    'contact.get_in_touch': 'Let\'s Talk Solutions',
    'contact.office.us': 'USA Office',
    'contact.office.us.addr': 'California, United States',
    'contact.office.gn': 'Guinea Office',
    'contact.office.gn.addr': 'Conakry, Guinea',
    'contact.email': 'Email',
    'contact.response_time': 'Most inquiries receive a personalized response within 24 hours — whether it\'s consulting, solar, IT, or workspace solutions.',
    'contact.sent.title': 'Message Sent!',
    'contact.sent.another': 'Send Another Inquiry',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone (Optional)',
    'contact.form.phone.placeholder': '+1 555 123 4567',
    'contact.form.subject': 'How Can We Help?',
    'contact.form.select': 'What are you looking for?',
    'contact.form.opt.workplace': 'Workspace & Office Solutions',
    'contact.form.opt.it': 'IT Services & Support',
    'contact.form.opt.energy': 'Solar & Energy Solutions',
    'contact.form.opt.other': 'Other / Partnership',
    'contact.form.message': 'Tell Us About Your Project',
    'contact.form.message.placeholder': 'How can we help you?',
    'contact.form.captcha': 'I am not a robot',
    'contact.form.submit': 'Request My Free Consultation',
    'contact.success': 'Thank you! Your message has been sent. A specialist will respond within 24 hours.',
    'contact.error.name': 'Please enter your full name.',
    'contact.error.email': 'Please enter a valid email address.',
    'contact.error.subject': 'Please select a service interest from the dropdown.',
    'contact.error.message': 'Message must be at least 10 characters long.',
    'contact.error.captcha': 'Security verification required.',
    'contact.error.phone': 'Please enter a valid phone number.',
    'contact.error.email.fallback': 'Send direct email instead',

    'download.title': 'Free Resources to Maximize ROI',
    'download.subtitle': 'Get instant access to our expert guides and calculators',
    'download.resource.it.title': 'IT Cost Reduction Checklist',
    'download.resource.it.desc': 'Discover 12 proven ways to cut IT infrastructure costs by 30-40%',
    'download.resource.solar.title': 'Solar ROI Calculator',
    'download.resource.solar.desc': 'Calculate your exact solar payback period and annual savings',
    'download.resource.security.title': 'Cybersecurity Risk Assessment',
    'download.resource.security.desc': 'Identify vulnerabilities in your current security posture',
    'download.form.placeholder': 'your@email.com',
    'download.form.submit': 'Download Free',
    'download.form.email.invalid': 'Please enter a valid email',
    'download.form.error': 'Download failed. Please try again.',

    'footer.rights': '© 2025–2026 Alamine. All rights reserved.',
    'footer.loc.us': 'United States (HQ)',
    'footer.loc.gn': 'Guinea Conakry',
  },
  [Language.FR]: {
    'nav.home': 'Accueil',
    'nav.who_we_are': 'Qui sommes-nous',
    'nav.what_we_do': 'Que faisons-nous',
    'nav.contact': 'Consultation Gratuite',
    'common.read_more': 'Découvrir nos solutions',
    
    'hero.slide1.title': 'L\'Innovation Sans Frontières',
    'hero.slide1.subtitle': 'IT, cloud et cybersécurité de niveau entreprise — au service des organisations de Californie et d\'Afrique, avec 99,9 % de disponibilité garantie.',
    'hero.slide2.title': 'Le Solaire Qui Rembourse',
    'hero.slide2.subtitle': 'Réduisez vos coûts énergétiques jusqu\'à 40 % grâce au solaire et au stockage clé en main — permis, installation et suivi inclus.',
    'hero.slide3.title': 'Des Bureaux Qui Performent',
    'hero.slide3.subtitle': 'Bureaux prêts à l\'emploi et espaces collaboratifs à Conakry — baux flexibles, connectivité haut débit, zéro tracas.',

    'about.title': 'Deux Continents. Une Mission.',
    'about.subtitle': 'Tout a commencé par une question audacieuse : et si l\'expertise de la Silicon Valley pouvait accélérer la transformation de l\'Afrique ?',
    'about.desc': 'Fondée par des ingénieurs ayant bâti des infrastructures pour des entreprises du Fortune 500, Alamine est née d\'une conviction simple — les entreprises africaines méritent une technologie de classe mondiale et une énergie fiable. Aujourd\'hui, nous opérons depuis la Californie et Conakry, servant plus de 50 clients avec des systèmes IT performants, des installations solaires rentables et des programmes de formation qui créent de vraies carrières.',
    'about.mission': 'Notre Mission',
    'about.mission.desc': 'Accélérer la transformation numérique et énergétique de l\'Afrique en fournissant des solutions de niveau entreprise — conçues localement, soutenues mondialement, et pensées pour être rentables.',
    'about.story.title': 'Notre Histoire',
    'about.hq.title': 'Siège USA',
    'about.hq.desc': 'R&D, partenariats technologiques et centre de support mondial 24/7 en Californie.',
    'about.gn.title': 'Opérations en Guinée',
    'about.gn.desc': 'Déploiement terrain, installations solaires, gestion d\'espaces de travail et formation professionnelle à Conakry.',

    'services.title': 'Nos Solutions',
    'services.intro': 'Six piliers intégrés — un seul partenaire pour toute votre infrastructure technologique et énergétique.',

    // Services - French
    'serv.workplace.title': 'Solutions Lieu de Travail',
    'serv.workplace.desc': 'Bureaux clé en main qui boostent la productivité de vos équipes jusqu\'à 30 % — entièrement équipés, baux flexibles, connectivité entreprise.',
    'serv.workplace.d1': 'Conception & aménagement de bureaux',
    'serv.workplace.d2': 'Location flexible d\'équipements',
    'serv.workplace.d3': 'Infrastructure de télétravail',
    'serv.workplace.d4': 'Espaces de collaboration & réunion',

    'serv.it.title': 'Services IT Mondiaux',
    'serv.it.desc': '99,9 % de disponibilité garantie. Du déploiement de postes au support 24/7, vos équipes restent productives sur tous les continents.',
    'serv.it.d1': 'Déploiement & configuration de postes',
    'serv.it.d2': 'Gestion de la mobilité d\'entreprise',
    'serv.it.d3': 'Approvisionnement & cycle de vie matériel',
    'serv.it.d4': 'Support multilingue 24/7',

    'serv.cloud.title': 'Cloud & Infrastructure',
    'serv.cloud.desc': 'Migrez en semaines, pas en mois. Cloud hybride, plateformes IA et analytique — avec jusqu\'à 35 % de réduction des coûts d\'infrastructure.',
    'serv.cloud.d1': 'Migration Cloud Hybride',
    'serv.cloud.d2': 'Développement d\'applications IA',
    'serv.cloud.d3': 'Analytique de données en temps réel',
    'serv.cloud.d4': 'Serveurs managés & monitoring',

    'serv.cyber.title': 'Cybersécurité',
    'serv.cyber.desc': 'Protégez votre entreprise avant qu\'il ne soit trop tard. Surveillance 24/7, réponse aux incidents en moins de 15 min, audits de conformité complets.',
    'serv.cyber.d1': 'Détection & réponse rapide aux menaces',
    'serv.cyber.d2': 'Audits de conformité réglementaire',
    'serv.cyber.d3': 'Sécurité réseau Zero-Trust',
    'serv.cyber.d4': 'Formation à la cybersécurité',

    'serv.edu.title': 'Éducation & Formation',
    'serv.edu.desc': 'Plus de 500 professionnels certifiés via la Channel Academy. Des programmes reconnus qui transforment les talents en experts opérationnels.',
    'serv.edu.d1': 'Programme Channel Academy',
    'serv.edu.d2': 'Certifications reconnues par l\'industrie',
    'serv.edu.d3': 'Ateliers sur mesure pour entreprises',
    'serv.edu.d4': 'Initiatives STEM pour la jeunesse',

    'serv.energy.title': 'Énergie Renouvelable',
    'serv.energy.desc': 'Réduisez vos factures d\'énergie jusqu\'à 40 % avec le solaire clé en main, le stockage batterie et la toiture — permis, installation et suivi inclus.',
    'serv.energy.d1': 'Conception & installation de panneaux solaires',
    'serv.energy.d2': 'Stockage batterie & secours',
    'serv.energy.d3': 'Toiture compatible solaire',
    'serv.energy.d4': 'Audits d\'efficacité & retour sur investissement',

    'contact.title': 'Obtenez Votre Consultation Gratuite',
    'contact.desc': 'Décrivez-nous votre défi — nos équipes en Californie et à Conakry vous répondent sous 24 heures.',
    'contact.get_in_touch': 'Parlons Solutions',
    'contact.office.us': 'Bureau USA',
    'contact.office.us.addr': 'Californie, États-Unis',
    'contact.office.gn': 'Bureau Guinée',
    'contact.office.gn.addr': 'Conakry, Guinée',
    'contact.email': 'E-mail',
    'contact.response_time': 'La plupart des demandes reçoivent une réponse personnalisée sous 24 heures — conseil, solaire, IT ou espaces de travail.',
    'contact.sent.title': 'Message Envoyé !',
    'contact.sent.another': 'Envoyer une autre demande',
    'contact.form.name': 'Nom complet',
    'contact.form.email': 'Adresse e-mail',
    'contact.form.phone': 'Tél. (Optionnel)',
    'contact.form.phone.placeholder': '+224 123 45 67 89',
    'contact.form.subject': 'Comment pouvons-nous vous aider ?',
    'contact.form.select': 'Que recherchez-vous ?',
    'contact.form.opt.workplace': 'Espaces de travail & bureaux',
    'contact.form.opt.it': 'Services IT & support',
    'contact.form.opt.energy': 'Solutions solaires & énergie',
    'contact.form.opt.other': 'Autre / Partenariat',
    'contact.form.message': 'Décrivez votre projet',
    'contact.form.message.placeholder': 'Comment pouvons-nous vous aider ?',
    'contact.form.captcha': 'Je ne suis pas un robot',
    'contact.form.submit': 'Demander ma consultation gratuite',
    'contact.success': 'Merci ! Votre message a bien été envoyé. Un spécialiste vous répondra sous 24 heures.',
    'contact.error.name': 'Veuillez entrer votre nom complet.',
    'contact.error.email': 'Veuillez entrer une adresse e-mail valide.',
    'contact.error.subject': 'Veuillez sélectionner un service dans la liste déroulante.',
    'contact.error.message': 'Le message doit contenir au moins 10 caractères.',
    'contact.error.captcha': 'Vérification de sécurité requise.',
    'contact.error.phone': 'Veuillez entrer un numéro de téléphone valide.',
    'contact.error.email.fallback': 'Envoyer un e-mail direct à la place',

    'download.title': 'Ressources Gratuites pour Maximiser le ROI',
    'download.subtitle': 'Obtenez un accès instantané à nos guides et calculatrices d\'experts',
    'download.resource.it.title': 'Liste de Contrôle de Réduction des Coûts IT',
    'download.resource.it.desc': 'Découvrez 12 façons éprouvées de réduire les coûts d\'infrastructure informatique de 30 à 40%',
    'download.resource.solar.title': 'Calculatrice Solar ROI',
    'download.resource.solar.desc': 'Calculez votre période de remboursement solaire exacte et vos économies annuelles',
    'download.resource.security.title': 'Évaluation des Risques de Cybersécurité',
    'download.resource.security.desc': 'Identifiez les vulnérabilités dans votre posture de sécurité actuelle',
    'download.form.placeholder': 'votre@email.com',
    'download.form.submit': 'Télécharger Gratuitement',
    'download.form.email.invalid': 'Veuillez entrer un email valide',
    'download.form.error': 'Le téléchargement a échoué. Veuillez réessayer.',

    'footer.rights': '© 2025–2026 Alamine. Tous droits réservés.',
    'footer.loc.us': 'États-Unis (Siège)',
    'footer.loc.gn': 'Guinée Conakry',
  }
};

// Custom SVG Logo Component representing the molecule/network structure
export const ALAMINE_LOGO = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <defs>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    
    {/* Connections */}
    <g strokeWidth="4" opacity="0.8">
      {/* Center to Top-Right */}
      <line x1="50" y1="50" x2="80" y2="30" />
      {/* Center to Top-Left */}
      <line x1="50" y1="50" x2="20" y2="30" />
      {/* Center to Bottom */}
      <line x1="50" y1="50" x2="50" y2="80" />
      {/* Top-Right to Right-Mid */}
      <line x1="80" y1="30" x2="90" y2="60" />
      {/* Left connection */}
      <line x1="20" y1="30" x2="20" y2="60" />
      <line x1="20" y1="60" x2="50" y2="80" />
    </g>

    {/* Nodes */}
    <g fill="currentColor" stroke="none">
      {/* Center Node (Main) */}
      <circle cx="50" cy="50" r="10" />
      <circle cx="50" cy="50" r="4" fill="white" fillOpacity="0.3" />
      
      {/* Satellite Nodes */}
      <circle cx="80" cy="30" r="6" />
      <circle cx="20" cy="30" r="6" />
      <circle cx="50" cy="80" r="6" />
      <circle cx="90" cy="60" r="5" />
      <circle cx="20" cy="60" r="5" />
    </g>
  </svg>
);

// Using diverse imagery with African American personas and tech contexts
export const IMAGES = {
  // Hero: local photo assets for reliability
  hero1: [
    '/images/cloud-alamine.jpeg',
    // '/images/hero-2.jpg',
    // '/images/hero-3.jpg',
    // '/images/hero-4.jpg',
    // '/images/hero-5.jpg',
    // '/images/hero-6.jpg',
    // '/images/hero-7.jpg',
    // '/images/hero-8.jpg',
    // '/images/hero-9.jpg',
  ],
  // Solar installation
  hero2: [
    '/images/solar-alamine.jpg',
    '/images/solar-home.jpg',
    '/images/solar-office.jpg'
  ],// Collaborative workspace
  hero3: [
    '/images/coworking-open.jpg',
    '/images/coworking-meeting.jpg',
    '/images/coworking-focus.jpg',
    '/images/coworking-call.jpg'
  ], 
  
  // Services: local photo assets for reliability
  workplace: '/images/workplace.jpg', // Modern Tech Office
  it: '/images/it.jpg', // Black Woman Tech Professional
  cloud: '/images/cloud.jpg', // Server Data Center
  cyber: '/images/cyber.jpg', // Digital Security Lock
  education: '/images/education.jpg', // African students/classroom
  energy: '/images/energy.jpg', // Solar Panels Low Angle
  
  // About Us
  about_us: '/images/about-banner.jpg', // Diverse Team High Five
};
