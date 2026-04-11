import React, { useState } from 'react';
import { Language } from '../types';
import { TEXTS } from '../constants';
import { Button } from './Button';

interface ContactFormProps {
  lang: Language;
}

const resolveContactApiUrl = (rawUrl?: string) => {
  if (!rawUrl || !rawUrl.trim()) {
    return '/api/contact';
  }

  const trimmed = rawUrl.trim();

  if (!/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const normalized = trimmed.replace(/\/+$/, '');
  if (normalized.endsWith('/create-lead') || normalized.endsWith('/api/contact')) {
    return normalized;
  }

  return `${normalized}/create-lead`;
};

const CONTACT_API_URL = resolveContactApiUrl(import.meta.env.VITE_CONTACT_API_URL);

export const ContactForm: React.FC<ContactFormProps> = ({ lang }) => {
  const [formState, setFormState] = useState({ 
    name: '', 
    email: '', 
    phone: '',
    subject: '', 
    message: '', 
    captcha: false, 
    honeypot: '' 
  });
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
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
    setAttemptedSubmit(true);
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
      setError(lang === Language.EN ? "Please select a service interest from the dropdown." : "Veuillez sélectionner un service d'intérêt dans la liste déroulante.");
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
      const response = await fetch(CONTACT_API_URL, {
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
            lang,
        })
      });

      if (!response.ok) {
        throw new Error(`Email service unavailable: ${response.status}`);
      }

      await response.json();
      setIsSubmitted(true);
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

  if (isSubmitted) {
    return (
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
    );
  }

  return (
    <form className="space-y-5 md:space-y-6" onSubmit={handleSubmit}>
      <input 
        type="text" 
        name="honeypot" 
        data-testid="honeypot"
        className="hidden" 
        value={formState.honeypot} 
        onChange={e => setFormState({...formState, honeypot: e.target.value})} 
        tabIndex={-1} 
        autoComplete="off" 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5 md:mb-2">{TEXTS[lang]['contact.form.name']}</label>
          <input 
            type="text" 
            value={formState.name}
            maxLength={100}
            onChange={e => setFormState({...formState, name: e.target.value})}
            className="w-full p-3 md:p-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg focus:border-energy-500 focus:ring-1 focus:ring-energy-500 outline-none transition-all placeholder:text-slate-400 text-base" 
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5 md:mb-2">{TEXTS[lang]['contact.form.email']}</label>
          <input 
            type="email" 
            value={formState.email}
            maxLength={150}
            onChange={e => setFormState({...formState, email: e.target.value})}
            className="w-full p-3 md:p-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg focus:border-energy-500 focus:ring-1 focus:ring-energy-500 outline-none transition-all placeholder:text-slate-400 text-base" 
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
         <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5 md:mb-2">
              {lang === Language.EN ? "Phone (Optional)" : "Tél. (Optionnel)"}
          </label>
          <input 
            type="tel" 
            value={formState.phone}
            maxLength={25}
            onChange={e => setFormState({...formState, phone: e.target.value})}
            className="w-full p-3 md:p-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg focus:border-energy-500 focus:ring-1 focus:ring-energy-500 outline-none transition-all placeholder:text-slate-400 text-base" 
            placeholder="+1..."
          />
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5 md:mb-2">{TEXTS[lang]['contact.form.subject']}</label>
          <select 
             className={`w-full p-3 md:p-3.5 bg-slate-50 dark:bg-slate-800/50 border rounded-lg focus:border-energy-500 focus:ring-1 focus:ring-energy-500 outline-none transition-all text-base ${attemptedSubmit && !formState.subject ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700'}`}
             value={formState.subject}
             onChange={e => setFormState({...formState, subject: e.target.value})}
             aria-invalid={attemptedSubmit && !formState.subject}
          >
              <option value="" disabled>{TEXTS[lang]['contact.form.select']}</option>
              <option value="Workplace">{TEXTS[lang]['contact.form.opt.workplace']}</option>
              <option value="IT">{TEXTS[lang]['contact.form.opt.it']}</option>
              <option value="Energy">{TEXTS[lang]['contact.form.opt.energy']}</option>
              <option value="Other">{TEXTS[lang]['contact.form.opt.other']}</option>
          </select>
          {attemptedSubmit && !formState.subject && (
            <p className="mt-2 text-xs font-semibold text-red-600 dark:text-red-400">
              {lang === Language.EN ? 'Please choose a service before submitting.' : 'Veuillez choisir un service avant de soumettre.'}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5 md:mb-2">{TEXTS[lang]['contact.form.message']}</label>
        <textarea 
          rows={4} 
          maxLength={2500}
          value={formState.message}
          onChange={e => setFormState({...formState, message: e.target.value})}
          className="w-full p-3 md:p-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg focus:border-energy-500 focus:ring-1 focus:ring-energy-500 outline-none transition-all placeholder:text-slate-400 text-base"
          placeholder={lang === Language.EN ? "How can we help you?" : "Comment pouvons-nous vous aider ?"}
        ></textarea>
      </div>
      
      {error && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 text-sm rounded-lg border border-red-100 dark:border-red-900/50 flex flex-col gap-3">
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
         <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/80 rounded-lg border border-slate-200 dark:border-slate-700 w-full sm:w-auto">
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
  );
};
