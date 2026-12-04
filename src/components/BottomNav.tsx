import { Home, Search, Heart, MessageSquare, User } from 'lucide-react';
import { useApp } from '@/store';
import type { View } from '@/types';

const items: { id: View; label: string; icon: typeof Home }[] = [
  { id: 'dashboard', label: 'Accueil', icon: Home },
  { id: 'dashboard', label: 'Recherche', icon: Search },
  { id: 'favorites', label: 'Favoris', icon: Heart },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'profile', label: 'Profil', icon: User },
];

export default function BottomNav() {
  const { view, setView, favorites, notifCount } = useApp();

  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-lg border-t border-navy-100 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-stretch justify-around px-2">
        {items.map((item, i) => {
          const active = view === item.id;
          const isFavorites = item.label === 'Favoris';
          const isMessages = item.label === 'Messages';
          return (
            <button
              key={`${item.label}-${i}`}
              onClick={() => setView(item.id)}
              className={`flex flex-col items-center gap-1 py-2.5 px-3 rounded-lg transition-colors relative
                ${active ? 'text-gold-600' : 'text-navy-400'}`}
            >
              <div className="relative">
                <item.icon className={`h-6 w-6 ${active ? 'fill-gold-400/20' : ''}`} />
                {isFavorites && favorites.length > 0 && (
                  <span className="absolute -top-1 -right-2 chip bg-gold-400 text-navy-900 text-[9px] px-1.5 py-0.5">
                    {favorites.length}
                  </span>
                )}
                {isMessages && notifCount > 0 && (
                  <span className="absolute -top-1 -right-2 chip bg-danger text-white text-[9px] px-1.5 py-0.5">
                    {notifCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-semibold">{item.label}</span>
              {active && <span className="absolute top-0 h-1 w-8 rounded-full bg-gold-400" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
