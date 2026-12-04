import { AppProvider, useApp } from '@/store';
import Sidebar from '@/components/Sidebar';
import BottomNav from '@/components/BottomNav';
import Topbar from '@/components/Topbar';
import ChatBot from '@/components/ChatBot';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Dashboard from '@/pages/Dashboard';
import PropertyDetails from '@/pages/PropertyDetails';
import Payment from '@/pages/Payment';
import Messages from '@/pages/Messages';
import Favorites from '@/pages/Favorites';
import Profile from '@/pages/Profile';
import OwnerDashboard from '@/pages/OwnerDashboard';
import Settings from '@/pages/Settings';

function Shell() {
  const { view, authed, lang, theme } = useApp();

  const titles: Record<string, string> = {
    dashboard: lang === 'ar' ? 'الرئيسية' : lang === 'en' ? 'Home' : 'Accueil',
    property: lang === 'ar' ? 'تفاصيل العقار' : lang === 'en' ? 'Property Details' : 'Détails du bien',
    payment: lang === 'ar' ? 'الدفع' : lang === 'en' ? 'Payment' : 'Paiement',
    messages: lang === 'ar' ? 'الرسائل' : lang === 'en' ? 'Messages' : 'Messages',
    favorites: lang === 'ar' ? 'المفضلة' : lang === 'en' ? 'Favorites' : 'Favoris',
    profile: lang === 'ar' ? 'الملف الشخصي' : lang === 'en' ? 'Profile' : 'Profil',
    owner: lang === 'ar' ? 'لوحة المالك' : lang === 'en' ? 'Owner' : 'Propriétaire',
    settings: lang === 'ar' ? 'الإعدادات' : lang === 'en' ? 'Settings' : 'Paramètres',
  };

  if (!authed || view === 'login' || view === 'register') {
    return view === 'register' ? <Register /> : <Login />;
  }

  const pages: Record<string, React.ReactNode> = {
    dashboard: <Dashboard />,
    property: <PropertyDetails />,
    payment: <Payment />,
    messages: <Messages />,
    favorites: <Favorites />,
    profile: <Profile />,
    owner: <OwnerDashboard />,
    settings: <Settings />,
  };

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-navy-950 text-navy-800 dark:text-navy-100 ${lang === 'ar' ? 'rtl' : 'ltr'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="flex">
        <Sidebar />
        <div className="flex-1 min-w-0">
          <Topbar title={titles[view]} />
          <main className="p-4 lg:p-8 pb-24 lg:pb-8 max-w-7xl mx-auto">
            <div key={view} className="animate-fade-in">
              {pages[view]}
            </div>
          </main>
        </div>
      </div>
      <BottomNav />
      <ChatBot />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}