
import React from 'react';
import { Language, PageRoute, Translations } from './types';

export const TEXTS: Translations = {
  [Language.EN]: {
    'nav.home': 'Home',
    'nav.who_we_are': 'Who We Are',
    'nav.what_we_do': 'What We Do',
    'nav.contact': 'Contact Us',
    'common.read_more': 'Read More',
    
    'hero.slide1.title': 'Building the Future of Work',
    'hero.slide1.subtitle': 'From Guinea to California, we design workplaces that inspire innovation.',
    'hero.slide2.title': 'Sustainable Energy Solutions',
    'hero.slide2.subtitle': 'Empowering communities with solar, roofing, and battery storage systems.',
    'hero.slide3.title': 'Digital Transformation',
    'hero.slide3.subtitle': 'AI-driven cloud infrastructure and cybersecurity for a resilient world.',

    'about.title': 'Our Global Footprint',
    'about.subtitle': 'Bridging the gap between Silicon Valley innovation and West African potential.',
    'about.desc': 'Alamine is a premier technology and energy solutions provider operating out of California, USA, and Guinea Conakry. We combine global expertise with local knowledge to deliver state-of-the-art IT infrastructure, renewable energy systems, and educational programs.',
    'about.mission': 'Our Mission',
    'about.mission.desc': 'To provide seamless technology and energy integration that empowers businesses and communities to thrive in a digital, sustainable future.',
    'about.story.title': 'Our Story',
    'about.hq.title': 'USA HQ',
    'about.hq.desc': 'Driving innovation from the heart of California\'s tech landscape.',
    'about.gn.title': 'Guinea Operations',
    'about.gn.desc': 'Implementing real-world solutions and training in Conakry.',

    'services.title': 'Our Solutions',
    'services.intro': 'We provide comprehensive services across six key pillars.',

    // Services - English
    'serv.workplace.title': 'Workplace Solutions',
    'serv.workplace.desc': 'We build and rent modern, fully equipped workplaces for businesses of all sizes.',
    'serv.workplace.d1': 'Office Design & Build',
    'serv.workplace.d2': 'Equipment Rental',
    'serv.workplace.d3': 'Remote Work Infrastructure',
    'serv.workplace.d4': 'Collaboration Spaces',

    'serv.it.title': 'Global IT Services',
    'serv.it.desc': 'Workstation configuration, mobility management, and global support customized for your needs.',
    'serv.it.d1': 'Workstation Configuration',
    'serv.it.d2': 'Enterprise Mobility Management',
    'serv.it.d3': 'Hardware Procurement',
    'serv.it.d4': '24/7 Global Support',

    'serv.cloud.title': 'Cloud & Infrastructure',
    'serv.cloud.desc': 'Empowering business transformation in an AI-driven world with Hybrid and Application solutions.',
    'serv.cloud.d1': 'Hybrid Cloud Migration',
    'serv.cloud.d2': 'AI Application Development',
    'serv.cloud.d3': 'Data Analytics',
    'serv.cloud.d4': 'Server Management',

    'serv.cyber.title': 'Cyber Security',
    'serv.cyber.desc': 'Advanced data protection, threat monitoring, and compliance strategies.',
    'serv.cyber.d1': 'Threat Detection & Response',
    'serv.cyber.d2': 'Compliance Audits',
    'serv.cyber.d3': 'Network Security',
    'serv.cyber.d4': 'Employee Awareness Training',

    'serv.edu.title': 'Education & Training',
    'serv.edu.desc': 'Channel Academy and technical certification programs to build the workforce of tomorrow.',
    'serv.edu.d1': 'Channel Academy',
    'serv.edu.d2': 'Technical Certifications',
    'serv.edu.d3': 'Corporate Workshops',
    'serv.edu.d4': 'STEM Programs',

    'serv.energy.title': 'Renewable Energy',
    'serv.energy.desc': 'Full-service Solar Energy, Roofing, and Battery Storage installation and repairs.',
    'serv.energy.d1': 'Solar Panel Installation',
    'serv.energy.d2': 'Battery Storage Solutions',
    'serv.energy.d3': 'Roofing Services',
    'serv.energy.d4': 'Energy Efficiency Audits',

    'contact.title': 'Contact Us',
    'contact.desc': 'Get in touch with our teams in the US or Guinea.',
    'contact.get_in_touch': 'Get in Touch',
    'contact.office.us': 'USA Office',
    'contact.office.us.addr': 'California, United States',
    'contact.office.gn': 'Guinea Office',
    'contact.office.gn.addr': 'Conakry, Guinea',
    'contact.email': 'Email',
    'contact.response_time': 'We typically respond within 24 hours regarding consulting, repairs, or service inquiries.',
    'contact.sent.title': 'Message Sent',
    'contact.sent.another': 'Send Another',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.subject': 'Subject',
    'contact.form.select': 'Select a topic...',
    'contact.form.opt.workplace': 'Workplace Solutions',
    'contact.form.opt.it': 'Global IT Services',
    'contact.form.opt.energy': 'Renewable Energy',
    'contact.form.opt.other': 'Other Inquiry',
    'contact.form.message': 'Message',
    'contact.form.captcha': 'I am not a robot',
    'contact.form.submit': 'Send Message',
    'contact.success': 'Thank you! Your message has been sent to contact@aalamine.com.',

    'footer.rights': '© 2024 Alamine. All rights reserved.',
    'footer.loc.us': 'United States (HQ)',
    'footer.loc.gn': 'Guinea Conakry',
  },
  [Language.FR]: {
    'nav.home': 'Accueil',
    'nav.who_we_are': 'Qui sommes-nous',
    'nav.what_we_do': 'Que faisons-nous',
    'nav.contact': 'Contactez-nous',
    'common.read_more': 'Lire la suite',
    
    'hero.slide1.title': 'Construire l\'Avenir du Travail',
    'hero.slide1.subtitle': 'De la Guinée à la Californie, nous concevons des espaces qui inspirent l\'innovation.',
    'hero.slide2.title': 'Solutions Énergétiques Durables',
    'hero.slide2.subtitle': 'Autonomiser les communautés avec le solaire, la toiture et le stockage d\'énergie.',
    'hero.slide3.title': 'Transformation Numérique',
    'hero.slide3.subtitle': 'Infrastructure cloud pilotée par l\'IA et cybersécurité pour un monde résilient.',

    'about.title': 'Notre Empreinte Mondiale',
    'about.subtitle': 'Combler le fossé entre l\'innovation de la Silicon Valley et le potentiel ouest-africain.',
    'about.desc': 'Alamine est un fournisseur de premier plan de solutions technologiques et énergétiques opérant depuis la Californie, États-Unis, et la Guinée Conakry. Nous combinons une expertise mondiale avec une connaissance locale pour fournir des infrastructures informatiques de pointe, des systèmes d\'énergie renouvelable et des programmes éducatifs.',
    'about.mission': 'Notre Mission',
    'about.mission.desc': 'Fournir une intégration technologique et énergétique transparente qui permet aux entreprises et aux communautés de prospérer dans un avenir numérique et durable.',
    'about.story.title': 'Notre Histoire',
    'about.hq.title': 'Siège USA',
    'about.hq.desc': 'Impulser l\'innovation depuis le cœur technologique de la Californie.',
    'about.gn.title': 'Opérations en Guinée',
    'about.gn.desc': 'Mise en œuvre de solutions concrètes et formation à Conakry.',

    'services.title': 'Nos Solutions',
    'services.intro': 'Nous offrons des services complets à travers six piliers clés.',

    // Services - French
    'serv.workplace.title': 'Solutions Lieu de Travail',
    'serv.workplace.desc': 'Nous construisons et louons des espaces de travail modernes et entièrement équipés.',
    'serv.workplace.d1': 'Conception et construction de bureaux',
    'serv.workplace.d2': 'Location d\'équipement',
    'serv.workplace.d3': 'Infrastructure de télétravail',
    'serv.workplace.d4': 'Espaces collaboratifs',

    'serv.it.title': 'Services IT Mondiaux',
    'serv.it.desc': 'Configuration de postes de travail, gestion de la mobilité et support mondial adapté à vos besoins.',
    'serv.it.d1': 'Configuration de postes de travail',
    'serv.it.d2': 'Gestion de la mobilité d\'entreprise',
    'serv.it.d3': 'Approvisionnement matériel',
    'serv.it.d4': 'Support mondial 24/7',

    'serv.cloud.title': 'Cloud & Infrastructure',
    'serv.cloud.desc': 'Habiliter la transformation des entreprises dans un monde piloté par l\'IA avec des solutions Hybrides.',
    'serv.cloud.d1': 'Migration Cloud Hybride',
    'serv.cloud.d2': 'Développement d\'applications IA',
    'serv.cloud.d3': 'Analyse de données',
    'serv.cloud.d4': 'Gestion de serveurs',

    'serv.cyber.title': 'Cybersécurité',
    'serv.cyber.desc': 'Protection avancée des données, surveillance des menaces et stratégies de conformité.',
    'serv.cyber.d1': 'Détection et réponse aux menaces',
    'serv.cyber.d2': 'Audits de conformité',
    'serv.cyber.d3': 'Sécurité réseau',
    'serv.cyber.d4': 'Formation de sensibilisation',

    'serv.edu.title': 'Éducation & Formation',
    'serv.edu.desc': 'Channel Academy et programmes de certification technique pour bâtir la main-d\'œuvre de demain.',
    'serv.edu.d1': 'Channel Academy',
    'serv.edu.d2': 'Certifications techniques',
    'serv.edu.d3': 'Ateliers d\'entreprise',
    'serv.edu.d4': 'Programmes STEM',

    'serv.energy.title': 'Énergie Renouvelable',
    'serv.energy.desc': 'Service complet d\'énergie solaire, toiture et installation de stockage par batterie.',
    'serv.energy.d1': 'Installation de panneaux solaires',
    'serv.energy.d2': 'Solutions de stockage par batterie',
    'serv.energy.d3': 'Services de toiture',
    'serv.energy.d4': 'Audits d\'efficacité énergétique',

    'contact.title': 'Contactez-nous',
    'contact.desc': 'Entrez en contact avec nos équipes aux États-Unis ou en Guinée.',
    'contact.get_in_touch': 'Restons en contact',
    'contact.office.us': 'Bureau USA',
    'contact.office.us.addr': 'Californie, États-Unis',
    'contact.office.gn': 'Bureau Guinée',
    'contact.office.gn.addr': 'Conakry, Guinée',
    'contact.email': 'E-mail',
    'contact.response_time': 'Nous répondons généralement sous 24 heures pour les demandes de conseil, réparation ou service.',
    'contact.sent.title': 'Message Envoyé',
    'contact.sent.another': 'Envoyer un autre',
    'contact.form.name': 'Nom complet',
    'contact.form.email': 'Adresse e-mail',
    'contact.form.subject': 'Sujet',
    'contact.form.select': 'Sélectionnez un sujet...',
    'contact.form.opt.workplace': 'Solutions Lieu de Travail',
    'contact.form.opt.it': 'Services IT Mondiaux',
    'contact.form.opt.energy': 'Énergie Renouvelable',
    'contact.form.opt.other': 'Autre demande',
    'contact.form.message': 'Message',
    'contact.form.captcha': 'Je ne suis pas un robot',
    'contact.form.submit': 'Envoyer le message',
    'contact.success': 'Merci ! Votre message a été envoyé à contact@aalamine.com.',

    'footer.rights': '© 2024 Alamine. Tous droits réservés.',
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
  // Hero 1: African Tech Leadership / Modern Office
  hero1: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1920', 
  
  // Hero 2: Renewable Energy in Africa (Solar)
  hero2: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=1920',
  
  // Hero 3: Black Woman in Tech (Keep existing, it's good)
  hero3: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1920', 
  
  // Services
  workplace: 'https://images.unsplash.com/photo-1504384308090-c54be3855091?auto=format&fit=crop&q=80&w=800', // Modern Diverse Workspace
  it: 'https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&q=80&w=800', // Black man working on server/tech
  cloud: 'https://images.unsplash.com/photo-1551739440-5dd934dbe48d?auto=format&fit=crop&q=80&w=800', // Abstract Tech
  cyber: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800', // Cyber lock
  education: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800', // African students
  energy: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800', // Wind/Solar general
  
  // About Us: Conakry/African City Vibe or Team
  about_us: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&q=80&w=1000', // Professional African Team
};
