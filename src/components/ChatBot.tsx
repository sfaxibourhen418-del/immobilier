import { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, MessageCircle } from 'lucide-react';
import { useApp } from '@/store';

interface ChatMsg {
  fromMe: boolean;
  text: string;
}

const suggestions = [
  'Trouver un logement à Marrakech',
  'Comment réserver ?',
  'Quels modes de paiement ?',
];

function botReply(q: string): string {
  const t = q.toLowerCase();
  if (t.includes('marrakech'))
    return 'Nous avons 3 biens à Marrakech, dont une villa avec piscine à 320 DT/nuit. Souhaitez-vous voir les détails ?';
  if (t.includes('réserv') || t.includes('reserve'))
    return 'Pour réserver, ouvrez un bien, sélectionnez vos dates dans le calendrier (les dates en or sont vos choix), puis cliquez sur "Réserver".';
  if (t.includes('paiement') || t.includes('payer'))
    return 'Nous acceptons Visa, MasterCard, PayPal, Apple Pay et Google Pay. Le paiement est sécurisé par chiffrement SSL.';
  if (t.includes('annul'))
    return 'Vous pouvez annuler gratuitement jusqu\'à 48h avant votre arrivée depuis la section "Mes réservations".';
  if (t.includes('bonjour') || t.includes('salut') || t.includes('hello'))
    return 'Bonjour ! Je suis l\'assistant Estate. Comment puis-je vous aider à trouver votre logement idéal ?';
  return 'Je peux vous aider à trouver un logement, comprendre la réservation ou le paiement. Posez-moi votre question !';
}

export default function ChatBot() {
  const { chatbotOpen, setChatbotOpen, t, lang } = useApp();
  const [messages, setMessages] = useState<ChatMsg[]>([
    { fromMe: false, text: 'Bonjour ! Je suis l\'assistant IA Estate. Comment puis-je vous aider aujourd\'hui ?' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { fromMe: true, text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { fromMe: false, text: botReply(text) }]);
    }, 900);
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setChatbotOpen(!chatbotOpen)}
        className={`fixed bottom-20 lg:bottom-6 ${lang === 'ar' ? 'left-4 lg:left-6' : 'right-4 lg:right-6'} z-50 h-14 w-14 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 shadow-float grid place-items-center transition-all hover:scale-110 active:scale-95 ${
          chatbotOpen ? 'rotate-90' : ''
        }`}
        aria-label="Assistant IA"
      >
        {chatbotOpen ? (
          <X className="h-6 w-6 text-navy-900" />
        ) : (
          <Sparkles className="h-6 w-6 text-navy-900" />
        )}
        {!chatbotOpen && (
          <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-danger border-2 border-white" />
        )}
      </button>

      {/* Chat window */}
      {chatbotOpen && (
        <div className={`fixed bottom-36 lg:bottom-24 ${lang === 'ar' ? 'left-4 lg:left-6' : 'right-4 lg:right-6'} z-50 w-[calc(100vw-2rem)] max-w-sm animate-slide-up`}>
          <div className="card overflow-hidden flex flex-col h-[28rem]">
            {/* Header */}
            <div className="bg-navy-800 text-white px-4 py-3 flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-gold-400 grid place-items-center">
                <Sparkles className="h-5 w-5 text-navy-900" />
              </div>
              <div>
                <p className="font-display font-bold text-sm">Assistant IA</p>
                <p className="text-xs text-gold-300 flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-success" />
                  En ligne
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-navy-50/50">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.fromMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                      m.fromMe
                        ? 'bg-gold-400 text-navy-900 rounded-br-sm'
                        : 'bg-white text-navy-700 shadow-soft rounded-bl-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-soft flex gap-1">
                    <span className="h-2 w-2 rounded-full bg-navy-300 animate-bounce" />
                    <span className="h-2 w-2 rounded-full bg-navy-300 animate-bounce [animation-delay:0.15s]" />
                    <span className="h-2 w-2 rounded-full bg-navy-300 animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Suggestions */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="chip bg-white border border-navy-200 text-navy-600 hover:border-gold-400 hover:text-gold-700"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-navy-100 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send(input)}
                placeholder="Écrivez votre message…"
                className="input py-2.5 text-sm"
              />
              <button
                onClick={() => send(input)}
                className="btn-gold px-4 py-2.5 shrink-0"
                aria-label="Envoyer"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}