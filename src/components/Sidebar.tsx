import {
  LayoutDashboard,
  Building2,
  CalendarCheck,
  MessageSquare,
  Heart,
  Settings,
  LogOut,
  Home,
} from 'lucide-react';
import { useApp } from '@/store';
import type { View } from '@/types';
import Logo from './Logo';

// بدلنا الـ labels بمفاتيح (keys) متوافقة مع ملف الترجمة
const navItems: { id: View; translationKey: string; icon: typeof Home }[] = [
  { id: 'dashboard', translationKey: 'dashboard', icon: LayoutDashboard },
  { id: 'owner', translationKey: 'properties', icon: Building2 },
  { id: 'favorites', translationKey: 'reservations', icon: CalendarCheck },
  { id: 'messages', translationKey: 'messages', icon: MessageSquare },
  { id: 'favorites', translationKey: 'favorites', icon: Heart },
  { id: 'settings', translationKey: 'settings', icon: Settings },
];

export default function Sidebar() {
  const { view, setView, logout, user, notifCount, t, lang } = useApp();

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-white dark:bg-navy-900 border-r dark:border-navy-800 border-navy-100 h-screen sticky top-0">
      <div className="px-6 py-5 border-b dark:border-navy-800 border-navy-100">
        <button onClick={() => setView('dashboard')}>
          <Logo />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item, i) => {
          const active = view === item.id && !(item.translationKey === 'favorites' && view !== 'favorites');
          return (
            <button
              key={`${item.id}-${i}`}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all relative
                ${active ? 'bg-navy-800 text-white shadow-soft dark:bg-gold-400 dark:text-navy-900' : 'text-navy-500 dark:text-navy-300 hover:bg-navy-50 dark:hover:bg-navy-800 hover:text-navy-800 dark:hover:text-white'}`}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              <span>{t(item.translationKey)}</span>
              {item.id === 'messages' && notifCount > 0 && (
                <span className={`${lang === 'ar' ? 'mr-auto' : 'ml-auto'} chip bg-danger text-white text-[10px] px-1.5 py-0.5`}>
                  {notifCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t dark:border-navy-800 border-navy-100">
        <button
          onClick={() => setView('profile')}
          className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-navy-50 dark:hover:bg-navy-800 transition-colors"
        >
          <img
            src={user?.avatar || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200'}
            alt={user?.name || 'Profil'}
            className="h-9 w-9 rounded-full object-cover shrink-0"
          />
          <div className="text-left min-w-0 flex-1">
            <p className="text-sm font-semibold text-navy-800 dark:text-white truncate">
              {user?.name || 'Invité'}
            </p>
            <p className="text-xs text-navy-400 truncate">{user?.email}</p>
          </div>
        </button>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-danger hover:bg-danger/5 dark:hover:bg-danger/10 transition-colors mt-1"
        >
          <LogOut className="h-5 w-5 shrink-0" />
          <span>{lang === 'ar' ? 'تسجيل الخروج' : lang === 'en' ? 'Logout' : 'Déconnexion'}</span>
        </button>
      </div>
    </aside>
  );
}