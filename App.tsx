import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Button } from './components/Button';
import { HeroCarousel } from './components/HeroCarousel';
import { Testimonials } from './components/Testimonials';
import { CaseStudies } from './components/CaseStudies';
import { Pricing } from './components/Pricing';
import { FAQComponent } from './components/FAQ';
import { Team } from './components/Team';
import { DownloadResource } from './components/DownloadResource';
import { Language, PageRoute, Theme } from './types';
import { TEXTS, IMAGES } from './constants';

// --- Page Components ---

const HomePage: React.FC<{ lang: Language; navigate: (page: PageRoute) => void }> = ({ lang, navigate }) => {
  return (
    <div className="animate-fadeIn">
      <HeroCarousel lang={lang} onNavigate={navigate} />

      {/* Intro Brief */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 text-center max-w-4xl">
           <h2 className="text-3xl font-bold text-alamine-900 dark:text-white mb-6">
             {TEXTS[lang]['about.mission']}
           </h2>
           <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
             {TEXTS[lang]['about.mission.desc']}
           </p>
        </div>
      </section>

      {/* Services Grid Preview */}
      <section className="py-24 bg-alamine-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-alamine-900 dark:text-white mb-4">
              {TEXTS[lang]['services.title']}
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              {TEXTS[lang]['services.intro']}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'serv.workplace.title', desc: 'serv.workplace.desc', img: IMAGES.workplace },
              { title: 'serv.it.title', desc: 'serv.it.desc', img: IMAGES.it },
              { title: 'serv.cloud.title', desc: 'serv.cloud.desc', img: IMAGES.cloud },
              { title: 'serv.cyber.title', desc: 'serv.cyber.desc', img: IMAGES.cyber },
              { title: 'serv.edu.title', desc: 'serv.edu.desc', img: IMAGES.education },
              { title: 'serv.energy.title', desc: 'serv.energy.desc', img: IMAGES.energy },
            ].map((item, i) => (
              <div key={i} className="group bg-white dark:bg-slate-800 rounded-sm shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer" onClick={() => navigate(PageRoute.WHAT_WE_DO)}>
                <div className="h-48 overflow-hidden">
                  <img src={item.img} alt={TEXTS[lang][item.title]} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-alamine-900 dark:text-white mb-2">{TEXTS[lang][item.title]}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3">
                    {TEXTS[lang][item.desc]}
                  </p>
                  <span className="text-energy-600 dark:text-energy-400 text-sm font-bold uppercase tracking-wider group-hover:underline">
                     {TEXTS[lang]['common.read_more']}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials lang={lang} />

      {/* Case Studies */}
      <CaseStudies lang={lang} />

      {/* Download Resources */}
      <DownloadResource lang={lang} />

      {/* Pricing */}
      <Pricing lang={lang} />

      {/* FAQ */}
      <FAQComponent lang={lang} />
    </div>
  );
};

const AboutPage: React.FC<{ lang: Language }> = ({ lang }) => (
  <div className="animate-fadeIn pt-20">
    <div className="bg-alamine-900 py-24 relative overflow-hidden">
      <img src={IMAGES.about_us} className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Team" />
      <div className="container mx-auto px-4 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 border-l-8 border-energy-500 pl-6">{TEXTS[lang]['about.title']}</h1>
        <p className="text-xl text-alamine-100 max-w-2xl pl-6">{TEXTS[lang]['about.subtitle']}</p>
      </div>
    </div>
    
    <div className="container mx-auto px-4 py-20">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
           <h3 className="text-2xl font-bold text-alamine-900 dark:text-white mb-6 uppercase tracking-wider">{TEXTS[lang]['about.story.title']}</h3>
           <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
             {TEXTS[lang]['about.desc']}
           </p>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded border-l-4 border-alamine-500">
                 <h4 className="font-bold text-alamine-900 dark:text-white mb-2">{TEXTS[lang]['about.hq.title']}</h4>
                 <p className="text-sm text-slate-600 dark:text-slate-400">{TEXTS[lang]['about.hq.desc']}</p>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded border-l-4 border-energy-500">
                 <h4 className="font-bold text-alamine-900 dark:text-white mb-2">{TEXTS[lang]['about.gn.title']}</h4>
                 <p className="text-sm text-slate-600 dark:text-slate-400">{TEXTS[lang]['about.gn.desc']}</p>
              </div>
           </div>
        </div>
        <div className="relative">
           <div className="absolute -top-4 -left-4 w-24 h-24 bg-energy-500 rounded-full opacity-20"></div>
           <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" className="w-full rounded shadow-2xl relative z-10" alt="Collaboration" />
        </div>
      </div>
    </div>

    {/* Our Team moved here */}
    <Team lang={lang} />
  </div>
);

const ServicesPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const services = [
    {
      id: 'workplace',
      title: TEXTS[lang]['serv.workplace.title'],
      desc: TEXTS[lang]['serv.workplace.desc'],
      img: IMAGES.workplace,
      details: [
        TEXTS[lang]['serv.workplace.d1'],
        TEXTS[lang]['serv.workplace.d2'],
        TEXTS[lang]['serv.workplace.d3'],
        TEXTS[lang]['serv.workplace.d4']
      ]
    },
    {
      id: 'it',
      title: TEXTS[lang]['serv.it.title'],
      desc: TEXTS[lang]['serv.it.desc'],
      img: IMAGES.it,
      details: [
        TEXTS[lang]['serv.it.d1'],
        TEXTS[lang]['serv.it.d2'],
        TEXTS[lang]['serv.it.d3'],
        TEXTS[lang]['serv.it.d4']
      ]
    },
    {
      id: 'cloud',
      title: TEXTS[lang]['serv.cloud.title'],
      desc: TEXTS[lang]['serv.cloud.desc'],
      img: IMAGES.cloud,
      details: [
        TEXTS[lang]['serv.cloud.d1'],
        TEXTS[lang]['serv.cloud.d2'],
        TEXTS[lang]['serv.cloud.d3'],
        TEXTS[lang]['serv.cloud.d4']
      ]
    },
    {
      id: 'cyber',
      title: TEXTS[lang]['serv.cyber.title'],
      desc: TEXTS[lang]['serv.cyber.desc'],
      img: IMAGES.cyber,
      details: [
        TEXTS[lang]['serv.cyber.d1'],
        TEXTS[lang]['serv.cyber.d2'],
        TEXTS[lang]['serv.cyber.d3'],
        TEXTS[lang]['serv.cyber.d4']
      ]
    },
    {
      id: 'edu',
      title: TEXTS[lang]['serv.edu.title'],
      desc: TEXTS[lang]['serv.edu.desc'],
      img: IMAGES.education,
      details: [
        TEXTS[lang]['serv.edu.d1'],
        TEXTS[lang]['serv.edu.d2'],
        TEXTS[lang]['serv.edu.d3'],
        TEXTS[lang]['serv.edu.d4']
      ]
    },
    {
      id: 'energy',
      title: TEXTS[lang]['serv.energy.title'],
      desc: TEXTS[lang]['serv.energy.desc'],
      img: IMAGES.energy,
      details: [
        TEXTS[lang]['serv.energy.d1'],
        TEXTS[lang]['serv.energy.d2'],
        TEXTS[lang]['serv.energy.d3'],
        TEXTS[lang]['serv.energy.d4']
      ]
    }
  ];

  return (
    <div className="animate-fadeIn pt-20">
       <div className="bg-alamine-50 dark:bg-slate-900 py-16 mb-12">
         <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-alamine-900 dark:text-white mb-6">{TEXTS[lang]['nav.what_we_do']}</h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">{TEXTS[lang]['services.intro']}</p>
         </div>
       </div>

       <div className="container mx-auto px-4 pb-24">
          <div className="space-y-24">
             {services.map((service, idx) => (
               <div key={service.id} className={`flex flex-col md:flex-row gap-12 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="w-full md:w-1/2">
                    <div className="relative h-80 rounded-sm overflow-hidden shadow-xl group">
                       <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 space-y-6">
                     <div className="w-16 h-1 bg-energy-500"></div>
                     <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{service.title}</h2>
                     <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{service.desc}</p>
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                        {service.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-2">
                             <span className="w-2 h-2 rounded-full bg-energy-500"></span>
                             <span className="text-slate-700 dark:text-slate-200 font-medium text-sm">{detail}</span>
                          </div>
                        ))}
                     </div>
                  </div>
               </div>
             ))}
          </div>
       </div>
    </div>
  );
};

const ContactPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const [formState, setFormState] = useState({ 
    name: '', 
    email: '', 
    phone: '',
    subject: '', 
    message: '', 
    captcha: false, 
    honeypot: '' 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Security: Honeypot check
    if (formState.honeypot) return; 

    // Validation logic
    if (!formState.name.trim() || formState.name.length < 2) {
        setError(lang === Language.EN ? "Please enter your full name." : "Veuillez entrer votre nom complet.");
        return;
    }
    if (!validateEmail(formState.email)) {
        setError(lang === Language.EN ? "Please enter a valid email address." : "Veuillez entrer une adresse e-mail valide.");
        return;
    }
    if (!formState.subject) {
        setError(lang === Language.EN ? "Please select a service interest." : "Veuillez sélectionner un service d'intérêt.");
        return;
    }
    if (formState.message.trim().length < 10) {
        setError(lang === Language.EN ? "Message must be at least 10 characters long." : "Le message doit contenir au moins 10 caractères.");
        return;
    }
    if (!formState.captcha) {
      setError(lang === Language.EN ? "Security verification required." : "Vérification de sécurité requise.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Replaced Gemini simulation with real FormSubmit.co email service
      const response = await fetch("https://formsubmit.co/ajax/contact@aalamine.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: formState.name,
            email: formState.email,
            phone: formState.phone || 'Not provided',
            subject: formState.subject,
            message: formState.message,
            _cc: formState.email, // Send a copy to the user
            _subject: `Alamine Web Inquiry: ${formState.subject} - ${formState.name}`, // Custom subject line
            _template: "table" // Use a nice table format
        })
      });

      if (!response.ok) {
        throw new Error(`Email service unavailable: ${response.status}`);
      }

      const result = await response.json();
      console.debug("FormSubmit Success:", result);
      
      setIsSubmitted(true);
      // Clear form on success
      setFormState({ name: '', email: '', phone: '', subject: '', message: '', captcha: false, honeypot: '' });
    } catch (err) {
      console.error("Submission Error:", err);
      setError(lang === Language.EN 
        ? "We're experiencing network issues. Please try clicking the button again, or email us directly at contact@aalamine.com." 
        : "Nous rencontrons des problèmes de réseau. Veuillez cliquer à nouveau sur le bouton ou nous envoyer un e-mail directement à contact@aalamine.com.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="animate-fadeIn pt-20 bg-gray-50 dark:bg-slate-950 min-h-screen">
      <div className="bg-alamine-900 h-80 w-full absolute top-0 left-0 z-0">
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10 pt-10">
        <div className="text-center text-white mb-12">
          <h1 className="text-4xl font-bold mb-4">{TEXTS[lang]['contact.title']}</h1>
          <p className="text-xl opacity-90">{TEXTS[lang]['contact.desc']}</p>
        </div>

        <div className="max-w-5xl mx-auto bg-white dark:bg-slate-900 rounded-sm shadow-2xl overflow-hidden flex flex-col md:flex-row">
          {/* Sidebar */}
          <div className="md:w-5/12 p-10 bg-alamine-800 text-white">
             <h3 className="text-2xl font-bold mb-8 border-b border-alamine-600 pb-4">{TEXTS[lang]['contact.get_in_touch']}</h3>
             <div className="space-y-8">
                <div className="flex gap-4">
                   <div className="w-10 h-10 bg-alamine-700 rounded-sm flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                   </div>
                   <div>
                      <h5 className="font-bold text-energy-400 mb-1">{TEXTS[lang]['contact.office.us']}</h5>
                      <p className="text-slate-300 text-sm">{TEXTS[lang]['contact.office.us.addr']}</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="w-10 h-10 bg-alamine-700 rounded-sm flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                   </div>
                   <div>
                      <h5 className="font-bold text-energy-400 mb-1">{TEXTS[lang]['contact.office.gn']}</h5>
                      <p className="text-slate-300 text-sm">{TEXTS[lang]['contact.office.gn.addr']}</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="w-10 h-10 bg-alamine-700 rounded-sm flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                   </div>
                   <div>
                      <h5 className="font-bold text-energy-400 mb-1">{TEXTS[lang]['contact.email']}</h5>
                      <p className="text-slate-300 text-sm">contact@aalamine.com</p>
                   </div>
                </div>
             </div>
             <div className="mt-12 p-4 bg-alamine-900/50 rounded-sm border border-alamine-700">
               <p className="text-xs opacity-80 italic leading-relaxed">
                 {TEXTS[lang]['contact.response_time']}
               </p>
             </div>
          </div>
          
          {/* Form Content */}
          <div className="md:w-7/12 p-10">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-fadeIn">
                <div className="w-20 h-20 bg-energy-100 text-energy-600 rounded-full flex items-center justify-center shadow-inner">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">{TEXTS[lang]['contact.sent.title']}</h3>
                  <p className="text-slate-600 dark:text-slate-300 text-lg">
                      {TEXTS[lang]['contact.success']}
                  </p>
                  <p className="mt-4 text-sm font-medium text-energy-600 dark:text-energy-400 px-6 py-2 bg-energy-50 dark:bg-energy-950/30 rounded-full inline-block">
                      {lang === Language.EN 
                        ? "Check your inbox for a confirmation copy." 
                        : "Vérifiez votre boîte de réception pour une copie de confirmation."}
                  </p>
                </div>
                <Button onClick={() => setIsSubmitted(false)} variant="outline">{TEXTS[lang]['contact.sent.another']}</Button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <input 
                  type="text" 
                  name="honeypot" 
                  className="hidden" 
                  value={formState.honeypot} 
                  onChange={e => setFormState({...formState, honeypot: e.target.value})} 
                  tabIndex={-1} 
                  autoComplete="off" 
                />

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{TEXTS[lang]['contact.form.name']}</label>
                    <input 
                      required
                      type="text" 
                      value={formState.name}
                      maxLength={100}
                      onChange={e => setFormState({...formState, name: e.target.value})}
                      className="w-full p-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-sm focus:border-energy-500 focus:ring-1 focus:ring-energy-500 outline-none transition-all placeholder:text-slate-400" 
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{TEXTS[lang]['contact.form.email']}</label>
                    <input 
                      required
                      type="email" 
                      value={formState.email}
                      maxLength={150}
                      onChange={e => setFormState({...formState, email: e.target.value})}
                      className="w-full p-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-sm focus:border-energy-500 focus:ring-1 focus:ring-energy-500 outline-none transition-all placeholder:text-slate-400" 
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                   <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                        {lang === Language.EN ? "Phone (Optional)" : "Tél. (Optionnel)"}
                    </label>
                    <input 
                      type="tel" 
                      value={formState.phone}
                      maxLength={25}
                      onChange={e => setFormState({...formState, phone: e.target.value})}
                      className="w-full p-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-sm focus:border-energy-500 focus:ring-1 focus:ring-energy-500 outline-none transition-all placeholder:text-slate-400" 
                      placeholder="+1..."
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{TEXTS[lang]['contact.form.subject']}</label>
                    <select 
                       required
                       className="w-full p-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-sm focus:border-energy-500 focus:ring-1 focus:ring-energy-500 outline-none transition-all"
                       value={formState.subject}
                       onChange={e => setFormState({...formState, subject: e.target.value})}
                    >
                        <option value="">{TEXTS[lang]['contact.form.select']}</option>
                        <option value="Workplace">{TEXTS[lang]['contact.form.opt.workplace']}</option>
                        <option value="IT">{TEXTS[lang]['contact.form.opt.it']}</option>
                        <option value="Energy">{TEXTS[lang]['contact.form.opt.energy']}</option>
                        <option value="Other">{TEXTS[lang]['contact.form.opt.other']}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{TEXTS[lang]['contact.form.message']}</label>
                  <textarea 
                    required
                    rows={5} 
                    maxLength={2500}
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                    className="w-full p-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-sm focus:border-energy-500 focus:ring-1 focus:ring-energy-500 outline-none transition-all placeholder:text-slate-400"
                    placeholder={lang === Language.EN ? "How can we help you?" : "Comment pouvons-nous vous aider ?"}
                  ></textarea>
                </div>
                
                {error && (
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 text-sm rounded-sm border border-red-100 dark:border-red-900/50 flex flex-col gap-3">
                        <span className="font-medium">{error}</span>
                        <a 
                          href={`mailto:contact@aalamine.com?subject=${encodeURIComponent(formState.subject || 'Website Inquiry')}&body=${encodeURIComponent(formState.message)}`}
                          className="text-xs font-bold uppercase tracking-wider text-red-800 dark:text-red-300 underline"
                        >
                          {lang === Language.EN ? "Send direct email instead" : "Envoyer un e-mail direct à la place"}
                        </a>
                    </div>
                )}

                <div className="flex flex-col sm:flex-row items-center gap-6 pt-2">
                   <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/80 rounded-sm border border-slate-200 dark:border-slate-700 w-full sm:w-auto">
                      <input 
                        type="checkbox" 
                        id="captcha" 
                        className="w-5 h-5 rounded border-slate-300 text-energy-600 focus:ring-energy-500 cursor-pointer"
                        checked={formState.captcha}
                        onChange={e => setFormState({...formState, captcha: e.target.checked})}
                      />
                      <label htmlFor="captcha" className="text-xs font-bold text-slate-500 dark:text-slate-400 cursor-pointer select-none uppercase tracking-widest">
                        {TEXTS[lang]['contact.form.captcha']}
                      </label>
                   </div>

                   <Button 
                       type="submit" 
                       className={`w-full sm:flex-1 py-4 text-base shadow-xl transition-all ${isSubmitting ? 'scale-[0.98]' : 'hover:scale-[1.01]'}`}
                       disabled={isSubmitting}
                       variant="secondary"
                   >
                     {isSubmitting 
                       ? (
                         <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            {lang === Language.EN ? "Sending..." : "Envoi en cours..."}
                         </>
                       ) 
                       : TEXTS[lang]['contact.form.submit']
                     }
                   </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined' && navigator.language) {
      const browserLang = navigator.language.split('-')[0];
      return browserLang === 'fr' ? Language.FR : Language.EN;
    }
    return Language.EN;
  });

  const [theme, setTheme] = useState<Theme>(Theme.LIGHT);
  const [currentPage, setCurrentPage] = useState<PageRoute>(PageRoute.HOME);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') as Theme;
    if (storedTheme) {
      setTheme(storedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme(Theme.DARK);
    }

    const hash = window.location.hash.replace('#', '') as PageRoute;
    if (Object.values(PageRoute).includes(hash)) {
      setCurrentPage(hash);
    }
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === Theme.DARK) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageRoute;
      if (Object.values(PageRoute).includes(hash)) {
        setCurrentPage(hash);
      } else {
        setCurrentPage(PageRoute.HOME);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === Theme.LIGHT ? Theme.DARK : Theme.LIGHT);
  };

  const renderPage = () => {
    switch (currentPage) {
      case PageRoute.WHO_WE_ARE: return <AboutPage lang={lang} />;
      case PageRoute.WHAT_WE_DO: return <ServicesPage lang={lang} />;
      case PageRoute.CONTACT: return <ContactPage lang={lang} />;
      case PageRoute.HOME:
      default: return <HomePage lang={lang} navigate={handleNavigate} />;
    }
  };

  return (
    <Layout 
      currentPage={currentPage} 
      onNavigate={handleNavigate} 
      lang={lang} 
      setLang={setLang}
      theme={theme}
      toggleTheme={toggleTheme}
    >
      {renderPage()}
    </Layout>
  );
}

export default App;