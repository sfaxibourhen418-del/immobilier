import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile, Phone, Video, MoreVertical } from 'lucide-react';
import { useApp } from '@/store';
import type { Conversation, Message } from '@/types';

export default function ChatWidget({
  conversation,
  onSend,
}: {
  conversation: Conversation;
  onSend?: (text: string) => void;
}) {
  const { lang, t } = useApp();
  const [messages, setMessages] = useState<Message[]>(conversation.messages);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(conversation.messages);
  }, [conversation.id, conversation.messages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const newMsg: Message = {
      id: `m${Date.now()}`,
      fromMe: true,
      text: input,
      time: lang === 'ar' ? 'الآن' : 'maintenant',
    };
    setMessages((m) => [...m, newMsg]);
    onSend?.(input);
    setInput('');
    // Simulated reply
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: `m${Date.now() + 1}`,
          fromMe: false,
          text: lang === 'ar' ? 'شكراً على رسالتك، سأرد عليك في أقرب وقت.' : 'Merci pour votre message, je vous réponds dès que possible.',
          time: lang === 'ar' ? 'الآن' : 'maintenant',
        },
      ]);
    }, 1500);
  };

  return (
    <div className="card flex flex-col h-[calc(100vh-9rem)] lg:h-[calc(100vh-7rem)] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-navy-100">
        <img
          src={conversation.avatar}
          alt={conversation.name}
          className="h-10 w-10 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <p className="font-display font-bold text-navy-800 truncate">
            {conversation.name}
          </p>
          <p className="text-xs text-success flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-success" />
            {conversation.role}
          </p>
        </div>
        <div className="flex gap-1">
          <button className="btn-ghost p-2 rounded-lg" aria-label="Appeler">
            <Phone className="h-5 w-5" />
          </button>
          <button className="btn-ghost p-2 rounded-lg" aria-label="Vidéo">
            <Video className="h-5 w-5" />
          </button>
          <button className="btn-ghost p-2 rounded-lg" aria-label="Plus">
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-navy-50/50">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.fromMe ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-end gap-2 max-w-[75%]`}>
              {!m.fromMe && (
                <img
                  src={conversation.avatar}
                  alt=""
                  className="h-7 w-7 rounded-full object-cover shrink-0"
                />
              )}
              <div
                className={`px-4 py-2.5 rounded-2xl text-sm ${
                  m.fromMe
                    ? 'bg-navy-800 text-white rounded-br-sm'
                    : 'bg-white text-navy-700 shadow-soft rounded-bl-sm'
                }`}
              >
                {m.text}
                <span
                  className={`block text-[10px] mt-1 ${
                    m.fromMe ? 'text-white/60' : 'text-navy-300'
                  }`}
                >
                  {m.time}
                </span>
              </div>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-navy-100 flex items-center gap-2">
        <button className="btn-ghost p-2.5 rounded-lg" aria-label="Joindre">
          <Paperclip className="h-5 w-5" />
        </button>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder={lang === 'ar' ? 'اكتب رسالتك...' : 'Écrivez un message…'}
          className="input py-2.5 text-sm flex-1"
        />
        <button className="btn-ghost p-2.5 rounded-lg" aria-label="Emoji">
          <Smile className="h-5 w-5" />
        </button>
        <button
          onClick={send}
          className="btn-gold px-4 py-2.5 shrink-0"
          aria-label="Envoyer"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}