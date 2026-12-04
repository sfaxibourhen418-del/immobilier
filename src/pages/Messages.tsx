import { useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '@/store';
import { conversations } from '@/data';
import ChatWidget from '@/components/ChatWidget';

export default function Messages() {
  const { lang } = useApp();
  const [activeId, setActiveId] = useState(conversations[0].id);
  const [search, setSearch] = useState('');
  const active = conversations.find((c) => c.id === activeId)!;

  const filtered = conversations.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`h-[calc(100vh-5rem)] lg:h-[calc(100vh-7rem)] ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
      <h1 className="font-display text-2xl font-extrabold text-navy-800 dark:text-white mb-4">
        {lang === 'ar' ? 'الرسائل' : lang === 'en' ? 'Messages' : 'Messages'}
      </h1>
      <div className="grid lg:grid-cols-3 gap-4 h-[calc(100%-3.5rem)]">
        {/* Conversation list */}
        <div className="card overflow-hidden flex flex-col lg:col-span-1 bg-white dark:bg-navy-900 border dark:border-navy-800">
          <div className="p-3 border-b border-navy-100 dark:border-navy-800">
            <div className="relative">
              <Search className={`absolute ${lang === 'ar' ? 'right-3.5' : 'left-3.5'} top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400`} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={lang === 'ar' ? 'بحث...' : lang === 'en' ? 'Search...' : 'Rechercher…'}
                className={`input ${lang === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 text-sm`}
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                className={`w-full flex items-center gap-3 p-3 text-left transition-colors ${
                  lang === 'ar' ? 'border-r-2 text-right' : 'border-l-2 text-left'
                } ${
                  activeId === c.id
                    ? 'bg-navy-50 dark:bg-navy-800/80 border-gold-400'
                    : 'border-transparent hover:bg-navy-50/50 dark:hover:bg-navy-800/40'
                }`}
              >
                <div className="relative shrink-0">
                  <img src={c.avatar} alt={c.name} className="h-12 w-12 rounded-full object-cover" />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-success border-2 border-white dark:border-navy-900" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-navy-800 dark:text-white truncate">{c.name}</p>
                    <span className="text-xs text-navy-400 shrink-0">{c.time}</span>
                  </div>
                  <p className="text-xs text-gold-600 dark:text-gold-400 font-medium">{c.role}</p>
                  <p className="text-sm text-navy-400 truncate mt-0.5">{c.lastMessage}</p>
                </div>
                {c.unread > 0 && (
                  <span className="chip bg-danger text-white text-[10px] px-1.5 py-0.5 shrink-0">
                    {c.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat */}
        <div className="lg:col-span-2 hidden lg:block">
          <ChatWidget conversation={active} />
        </div>
      </div>

      {/* Mobile: show chat when conversation selected */}
      <div className="lg:hidden h-full">
        <ChatWidget conversation={active} />
      </div>
    </div>
  );
}