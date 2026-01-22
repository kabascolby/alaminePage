import React, { useEffect, useState } from 'react';
import { Language } from '../types';
import { CONTACT_INFO } from '../data';

interface WhatsAppWidgetProps {
  lang: Language;
}

export const WhatsAppWidget: React.FC<WhatsAppWidgetProps> = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [topic, setTopic] = useState<'sales' | 'support' | 'general'>('sales');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [hasBadge, setHasBadge] = useState(true);

  const messages = {
    [Language.EN]: {
      greeting: "Hello! 👋",
      subtitle: "Need help? Chat with us on WhatsApp",
      placeholderMessage: "Hello! I'm interested in learning more about Alamine's services.",
      sales: "💼 Sales Inquiry",
      support: "🛠️ Technical Support",
      general: "💬 General Question",
      startChat: "Start Chat",
      topicLabel: "Topic",
      nameLabel: "Name (optional)",
      emailLabel: "Email (optional)",
      detailsLabel: "How can we help?",
      detailsPlaceholder: "Share a bit about your need (project, timeline, location)...",
      send: "Send on WhatsApp"
    },
    [Language.FR]: {
      greeting: "Bonjour! 👋",
      subtitle: "Besoin d'aide? Chattez avec nous sur WhatsApp",
      placeholderMessage: "Bonjour! Je souhaite en savoir plus sur les services d'Alamine.",
      sales: "💼 Demande de vente",
      support: "🛠️ Support technique",
      general: "💬 Question générale",
      startChat: "Démarrer le chat",
      topicLabel: "Sujet",
      nameLabel: "Nom (optionnel)",
      emailLabel: "Email (optionnel)",
      detailsLabel: "Comment pouvons-nous aider ?",
      detailsPlaceholder: "Partagez votre besoin (projet, échéance, localisation)...",
      send: "Envoyer sur WhatsApp"
    }
  };

  const quickMessages = {
    [Language.EN]: [
      "💼 I'm interested in your IT services",
      "⚡ Tell me about your energy solutions",
      "🏢 Workplace solutions inquiry",
      "📞 Request a consultation"
    ],
    [Language.FR]: [
      "💼 Je suis intéressé par vos services IT",
      "⚡ Parlez-moi de vos solutions énergétiques",
      "🏢 Demande de solutions pour l'espace de travail",
      "📞 Demander une consultation"
    ]
  };

  const openWhatsApp = (message: string) => {
    const phone = CONTACT_INFO.us.whatsapp;
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${phone}?text=${encodedMessage}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
    markBadgeSeen();
  };

  useEffect(() => {
    const savedName = localStorage.getItem('wa_name');
    const savedEmail = localStorage.getItem('wa_email');
    const badgeSeen = localStorage.getItem('wa_badge_seen');
    if (savedName) setName(savedName);
    if (savedEmail) setEmail(savedEmail);
    if (badgeSeen === 'true') setHasBadge(false);
  }, []);

  useEffect(() => {
    if (name) localStorage.setItem('wa_name', name);
    if (email) localStorage.setItem('wa_email', email);
  }, [name, email]);

  const markBadgeSeen = () => {
    setHasBadge(false);
    localStorage.setItem('wa_badge_seen', 'true');
  };

  const sendCustom = () => {
    const topicLabel = messages[lang][topic];
    const intro = messages[lang].placeholderMessage;
    const detailText = details || messages[lang].placeholderMessage;
    const contactLine = [name && `Name: ${name}`, email && `Email: ${email}`].filter(Boolean).join(' | ');
    const composed = `${intro}\nTopic: ${topicLabel}\n${contactLine ? contactLine + '\n' : ''}Details: ${detailText}`;
    openWhatsApp(composed);
  };

  const callUs = () => {
    const tel = CONTACT_INFO.us.phone.replace(/[^\d+]/g, '');
    window.location.href = `tel:${tel}`;
    markBadgeSeen();
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
        {/* Chat Window */}
        {isOpen && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-80 sm:w-96 overflow-hidden animate-slideUp border border-gray-200 dark:border-slate-700">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg p-1">
                  <img 
                    src="/whatsapp_logo.svg" 
                    alt="WhatsApp" 
                    className="w-full h-full"
                  />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Alamine</h3>
                  <p className="text-green-100 text-xs flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-200 rounded-full animate-pulse"></span>
                    Online · {CONTACT_INFO.us.hours}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-1.5 rounded-full transition-colors"
                aria-label="Close chat"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-4 max-h-96 overflow-y-auto bg-gray-50 dark:bg-slate-950">
              <div className="bg-white dark:bg-slate-800 rounded-lg p-3 shadow-sm mb-4">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {messages[lang].greeting}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {messages[lang].subtitle}
                </p>
              </div>

              {/* Quick Messages */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">
                  {lang === Language.EN ? 'Quick Messages' : 'Messages rapides'}
                </p>
                {quickMessages[lang].map((msg, idx) => (
                  <button
                    key={idx}
                    onClick={() => openWhatsApp(msg)}
                    className="w-full text-left bg-white dark:bg-slate-800 hover:bg-green-50 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg p-3 text-sm text-gray-700 dark:text-gray-300 transition-all duration-200 hover:border-green-500 hover:shadow-md active:scale-98"
                  >
                    {msg}
                  </button>
                ))}
                <button
                  onClick={callUs}
                  className="w-full text-left bg-white dark:bg-slate-800 hover:bg-green-50 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg p-3 text-sm text-gray-700 dark:text-gray-300 transition-all duration-200 hover:border-green-500 hover:shadow-md active:scale-98 flex items-center justify-between"
                >
                  <span>{lang === Language.EN ? '📞 Call us now' : '📞 Appelez-nous'}</span>
                  <span className="font-semibold text-green-600 dark:text-green-400">{CONTACT_INFO.us.phone}</span>
                </button>
              </div>

              {/* Custom Form */}
              <div className="mt-4 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">{messages[lang].topicLabel}</label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value as 'sales' | 'support' | 'general')}
                      className="w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none text-gray-700 dark:text-gray-200"
                    >
                      <option value="sales">{messages[lang].sales}</option>
                      <option value="support">{messages[lang].support}</option>
                      <option value="general">{messages[lang].general}</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">{messages[lang].nameLabel}</label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none text-gray-700 dark:text-gray-200"
                      placeholder={messages[lang].nameLabel}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">{messages[lang].emailLabel}</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none text-gray-700 dark:text-gray-200"
                    placeholder="name@email.com"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">{messages[lang].detailsLabel}</label>
                  <textarea
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    rows={3}
                    className="w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none text-gray-700 dark:text-gray-200"
                    placeholder={messages[lang].detailsPlaceholder}
                  />
                </div>

                <button
                  onClick={sendCustom}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl active:scale-98 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  disabled={!details.trim() && !name.trim() && !email.trim()}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-9.746 9.798c0 2.693.89 5.256 2.546 7.386L2.257 22.7l2.792-.898A9.875 9.875 0 0012.25 23.95c5.437 0 9.986-4.422 10.237-9.91.013-.237.019-.474.019-.711a9.868 9.868 0 00-9.747-9.81" />
                  </svg>
                  {messages[lang].send}
                </button>
              </div>

              <p className="text-center text-xs text-gray-500 dark:text-gray-500 mt-3">
                {lang === Language.EN ? 'Response time: 2 hours during business hours' : 'Temps de réponse: 2h pendant les heures ouvrables'}
              </p>
            </div>
          </div>
        )}

        {/* Main Button */}
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            markBadgeSeen();
          }}
          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-full p-4 shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-110 active:scale-95 group relative"
          aria-label="Open WhatsApp Chat"
        >
          {/* Notification Badge */}
          {!isOpen && hasBadge && (
            <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold animate-bounce">
              1
            </span>
          )}
          
          {/* Icon */}
          {isOpen ? (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-9.746 9.798c0 2.693.89 5.256 2.546 7.386L2.257 22.7l2.792-.898A9.875 9.875 0 0012.25 23.95c5.437 0 9.986-4.422 10.237-9.91.013-.237.019-.474.019-.711a9.868 9.868 0 00-9.747-9.81" />
            </svg>
          )}

          {/* Pulse Ring */}
          {!isOpen && (
            <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20"></span>
          )}
        </button>
      </div>

      {/* CSS Animation */}
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        .active\:scale-98:active {
          transform: scale(0.98);
        }
      `}</style>
    </>
  );
};
