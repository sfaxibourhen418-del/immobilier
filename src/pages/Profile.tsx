import { useState, useEffect, useRef } from 'react';
import {
  CalendarCheck,
  Heart,
  CreditCard,
  Settings,
  LogOut,
  Mail,
  Phone,
  User as UserIcon,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { useApp } from '@/store';
import { bookings, paymentHistory } from '@/data';

type Tab = 'bookings' | 'favorites' | 'payments' | 'settings';

/* ==========================================================================
   Composant Canvas : Ciel étoilé interactif et magnétique
   ========================================================================== */
function StarrySkyBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 180);

    const mouse = { x: -1000, y: -1000 };

    interface Star {
      x: number;
      y: number;
      originX: number;
      originY: number;
      size: number;
      baseAlpha: number;
      alphaSpeed: number;
      alphaOffset: number;
      isBright: boolean;
    }

    const stars: Star[] = [];
    const numStars = 120;

    const initStars = () => {
      stars.length = 0;
      for (let i = 0; i < numStars; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        stars.push({
          x,
          y,
          originX: x,
          originY: y,
          size: Math.random() * 1.8 + 0.6,
          baseAlpha: Math.random() * 0.6 + 0.2,
          alphaSpeed: Math.random() * 0.02 + 0.005,
          alphaOffset: Math.random() * Math.PI * 2,
          isBright: Math.random() < 0.12,
        });
      }
    };

    initStars();

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
      initStars();
    };

    window.addEventListener('resize', handleResize);

    let time = 0;
    const render = () => {
      time += 0.04;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        const twinkle = Math.sin(time * star.alphaSpeed * 20 + star.alphaOffset);
        let currentAlpha = star.baseAlpha + twinkle * 0.3;

        const dx = mouse.x - star.originX;
        const dy = mouse.y - star.originY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let targetX = star.originX;
        let targetY = star.originY;
        let currentSize = star.size;

        const maxDist = 130;
        if (dist < maxDist) {
          const force = (1 - dist / maxDist) * 0.4;
          targetX = star.originX + dx * force;
          targetY = star.originY + dy * force;
          currentSize = star.size + (1 - dist / maxDist) * 1.5;
          currentAlpha = 1;
        }

        star.x += (targetX - star.x) * 0.1;
        star.y += (targetY - star.y) * 0.1;

        ctx.beginPath();
        if (star.isBright) {
          ctx.arc(star.x, star.y, currentSize * 1.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 240, 200, ${Math.max(0.2, currentAlpha)})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(255, 215, 0, 0.8)';
          ctx.fill();

          ctx.strokeStyle = `rgba(255, 255, 255, ${currentAlpha * 0.7})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(star.x - currentSize * 3.5, star.y);
          ctx.lineTo(star.x + currentSize * 3.5, star.y);
          ctx.moveTo(star.x, star.y - currentSize * 3.5);
          ctx.lineTo(star.x, star.y + currentSize * 3.5);
          ctx.stroke();
        } else {
          ctx.arc(star.x, star.y, currentSize, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.1, currentAlpha)})`;
          ctx.shadowBlur = 3;
          ctx.shadowColor = 'rgba(212, 175, 55, 0.5)';
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

/* ==========================================================================
   Composant Principal Profile
   ========================================================================== */
const STATUS_COLORS = {
  confirmed: 'bg-success/10 text-success',
  pending: 'bg-gold-400/15 text-gold-700 dark:text-gold-400',
  completed: 'bg-navy-100 dark:bg-navy-800 text-navy-600 dark:text-navy-300',
  cancelled: 'bg-danger/10 text-danger',
};

export default function Profile() {
  const { user, logout, setView, favorites, lang } = useApp();
  const [tab, setTab] = useState<Tab>('bookings');

  const tabs: { id: Tab; label: string; icon: typeof CalendarCheck }[] = [
    { id: 'bookings', label: lang === 'ar' ? 'حجوزاتي' : lang === 'en' ? 'My bookings' : 'Mes réservations', icon: CalendarCheck },
    { id: 'favorites', label: lang === 'ar' ? 'المفضلة' : lang === 'en' ? 'My favorites' : 'Mes favoris', icon: Heart },
    { id: 'payments', label: lang === 'ar' ? 'سجل المدفوعات' : lang === 'en' ? 'Payment history' : 'Historique paiements', icon: CreditCard },
    { id: 'settings', label: lang === 'ar' ? 'الإعدادات' : lang === 'en' ? 'Settings' : 'Paramètres', icon: Settings },
  ];

  const settingsItems = [
    { label: lang === 'ar' ? 'تغيير كلمة المرور' : lang === 'en' ? 'Change password' : 'Modifier le mot de passe', icon: Settings },
    { label: lang === 'ar' ? 'إدارة الحساب' : lang === 'en' ? 'Account management' : 'Gestion du compte', icon: UserIcon },
    { label: lang === 'ar' ? 'إعدادات الإشعارات' : lang === 'en' ? 'Notification preferences' : 'Préférences de notification', icon: Mail },
  ];

  const getBookingStatusText = (status: string) => {
    switch (status) {
      case 'confirmed': return lang === 'ar' ? 'مؤكدة' : lang === 'en' ? 'Confirmed' : 'Confirmée';
      case 'pending': return lang === 'ar' ? 'قيد الانتظار' : lang === 'en' ? 'Pending' : 'En attente';
      case 'completed': return lang === 'ar' ? 'مكتملة' : lang === 'en' ? 'Completed' : 'Terminée';
      default: return lang === 'ar' ? 'ملغاة' : lang === 'en' ? 'Cancelled' : 'Annulée';
    }
  };

  const getPaymentStatusText = (status: string) => {
    return status === 'paid' 
      ? (lang === 'ar' ? 'مدفوع' : lang === 'en' ? 'Paid' : 'Payé') 
      : (lang === 'ar' ? 'مسترجع' : lang === 'en' ? 'Refunded' : 'Remboursé');
  };

  return (
    <div className={`max-w-5xl mx-auto space-y-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
      {/* En-tête du profil */}
      <div className="card overflow-hidden bg-white dark:bg-navy-900 border dark:border-navy-800 shadow-xl">
        <div className="h-44 bg-gradient-to-r from-navy-950 via-[#0b1329] to-navy-950 relative overflow-hidden cursor-crosshair">
          <StarrySkyBackground />
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-4 right-6 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-900/80 backdrop-blur-md border border-gold-500/30 text-gold-400 text-xs font-semibold shadow-lg pointer-events-none">
            <span className="h-2 w-2 rounded-full bg-gold-400 animate-pulse" />
            <span>Estate VIP Member</span>
          </div>
        </div>

        <div className="px-6 pb-6 pt-3 relative">
          <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${lang === 'ar' ? 'sm:flex-row-reverse' : ''}`}>
            <div className={`flex flex-col sm:flex-row items-center gap-4 ${lang === 'ar' ? 'sm:flex-row-reverse text-right' : 'text-center sm:text-left'}`}>
              <div className="relative -mt-12 sm:-mt-10">
                <img
                  src={user?.avatar || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200'}
                  alt={user?.name}
                  className="h-24 w-24 rounded-2xl object-cover border-4 border-white dark:border-navy-900 shadow-xl shrink-0 bg-white relative z-10"
                />
              </div>
              <div className="mt-1 sm:mt-0">
                <h1 className="font-display text-2xl font-extrabold text-navy-800 dark:text-white">
                  {user?.name || 'Sara El Idrissi'}
                </h1>
                <p className="text-navy-400 text-sm font-medium mt-0.5 flex items-center gap-1.5 justify-center sm:justify-start">
                  <span className="h-2 w-2 rounded-full bg-gold-500 inline-block" />
                  {lang === 'ar' ? 'عضو منذ 2026' : lang === 'en' ? 'Member since 2026' : 'Membre depuis 2026'}
                </p>
              </div>
            </div>

            <button onClick={() => setView('settings')} className="btn-outline text-sm py-2.5 flex items-center gap-1.5 justify-center shrink-0 hover:border-gold-500 hover:text-gold-500 transition-colors">
              <Settings className="h-4 w-4" />
              {lang === 'ar' ? 'تعديل الملف الشخصي' : lang === 'en' ? 'Edit profile' : 'Modifier le profil'}
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 mt-6">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-navy-50/80 dark:bg-navy-800/50 border border-navy-100/50 dark:border-navy-800/80">
              <Mail className="h-5 w-5 text-gold-500 shrink-0" />
              <span className="text-sm text-navy-700 dark:text-navy-300 font-medium truncate">{user?.email || 'demo@estate.com'}</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-navy-50/80 dark:bg-navy-800/50 border border-navy-100/50 dark:border-navy-800/80">
              <Phone className="h-5 w-5 text-gold-500 shrink-0" />
              <span className="text-sm text-navy-700 dark:text-navy-300 font-medium truncate">{user?.phone || '+216 20 123 456'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation par onglets */}
      <div className="flex gap-1 p-1 bg-navy-100 dark:bg-navy-900 rounded-xl overflow-x-auto no-scrollbar">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
              tab === t.id 
                ? 'bg-white dark:bg-navy-800 text-navy-800 dark:text-white shadow-soft' 
                : 'text-navy-500 dark:text-navy-400 hover:text-navy-700 dark:hover:text-white'
            }`}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Contenu des onglets */}
      {tab === 'bookings' && (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div key={b.id} className="card p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center bg-white dark:bg-navy-900 border dark:border-navy-800">
              <img src={b.propertyImage} alt={b.propertyTitle} className="h-20 w-20 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-navy-800 dark:text-white line-clamp-1">{b.propertyTitle}</p>
                <p className="text-sm text-navy-400 mt-0.5">
                  {b.startDate} → {b.endDate} · {b.nights} {lang === 'ar' ? 'ليالٍ' : lang === 'en' ? 'nights' : 'nuits'}
                </p>
                <span className={`chip mt-2 ${STATUS_COLORS[b.status as keyof typeof STATUS_COLORS]}`}>
                  {getBookingStatusText(b.status)}
                </span>
              </div>
              <div className="text-right shrink-0 w-full sm:w-auto flex sm:flex-col justify-between sm:justify-center items-center sm:items-end pt-3 sm:pt-0 border-t sm:border-t-0 border-navy-100 dark:border-navy-800">
                <p className="font-display font-bold text-navy-800 dark:text-white">{b.total} DT</p>
                <button className="text-sm text-gold-600 dark:text-gold-400 font-semibold hover:underline mt-1">
                  {lang === 'ar' ? 'التفاصيل' : lang === 'en' ? 'Details' : 'Détails'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'favorites' && (
        <div className="card p-8 text-center bg-white dark:bg-navy-900 border dark:border-navy-800">
          <Heart className="h-10 w-10 text-danger mx-auto mb-3" />
          <p className="text-navy-700 dark:text-white font-semibold">
            {lang === 'ar' ? `${favorites.length} عقار في المفضلة` : lang === 'en' ? `${favorites.length} favorite(s)` : `${favorites.length} bien(s) en favoris`}
          </p>
          <button onClick={() => setView('favorites')} className="btn-gold mt-4">
            {lang === 'ar' ? 'عرض المفضلة' : lang === 'en' ? 'View favorites' : 'Voir mes favoris'}
          </button>
        </div>
      )}

      {tab === 'payments' && (
        <div className="card overflow-hidden bg-white dark:bg-navy-900 border dark:border-navy-800">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-navy-50 dark:bg-navy-800 text-navy-500 dark:text-navy-300 font-semibold">
                <tr>
                  <th className={`p-4 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'التاريخ' : lang === 'en' ? 'Date' : 'Date'}</th>
                  <th className={`p-4 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'العقار' : lang === 'en' ? 'Property' : 'Bien'}</th>
                  <th className={`p-4 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'الطريقة' : lang === 'en' ? 'Method' : 'Méthode'}</th>
                  <th className={`p-4 ${lang === 'ar' ? 'text-left' : 'text-right'}`}>{lang === 'ar' ? 'المبلغ' : lang === 'en' ? 'Amount' : 'Montant'}</th>
                  <th className="text-center p-4">{lang === 'ar' ? 'الحالة' : lang === 'en' ? 'Status' : 'Statut'}</th>
                </tr>
              </thead>
              <tbody>
                {paymentHistory.map((p) => (
                  <tr key={p.id} className="border-t border-navy-100 dark:border-navy-800">
                    <td className={`p-4 text-navy-600 dark:text-navy-300 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{p.date}</td>
                    <td className={`p-4 text-navy-800 dark:text-white font-medium ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{p.propertyTitle}</td>
                    <td className={`p-4 text-navy-500 dark:text-navy-400 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{p.method}</td>
                    <td className={`p-4 font-semibold text-navy-800 dark:text-white ${lang === 'ar' ? 'text-left' : 'text-right'}`}>{p.amount} DT</td>
                    <td className="p-4 text-center">
                      <span className={`chip ${p.status === 'paid' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
                        {getPaymentStatusText(p.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div className="space-y-3">
          {settingsItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setView('settings')}
              className="card w-full flex items-center gap-4 p-4 text-left hover:shadow-float transition-shadow bg-white dark:bg-navy-900 border dark:border-navy-800"
            >
              <div className="h-10 w-10 rounded-xl bg-navy-50 dark:bg-navy-800 grid place-items-center text-navy-700 dark:text-navy-300 shrink-0">
                <item.icon className="h-5 w-5" />
              </div>
              <span className={`flex-1 font-semibold text-navy-800 dark:text-white ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{item.label}</span>
              {lang === 'ar' ? <ChevronLeft className="h-5 w-5 text-navy-300" /> : <ChevronRight className="h-5 w-5 text-navy-300" />}
            </button>
          ))}
          <button
            onClick={logout}
            className="card w-full flex items-center gap-4 p-4 text-left hover:shadow-float transition-shadow text-danger bg-white dark:bg-navy-900 border dark:border-navy-800"
          >
            <div className="h-10 w-10 rounded-xl bg-danger/10 grid place-items-center shrink-0">
              <LogOut className="h-5 w-5" />
            </div>
            <span className={`flex-1 font-semibold ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              {lang === 'ar' ? 'تسجيل الخروج' : lang === 'en' ? 'Sign out' : 'Déconnexion'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}