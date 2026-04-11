import React, { useEffect, useState, useRef } from 'react';
import { Language, PageRoute } from '../types';
import { CONTACT_INFO } from '../data';
import { trackEvent } from '../utils/analytics';

interface WhatsAppWidgetProps {
  lang: Language;
  currentPage: PageRoute;
}

type MessageSender = 'agent' | 'user';

interface ChatMessage {
  id: string;
  text: string;
  sender: MessageSender;
  timestamp: Date;
}

export const WhatsAppWidget: React.FC<WhatsAppWidgetProps> = ({ lang, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasBadge, setHasBadge] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [step, setStep] = useState<'greeting' | 'topic' | 'details' | 'contact' | 'ready'>('greeting');
  
  // User Input State
  const [topic, setTopic] = useState('');
  const [details, setDetails] = useState('');
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Check for saved user info
    const savedName = localStorage.getItem('wa_name');
    const savedEmail = localStorage.getItem('wa_email');
    const badgeSeen = localStorage.getItem('wa_badge_seen');
    
    if (savedName || savedEmail) {
      setUserInfo({ 
        name: savedName || '', 
        email: savedEmail || '' 
      });
    }
    
    if (badgeSeen === 'true') setHasBadge(false);
  }, []);

  // Reset chat when opened if it was empty/closed for a long time? 
  // For now, let's keep it simple: unique session per page load, or persist?
  // Let's persist basic state but reset conversation flow on open if empty.

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      startConversation();
    }
  }, [isOpen]);

  const addMessage = (text: string, sender: MessageSender) => {
    setMessages(prev => [...prev, {
      id: Math.random().toString(36).slice(2, 11),
      text,
      sender,
      timestamp: new Date()
    }]);
  };

  const simulateAgentType = async (text: string, delay = 1000) => {
    setIsTyping(true);
    await new Promise(r => setTimeout(r, delay));
    setIsTyping(false);
    addMessage(text, 'agent');
  };

  const getGreetingByPage = () => {
    // English Greetings
    if (lang === Language.EN) {
        switch (currentPage) {
            case PageRoute.PRICING: return "Hi there! I see you're looking at our pricing. Need a custom quote?";
            case PageRoute.CONTACT: return "Hello! Ready to get in touch? We reply fastest on WhatsApp.";
            case PageRoute.CAREERS: return "Hi! Interested in joining the team? I can help guide you.";
            case PageRoute.WHAT_WE_DO: return "Exploring our services? Let me know what specific solution you need.";
            default: return "Hello! 👋 Welcome to Alamine. How can I help you accelerate your business today?";
        }
    }
    // French Greetings
    switch (currentPage) {
        case PageRoute.PRICING: return "Bonjour ! Je vois que vous regardez nos tarifs. Besoin d'un devis personnalisé ?";
        case PageRoute.CONTACT: return "Bonjour ! Prêt à nous contacter ? Nous répondons plus vite sur WhatsApp.";
        case PageRoute.CAREERS: return "Salut ! Intéressé par rejoindre l'équipe ? Je peux vous guider.";
        case PageRoute.WHAT_WE_DO: return "Vous explorez nos services ? Dites-moi de quelle solution spécifique vous avez besoin.";
        default: return "Bonjour ! 👋 Bienvenue chez Alamine. Comment puis-je vous aider à accélérer votre entreprise aujourd'hui ?";
    }
  };

  const startConversation = async () => {
    await simulateAgentType(getGreetingByPage(), 600);
    setStep('topic');
  };

  const handleTopicSelect = (selectedTopic: string) => {
    setTopic(selectedTopic);
    addMessage(selectedTopic, 'user');
    setStep('details');
    handleDetailsRequest();
  };

  const handleDetailsRequest = async () => {
    const msg = lang === Language.EN 
        ? "Great. Could you share a few details about what you need?" 
        : "Super. Pourriez-vous partager quelques détails sur ce dont vous avez besoin ?";
    await simulateAgentType(msg, 800);
  };

  const handleDetailsSubmit = (text: string) => {
    setDetails(text);
    addMessage(text, 'user');
    
    // If we already have name/email, skip to ready
    if (userInfo.name || userInfo.email) {
        setStep('ready');
        finishConversation();
    } else {
        setStep('contact');
        askForContact();
    }
  };

  const askForContact = async () => {
    const msg = lang === Language.EN
        ? "Just one last thing - what's your name so we know who we're chatting with?" // Soft ask
        : "Juste une dernière chose - quel est votre nom pour que nous sachions avec qui nous discutons ?";
    await simulateAgentType(msg, 800);
  };

  const handleContactSubmit = (name: string, email: string) => {
    setUserInfo({ name, email });
    localStorage.setItem('wa_name', name);
    localStorage.setItem('wa_email', email);
    
    const displayText = [name, email ? `(${email})` : ''].filter(Boolean).join(' ');
    addMessage(displayText, 'user');
    
    setStep('ready');
    finishConversation(name);
  };

  const finishConversation = async (name?: string) => {
    const userName = name || userInfo.name || 'Friend';
    const msg = lang === Language.EN
        ? `Thanks ${userName}! Click the button below to continue this chat on WhatsApp directly with our team.`
        : `Merci ${userName} ! Cliquez sur le bouton ci-dessous pour continuer cette discussion sur WhatsApp directement avec notre équipe.`;
    await simulateAgentType(msg, 800);
  };

  const openWhatsApp = () => {
    const phone = CONTACT_INFO.us.whatsapp;
    
    // Construct the final message
    const intro = lang === Language.EN ? "Hi Alamine Team," : "Bonjour l'équipe Alamine,";
    const contextLine = `Context: ${currentPage}`; // Internal context
    const topicLine = topic ? `Topic: ${topic}` : '';
    const detailsLine = details ? `Details: ${details}` : '';
    const userLine = userInfo.name
      ? [
          `From: ${userInfo.name}`,
          userInfo.email ? `<${userInfo.email}>` : '',
        ].filter(Boolean).join(' ')
      : '';
    
    const finalMessage = [intro, topicLine, detailsLine, userLine, `(${contextLine})`].filter(Boolean).join('\n\n');
    
    const encodedMessage = encodeURIComponent(finalMessage);
    const url = `https://wa.me/${phone}?text=${encodedMessage}`;

    trackEvent('whatsapp_open', { language: lang, page: currentPage, topic: topic || 'none' });
    
    window.open(url, '_blank', 'noopener,noreferrer');
    
    setIsOpen(false);
    setHasBadge(false);
    localStorage.setItem('wa_badge_seen', 'true');
  };

  // --- Render Helpers ---

  const topicOptions = {
    [Language.EN]: ["💼 Sales Inquiry", "🛠️ Technical Support", "⚡ Energy Solutions", "💬 General Question"],
    [Language.FR]: ["💼 Demande de vente", "🛠️ Support technique", "⚡ Solutions énergétiques", "💬 Question générale"]
  };

  const UI_TEXT = {
    [Language.EN]: {
        agentName: "Alamine Support",
        online: "Online",
        inputPlaceholder: "Type your message...",
        send: "Send",
        startChat: "Start WhatsApp Chat",
        skip: "Skip",
        poweredBy: "Powered by Alamine"
    },
    [Language.FR]: {
        agentName: "Support Alamine",
        online: "En ligne",
        inputPlaceholder: "Tapez votre message...",
        send: "Envoyer",
        startChat: "Ouvrir WhatsApp",
        skip: "Passer",
        poweredBy: "Propulsé par Alamine"
    }
  };

  const t = UI_TEXT[lang];

  if (!hasBadge && !isOpen) {
     // Optional: logic to hide completely if needed, but usually we keep the button.
  }

  return (
    <>
      {/* Chat Window — only mounted when open, so it never blocks touches when closed */}
      {isOpen && (
        <div
          className="fixed bottom-28 right-4 sm:right-6 z-50 font-sans animate-fadeIn"
        >
          <div
            className="
              bg-white dark:bg-slate-900
              w-[90vw] sm:w-96 h-[500px] sm:h-[600px] max-h-[80vh]
              rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-800
              flex flex-col overflow-hidden
            "
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-alamine-900 to-slate-900 p-4 shrink-0 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1">
                     <img src="/whatsapp_logo.svg" alt="WA" className="w-full h-full" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">{t.agentName}</h3>
                  <p className="text-white/60 text-xs">{t.online}</p>
                </div>
              </div>
              <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="text-white/80 hover:text-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
              >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-slate-50 dark:bg-slate-800/50 space-y-4">
               {messages.map((msg) => (
                 <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                   <div
                      className={`
                          max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm
                          ${msg.sender === 'user'
                              ? 'bg-green-600 text-white rounded-br-none'
                              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-100 dark:border-slate-700'}
                      `}
                   >
                      {msg.text}
                   </div>
                 </div>
               ))}

               {isTyping && (
                 <div className="flex justify-start">
                   <div className="bg-white dark:bg-slate-800 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-1">
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0ms]"></span>
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:150ms]"></span>
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:300ms]"></span>
                   </div>
                 </div>
               )}
               <div ref={messagesEndRef} />
            </div>

            {/* Interaction Area */}
            <div className="bg-white dark:bg-slate-900 p-4 border-t border-slate-100 dark:border-slate-800 shrink-0">

               {/* Step 1: Topics */}
               {step === 'topic' && !isTyping && (
                  <div className="grid grid-cols-1 gap-2 animate-fadeIn">
                      {topicOptions[lang].map((opt) => (
                          <button
                              key={opt}
                              onClick={() => handleTopicSelect(opt)}
                              className="text-left text-sm p-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-green-50 dark:hover:bg-slate-700 hover:border-green-500 border border-transparent transition-all duration-200 text-slate-700 dark:text-slate-300 font-medium"
                          >
                              {opt}
                          </button>
                      ))}
                  </div>
               )}

               {/* Step 2: Details */}
               {step === 'details' && !isTyping && (
                   <form
                      onSubmit={(e) => {
                          e.preventDefault();
                          const val = (e.target as any).elements.details.value;
                          if (val.trim()) handleDetailsSubmit(val);
                      }}
                      className="flex flex-col gap-2 animate-fadeIn"
                  >
                      <textarea
                          name="details"
                          placeholder={t.inputPlaceholder}
                          className="w-full text-sm p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                          rows={2}
                          autoFocus
                      />
                      <button type="submit" className="bg-green-600 text-white py-3 min-h-[44px] rounded-xl text-sm font-semibold hover:bg-green-700 transition-colors">
                          {t.send}
                      </button>
                   </form>
               )}

               {/* Step 3: Contact (Optional) */}
               {step === 'contact' && !isTyping && (
                   <form
                      onSubmit={(e) => {
                          e.preventDefault();
                          const formData = new FormData(e.target as HTMLFormElement);
                          handleContactSubmit(formData.get('name') as string, formData.get('email') as string);
                      }}
                      className="flex flex-col gap-3 animate-fadeIn"
                  >
                      <input
                          name="name"
                          placeholder={lang === Language.EN ? "Your Name" : "Votre Nom"}
                          className="w-full text-sm p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-green-500"
                          required
                          autoFocus
                      />
                      <input
                          name="email"
                          type="email"
                          placeholder="Email (optional)"
                          className="w-full text-sm p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                      <div className="flex gap-2">
                          <button type="submit" className="flex-1 bg-green-600 text-white py-2 rounded-xl text-sm font-semibold hover:bg-green-700 transition-colors">
                              {t.send}
                          </button>
                          <button
                              type="button"
                              onClick={() => handleContactSubmit('Guest', '')}
                              className="px-4 py-3 min-h-[44px] text-slate-500 text-xs hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl"
                          >
                              {t.skip}
                          </button>
                      </div>
                   </form>
               )}

               {/* Step 4: Ready CTA */}
               {step === 'ready' && !isTyping && (
                   <div className="animate-fadeIn">
                       <button
                          onClick={openWhatsApp}
                          className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-green-500/30 transition-all flex items-center justify-center gap-2 group"
                       >
                          <svg className="w-5 h-5 fill-white" viewBox="0 0 16 16">
                             <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
                          </svg>
                          {t.startChat}
                          <span className="group-hover:translate-x-1 transition-transform">→</span>
                       </button>
                   </div>
               )}

               {/* Footer */}
               <div className="text-center mt-3">
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest">{t.poweredBy}</p>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* FAB Toggle — standalone fixed element, only 64x64px, blocks nothing else */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setHasBadge(false);
          localStorage.setItem('wa_badge_seen', 'true');
        }}
        aria-label={isOpen ? 'Close chat' : 'Open WhatsApp chat'}
        className={`
          fixed bottom-6 right-6 z-50
          w-16 h-16 rounded-full
          flex items-center justify-center
          shadow-2xl transition-all duration-300
          ${isOpen ? 'bg-slate-800 rotate-90 scale-90' : 'bg-[#25D366] hover:bg-[#20bd5a] hover:scale-110'}
        `}
      >
        {isOpen ? (
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
           <>
             <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20 duration-1000"></span>
             <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 16 16">
                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
             </svg>
             {hasBadge && (
               <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">1</span>
             )}
           </>
        )}
      </button>
    </>
  );
};
