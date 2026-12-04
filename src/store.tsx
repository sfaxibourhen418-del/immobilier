import {
  createContext,
  useContext,
  useState,
  useMemo,
  type ReactNode,
} from 'react';
import type { View, Role, User } from './types';
import { translations } from './translations';

interface AppState {
  view: View;
  setView: (v: View) => void;
  selectedPropertyId: string | null;
  openProperty: (id: string) => void;
  selectedBookingDates: { start: Date | null; end: Date | null };
  setBookingDates: (d: { start: Date | null; end: Date | null }) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  authed: boolean;
  login: (user: User) => void;
  logout: () => void;
  user: User | null;
  role: Role;
  setRole: (r: Role) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  lang: 'fr' | 'ar' | 'en';
  setLang: (l: 'fr' | 'ar' | 'en') => void;
  t: (key: string) => string;
  notifCount: number;
  chatbotOpen: boolean;
  setChatbotOpen: (b: boolean) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [view, setViewState] = useState<View>('login');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [selectedBookingDates, setBookingDates] = useState<{
    start: Date | null;
    end: Date | null;
  }>({ start: null, end: null });
  const [favorites, setFavorites] = useState<string[]>(['p1', 'p3']);
  const [authed, setAuthed] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<Role>('user');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [lang, setLangState] = useState<'fr' | 'ar' | 'en'>('fr');
  const [chatbotOpen, setChatbotOpen] = useState(false);

  const setView = (v: View) => {
    setViewState(v);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProperty = (id: string) => {
    setSelectedPropertyId(id);
    setBookingDates({ start: null, end: null });
    setView('property');
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const isFavorite = (id: string) => favorites.includes(id);

  const login = (u: User) => {
    setUser(u);
    setRole(u.role);
    setAuthed(true);
    setViewState(u.role === 'owner' ? 'owner' : 'dashboard');
  };

  const logout = () => {
    setAuthed(false);
    setUser(null);
    setViewState('login');
  };

  const toggleTheme = () => {
    setTheme((t) => {
      const next = t === 'light' ? 'dark' : 'light';
      if (next === 'dark') document.documentElement.classList.add('dark');
      else document.documentElement.classList.remove('dark');
      return next;
    });
  };

  // دالة تغيير اللغة مع ضبط اتجاه الشاشة (RTL للعربية، LTR للباقي)
  const setLang = (l: 'fr' | 'ar' | 'en') => {
    setLangState(l);
    if (l === 'ar') {
      document.documentElement.setAttribute('dir', 'rtl');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
    }
  };

  // دالة الترجمة لاستخراج الكلمات حسب اللغة المختارة
  const t = (key: string) => {
    const dict = translations[lang as keyof typeof translations];
    return (dict as any)?.[key] || key;
  };

  const value = useMemo<AppState>(
    () => ({
      view,
      setView,
      selectedPropertyId,
      openProperty,
      selectedBookingDates,
      setBookingDates,
      favorites,
      toggleFavorite,
      isFavorite,
      authed,
      login,
      logout,
      user,
      role,
      setRole,
      theme,
      toggleTheme,
      lang,
      setLang,
      t,
      notifCount: 3,
      chatbotOpen,
      setChatbotOpen,
    }),
    [view, selectedPropertyId, selectedBookingDates, favorites, authed, user, role, theme, lang, chatbotOpen]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}