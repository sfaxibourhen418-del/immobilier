import { useState, useRef, useEffect } from 'react';
import { Bell, Moon, Sun, Globe, Info } from 'lucide-react';
import { useApp } from '@/store';
import Logo from './Logo';

export default function Topbar({ title }: { title?: string }) {
  const { theme, toggleTheme, setView, notifCount, lang, setLang } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // إغلاق القائمة عند الضغط خارجها
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getLangLabel = () => {
    if (lang === 'ar') return 'العربية';
    if (lang === 'en') return 'English';
    return 'Français';
  };

  // إشعارات مترجمة بالكامل حسب اللغة الحالية (lang)
  const notifications = [
    {
      id: '1',
      title: lang === 'ar' ? 'تم تأكيد حجزك' : lang === 'en' ? 'Booking Confirmed' : 'Réservation confirmée',
      desc: lang === 'ar' 
        ? 'تم قبول حجز فيلا الحمامات بنجاح من طرف المضيف.' 
        : lang === 'en' 
        ? 'Your booking at Hammamet villa was successfully accepted.' 
        : 'Votre réservation de la villa à Hammamet a été acceptée.',
      time: lang === 'ar' ? 'منذ 10 دقائق' : lang === 'en' ? '10 mins ago' : 'Il y a 10 min',
      read: false,
    },
    {
      id: '2',
      title: lang === 'ar' ? 'تحديث العقارات المتاحة' : lang === 'en' ? 'New Property Update' : 'Nouvelle mise à jour',
      desc: lang === 'ar' 
        ? 'تمت إضافة عروض فيلات جديدة في سوسة وتونس العاصمة تناسب ميزانيتك.' 
        : lang === 'en' 
        ? 'New villa offers in Sousse and Tunis matching your budget have been added.' 
        : 'De nouvelles offres de villas à Sousse et Tunis correspondant à votre budget ont été ajoutées.',
      time: lang === 'ar' ? 'منذ ساعتين' : lang === 'en' ? '2 hours ago' : 'Il y a 2h',
      read: false,
    }
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-navy-900/80 backdrop-blur-lg border-b dark:border-navy-800 border-navy-100">
      <div className="flex items-center justify-between gap-4 px-4 lg:px-8 h-16">
        <div className="flex items-center gap-3 min-w-0">
          <div className="lg:hidden">
            <button onClick={() => setView('dashboard')}>
              <Logo size="sm" />
            </button>
          </div>
          {title && (
            <h1 className="hidden lg:block font-display font-bold text-xl text-navy-800 dark:text-white truncate">
              {title}
            </h1>
          )}
        </div>

        <div className="flex items-center gap-1 relative">
          {/* زر اختيار اللغة مع قائمة منسدلة تظهر عند التمرير (Hover) */}
          <div className="relative group">
            <button
              className="btn-ghost px-2.5 py-1.5 rounded-lg relative flex items-center gap-1.5 text-xs font-semibold text-navy-600 dark:text-navy-300"
              aria-label="Langue"
            >
              <Globe className="h-4 w-4" />
              <span>{getLangLabel()}</span>
            </button>

            <div className="absolute right-0 mt-1 w-32 py-2 bg-white dark:bg-navy-900 border dark:border-navy-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <button
                onClick={() => setLang('fr')}
                className={`w-full text-left px-4 py-2 text-xs font-medium hover:bg-navy-50 dark:hover:bg-navy-800 ${lang === 'fr' ? 'text-gold-600 font-bold' : 'text-navy-600 dark:text-navy-300'}`}
              >
                Français
              </button>
              <button
                onClick={() => setLang('en')}
                className={`w-full text-left px-4 py-2 text-xs font-medium hover:bg-navy-50 dark:hover:bg-navy-800 ${lang === 'en' ? 'text-gold-600 font-bold' : 'text-navy-600 dark:text-navy-300'}`}
              >
                English
              </button>
              <button
                onClick={() => setLang('ar')}
                className={`w-full text-right px-4 py-2 text-xs font-medium hover:bg-navy-50 dark:hover:bg-navy-800 ${lang === 'ar' ? 'text-gold-600 font-bold' : 'text-navy-600 dark:text-navy-300'}`}
              >
                العربية
              </button>
            </div>
          </div>
          
          <button
            onClick={toggleTheme}
            className="btn-ghost p-2.5 rounded-lg text-navy-600 dark:text-navy-300"
            aria-label="Thème"
          >
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5 text-gold-400" />}
          </button>

          {/* زر الإشعارات والقائمة المنسدلة */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="btn-ghost p-2.5 rounded-lg relative text-navy-600 dark:text-navy-300 hover:bg-navy-50 dark:hover:bg-navy-800 transition"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              {(notifCount > 0 || notifications.length > 0) && (
                <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-danger border-2 border-white dark:border-navy-900 animate-pulse" />
              )}
            </button>

            {showNotifications && (
              <div className={`absolute ${lang === 'ar' ? 'left-0' : 'right-0'} mt-2 w-80 sm:w-96 bg-white dark:bg-navy-900 border dark:border-navy-800 rounded-2xl shadow-float z-50 animate-scale-in overflow-hidden`}>
                <div className="p-4 bg-navy-50 dark:bg-navy-800/50 border-b dark:border-navy-800 flex items-center justify-between">
                  <h3 className="font-display font-bold text-sm text-navy-800 dark:text-white">
                    {lang === 'ar' ? 'الإشعارات' : lang === 'en' ? 'Notifications' : 'Notifications'}
                  </h3>
                  <span className="text-xs text-gold-600 dark:text-gold-400 font-medium">
                    {lang === 'ar' ? 'جديد' : lang === 'en' ? 'Recent' : 'Récent'}
                  </span>
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-navy-100 dark:divide-navy-800">
                  {notifications.map((n) => (
                    <div key={n.id} className="p-3.5 hover:bg-navy-50/60 dark:hover:bg-navy-800/30 transition flex gap-3 items-start text-start">
                      <div className="h-8 w-8 rounded-full bg-gold-500/10 text-gold-600 dark:text-gold-400 grid place-items-center shrink-0 mt-0.5">
                        <Info className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-navy-800 dark:text-white">{n.title}</p>
                        <p className="text-xs text-navy-500 dark:text-navy-400 mt-0.5 leading-relaxed">{n.desc}</p>
                        <span className="text-[10px] text-navy-400 mt-1 block">{n.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setView('profile')}
            className={`${lang === 'ar' ? 'mr-1' : 'ml-1'} h-9 w-9 rounded-full overflow-hidden border-2 border-transparent hover:border-gold-400 transition-colors shrink-0`}
          >
            <img
              src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200"
              alt="Profil"
              className="h-full w-full object-cover"
            />
          </button>
        </div>
      </div>
    </header>
  );
}