import { useState } from 'react';
import {
  Globe,
  Moon,
  Sun,
  Bell,
  Shield,
  KeyRound,
  UserCog,
  LogOut,
  ChevronRight,
  ChevronLeft,
  Check,
} from 'lucide-react';
import { useApp } from '@/store';

export default function Settings() {
  const { theme, toggleTheme, lang, setLang, logout } = useApp();
  const [notif, setNotif] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);

  const langs: { id: 'fr' | 'ar' | 'en'; label: string; flag: string }[] = [
    { id: 'fr', label: 'Français', flag: '🇫🇷' },
    { id: 'ar', label: 'العربية', flag: '🇹🇳' },
    { id: 'en', label: 'English', flag: '🇬🇧' },
  ];

  return (
    <div className={`max-w-3xl mx-auto space-y-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy-800 dark:text-white">
          {lang === 'ar' ? 'الإعدادات' : lang === 'en' ? 'Settings' : 'Paramètres'}
        </h1>
        <p className="text-navy-400 mt-1">
          {lang === 'ar' ? 'إدارة تفضيلاتك وحسابك.' : lang === 'en' ? 'Manage your preferences and account.' : 'Gérez vos préférences et votre compte.'}
        </p>
      </div>

      {/* Language */}
      <Section icon={<Globe className="h-5 w-5" />} title={lang === 'ar' ? 'اللغة' : lang === 'en' ? 'Language' : 'Langue'} lang={lang}>
        <div className="grid grid-cols-3 gap-3">
          {langs.map((l) => (
            <button
              key={l.id}
              onClick={() => setLang(l.id)}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                lang === l.id
                  ? 'border-gold-400 bg-gold-400/10 text-navy-800 dark:text-white'
                  : 'border-navy-100 dark:border-navy-800 text-navy-500 dark:text-navy-400 hover:border-navy-200'
              }`}
            >
              <span className="text-2xl">{l.flag}</span>
              <span className="font-semibold text-sm">{l.label}</span>
              {lang === l.id && <Check className="h-4 w-4 text-gold-600 dark:text-gold-400" />}
            </button>
          ))}
        </div>
      </Section>

      {/* Appearance */}
      <Section icon={theme === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />} title={lang === 'ar' ? 'المظهر' : lang === 'en' ? 'Appearance' : 'Apparence'} lang={lang}>
        <Toggle
          label={lang === 'ar' ? 'الوضع الداكن' : lang === 'en' ? 'Dark mode' : 'Mode sombre'}
          desc={lang === 'ar' ? 'تفعيل الوضع الداكن للواجهة' : lang === 'en' ? 'Enable dark theme for the interface' : "Activer le thème sombre pour l'interface"}
          on={theme === 'dark'}
          onToggle={toggleTheme}
          lang={lang}
        />
      </Section>

      {/* Notifications */}
      <Section icon={<Bell className="h-5 w-5" />} title={lang === 'ar' ? 'الإشعارات' : lang === 'en' ? 'Notifications' : 'Notifications'} lang={lang}>
        <Toggle
          label={lang === 'ar' ? 'إشعارات الدفع' : lang === 'en' ? 'Push notifications' : 'Notifications push'}
          desc={lang === 'ar' ? 'تلقي إشعارات على جهازك' : lang === 'en' ? 'Receive notifications on your device' : 'Recevoir des notifications sur votre appareil'}
          on={notif}
          onToggle={() => setNotif(!notif)}
          lang={lang}
        />
        <Toggle
          label={lang === 'ar' ? 'تنبيهات الأمان' : lang === 'en' ? 'Security alerts' : 'Alertes de sécurité'}
          desc={lang === 'ar' ? 'الحصول على تنبيهات عند تسجيل الدخول المشبوه' : lang === 'en' ? 'Get notified of suspicious logins' : 'Être informé des connexions suspectes'}
          on={securityAlerts}
          onToggle={() => setSecurityAlerts(!securityAlerts)}
          lang={lang}
        />
      </Section>

      {/* Security */}
      <Section icon={<Shield className="h-5 w-5" />} title={lang === 'ar' ? 'الأمان' : lang === 'en' ? 'Security' : 'Sécurité'} lang={lang}>
        <LinkItem icon={<KeyRound className="h-5 w-5" />} label={lang === 'ar' ? 'تغيير كلمة المرور' : lang === 'en' ? 'Change password' : 'Modifier le mot de passe'} lang={lang} />
        <LinkItem icon={<Shield className="h-5 w-5" />} label={lang === 'ar' ? 'التحقق بخطوتين' : lang === 'en' ? 'Two-factor authentication' : 'Authentification à deux facteurs'} badge={lang === 'ar' ? 'موصى به' : lang === 'en' ? 'Recommended' : 'Recommandé'} lang={lang} />
      </Section>

      {/* Account */}
      <Section icon={<UserCog className="h-5 w-5" />} title={lang === 'ar' ? 'إدارة الحساب' : lang === 'en' ? 'Account management' : 'Gestion du compte'} lang={lang}>
        <LinkItem icon={<UserCog className="h-5 w-5" />} label={lang === 'ar' ? 'تعديل المعلومات' : lang === 'en' ? 'Edit information' : 'Modifier les informations'} lang={lang} />
        <LinkItem icon={<Shield className="h-5 w-5" />} label={lang === 'ar' ? 'خصوصية البيانات' : lang === 'en' ? 'Data privacy' : 'Confidentialité des données'} lang={lang} />
        <LinkItem icon={<LogOut className="h-5 w-5" />} label={lang === 'ar' ? 'تسجيل الخروج' : lang === 'en' ? 'Sign out' : 'Déconnexion'} danger onClick={logout} lang={lang} />
      </Section>
    </div>
  );
}

function Section({
  icon,
  title,
  children,
  lang,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  lang?: string;
}) {
  return (
    <div className="card p-5 bg-white dark:bg-navy-900 border dark:border-navy-800">
      <div className={`flex items-center gap-2 mb-4 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
        <div className="h-9 w-9 rounded-xl bg-navy-50 dark:bg-navy-800 grid place-items-center text-navy-700 dark:text-navy-300 shrink-0">{icon}</div>
        <h2 className="font-display font-bold text-navy-800 dark:text-white">{title}</h2>
      </div>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function Toggle({
  label,
  desc,
  on,
  onToggle,
  lang,
}: {
  label: string;
  desc: string;
  on: boolean;
  onToggle: () => void;
  lang?: string;
}) {
  return (
    <div className={`flex items-center justify-between py-3 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
      <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
        <p className="font-semibold text-navy-800 dark:text-white">{label}</p>
        <p className="text-sm text-navy-400">{desc}</p>
      </div>
      <button
        onClick={onToggle}
        className={`relative h-7 w-12 rounded-full transition-colors shrink-0 ${
          on ? 'bg-success' : 'bg-navy-200 dark:bg-navy-700'
        }`}
        aria-label={label}
      >
        <span
          className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all duration-200 ${
            lang === 'ar'
              ? on ? 'right-0.5' : 'right-[22px]'
              : on ? 'left-[22px]' : 'left-0.5'
          }`}
        />
      </button>
    </div>
  );
}

function LinkItem({
  icon,
  label,
  badge,
  danger,
  onClick,
  lang,
}: {
  icon: React.ReactNode;
  label: string;
  badge?: string;
  danger?: boolean;
  onClick?: () => void;
  lang?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 py-3 group ${
        danger ? 'text-danger' : 'text-navy-700 dark:text-navy-300'
      } ${lang === 'ar' ? 'flex-row-reverse text-right' : 'text-left'}`}
    >
      <div className={`h-9 w-9 rounded-xl grid place-items-center shrink-0 ${danger ? 'bg-danger/10' : 'bg-navy-50 dark:bg-navy-800 text-navy-700 dark:text-navy-300'}`}>
        {icon}
      </div>
      <span className="flex-1 font-semibold">{label}</span>
      {badge && <span className="chip bg-gold-400/20 text-gold-700 dark:text-gold-400">{badge}</span>}
      {lang === 'ar' ? (
        <ChevronLeft className="h-5 w-5 text-navy-300 group-hover:-translate-x-0.5 transition-transform shrink-0" />
      ) : (
        <ChevronRight className="h-5 w-5 text-navy-300 group-hover:translate-x-0.5 transition-transform shrink-0" />
      )}
    </button>
  );
}