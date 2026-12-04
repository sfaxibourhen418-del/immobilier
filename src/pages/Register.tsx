import { useState } from 'react';
import { User, Mail, Phone, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { useApp } from '@/store';
import Logo from '@/components/Logo';
import type { Role } from '@/types';

export default function Register() {
  const { login, setView, lang } = useApp();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
  });
  const [role, setRole] = useState<Role>('user');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError(
        lang === 'ar'
          ? 'كلمات المرور غير متطابقة.'
          : lang === 'en'
          ? 'Passwords do not match.'
          : 'Les mots de passe ne correspondent pas.'
      );
      return;
    }
    if (form.password.length < 6) {
      setError(
        lang === 'ar'
          ? 'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.'
          : lang === 'en'
          ? 'Password must be at least 6 characters long.'
          : 'Le mot de passe doit contenir au moins 6 caractères.'
      );
      return;
    }
    login({
      name: form.name || (lang === 'ar' ? 'مستخدم جديد' : 'Nouvel utilisateur'),
      email: form.email,
      phone: form.phone,
      role,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    });
  };

  return (
    <div className={`min-h-screen grid lg:grid-cols-2 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
      {/* Left: form */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-slate-50 dark:bg-navy-950 order-2 lg:order-1">
        <div className="w-full max-w-md animate-fade-in">
          <div className="lg:hidden mb-8 flex justify-center">
            <Logo size="lg" />
          </div>

          <h1 className="font-display text-3xl font-extrabold text-navy-800 dark:text-white mb-2">
            {lang === 'ar' ? 'إنشاء حساب جديد' : lang === 'en' ? 'Create an account' : 'Créer un compte'}
          </h1>
          <p className="text-navy-400 mb-8">
            {lang === 'ar' ? 'انضم إلى إستيت بريميوم في ثوانٍ معدودة.' : lang === 'en' ? 'Join Estate Premium in seconds.' : 'Rejoignez Estate Premium en quelques secondes.'}
          </p>

          <form onSubmit={submit} className="space-y-4">
            <Field label={lang === 'ar' ? 'الاسم الكامل' : lang === 'en' ? 'Full name' : 'Nom complet'} icon={<User className="h-5 w-5" />} lang={lang}>
              <input
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="Sara El Idrissi"
                className={`input ${lang === 'ar' ? 'pr-12 pl-4' : 'pl-12 pr-4'}`}
                required
              />
            </Field>

            <Field label="Email" icon={<Mail className="h-5 w-5" />} lang={lang}>
              <input
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="votre@gmail.com"
                className={`input ${lang === 'ar' ? 'pr-12 pl-4' : 'pl-12 pr-4'}`}
                required
              />
            </Field>

            <Field label={lang === 'ar' ? 'رقم الهاتف' : lang === 'en' ? 'Phone' : 'Téléphone'} icon={<Phone className="h-5 w-5" />} lang={lang}>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                placeholder="+216 20 123 456"
                className={`input ${lang === 'ar' ? 'pr-12 pl-4' : 'pl-12 pr-4'}`}
                required
              />
            </Field>

            <Field label={lang === 'ar' ? 'كلمة المرور' : lang === 'en' ? 'Password' : 'Mot de passe'} icon={<Lock className="h-5 w-5" />} lang={lang}>
              <input
                type={show ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => update('password', e.target.value)}
                placeholder="••••••••"
                className={`input ${lang === 'ar' ? 'pr-12 pl-12' : 'pl-12 pr-12'}`}
                required
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className={`absolute ${lang === 'ar' ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-700 dark:hover:text-white`}
              >
                {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </Field>

            <Field label={lang === 'ar' ? 'تأكيد كلمة المرور' : lang === 'en' ? 'Confirm password' : 'Confirmer le mot de passe'} icon={<Lock className="h-5 w-5" />} lang={lang}>
              <input
                type={show ? 'text' : 'password'}
                value={form.confirm}
                onChange={(e) => update('confirm', e.target.value)}
                placeholder="••••••••"
                className={`input ${lang === 'ar' ? 'pr-12 pl-4' : 'pl-12 pr-4'}`}
                required
              />
            </Field>

            {error && (
              <p className="text-sm text-danger font-medium bg-danger/5 px-4 py-2 rounded-lg">
                {error}
              </p>
            )}

            {/* Role selection */}
            <div>
              <label className="text-sm font-semibold text-navy-600 dark:text-navy-300 mb-2 block">
                {lang === 'ar' ? 'أنا أسجل بصفتي:' : lang === 'en' ? 'I am registering as:' : "Je m'inscris en tant que :"}
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(['user', 'owner'] as Role[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all
                      ${
                        role === r
                          ? 'border-gold-400 bg-gold-400/10 text-navy-800 dark:text-white'
                          : 'border-navy-100 dark:border-navy-800 text-navy-500 dark:text-navy-400 hover:border-navy-200'
                      }`}
                  >
                    {role === r && (
                      <span className={`absolute top-2 ${lang === 'ar' ? 'left-2' : 'right-2'} h-5 w-5 rounded-full bg-gold-400 grid place-items-center`}>
                        <Check className="h-3 w-3 text-navy-900" />
                      </span>
                    )}
                    <span className="text-2xl">{r === 'user' ? '🏠' : '🔑'}</span>
                    <span className="font-semibold">
                      {r === 'user' 
                        ? (lang === 'ar' ? 'مستعمل' : lang === 'en' ? 'User' : 'Utilisateur') 
                        : (lang === 'ar' ? 'مالك عقار' : lang === 'en' ? 'Owner' : 'Propriétaire')}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-primary w-full h-14 text-base mt-2 group flex items-center justify-center gap-2">
              {lang === 'ar' ? 'إنشاء حسابي' : lang === 'en' ? 'Create my account' : 'Créer mon compte'}
              {lang === 'ar' ? (
                <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
              ) : (
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              )}
            </button>
          </form>

          <p className="text-center text-sm text-navy-400 mt-6">
            {lang === 'ar' ? 'لديك حساب بالفعل؟ ' : lang === 'en' ? 'Already have an account? ' : 'Déjà inscrit ? '}
            <button onClick={() => setView('login')} className="text-gold-600 font-semibold hover:underline">
              {lang === 'ar' ? 'تسجيل الدخول' : lang === 'en' ? 'Sign in' : 'Se connecter'}
            </button>
          </p>
        </div>
      </div>

      {/* Right: brand panel */}
      <div className={`relative hidden lg:flex flex-col justify-between p-12 bg-navy-900 text-white overflow-hidden order-1 lg:order-2 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-bl from-navy-900/90 via-navy-900/80 to-navy-900/95" />
        <div className="relative">
          <Logo light size="lg" />
        </div>
        <div className="relative space-y-6">
          <h2 className="font-display text-4xl font-extrabold leading-tight">
            {lang === 'ar' ? (
              <>كن مالكاً،<br />وأجرِ بكل سهولة.</>
            ) : lang === 'en' ? (
              <>Become an owner,<br />rent effortlessly.</>
            ) : (
              <>Devenez propriétaire,<br />louez sans effort.</>
            )}
          </h2>
          <p className="text-navy-200 text-lg max-w-md">
            {lang === 'ar'
              ? 'انشر عقاراتك، وأدر حجوزاتك، وتتبع أرباحك من لوحة تحكم ذكية وبسيطة.'
              : lang === 'en'
              ? 'Publish properties, manage bookings, and track revenue from an intuitive dashboard.'
              : 'Publiez vos biens, gérez vos réservations et suivez vos revenus depuis un tableau de bord intuitif.'}
          </p>
          <ul className="space-y-3 pt-4">
            {[
              lang === 'ar' ? 'نشر العقارات في دقيقتين' : lang === 'en' ? 'Publish properties in 2 minutes' : 'Publication de biens en 2 minutes',
              lang === 'ar' ? 'تقويم حجز ذكي' : lang === 'en' ? 'Smart booking calendar' : 'Calendrier de réservation intelligent',
              lang === 'ar' ? 'متابعة الأرباح في الوقت الفعلي' : lang === 'en' ? 'Real-time revenue tracking' : 'Suivi des revenus en temps réel',
            ].map((f) => (
              <li key={f} className={`flex items-center gap-3 text-navy-200 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="h-6 w-6 rounded-full bg-gold-400 grid place-items-center shrink-0">
                  <Check className="h-4 w-4 text-navy-900" />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-navy-400">
          {lang === 'ar' ? '© 2026 إستيت بريميوم. جميع الحقوق محفوظة.' : '© 2026 Estate Premium. Tous droits réservés.'}
        </p>
      </div>
    </div>
  );
}

function Field({
  label,
  icon,
  children,
  lang,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  lang?: string;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-navy-600 dark:text-navy-300 mb-1.5 block">{label}</label>
      <div className="relative">
        {children}
        {icon && (
          <span className={`absolute ${lang === 'ar' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-navy-400 pointer-events-none`}>
            {icon}
          </span>
        )}
      </div>
    </div>
  );
}