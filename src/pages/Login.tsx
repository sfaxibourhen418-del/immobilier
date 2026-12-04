import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft } from 'lucide-react';
import { useApp } from '@/store';
import Logo from '@/components/Logo';
import type { Role } from '@/types';

export default function Login() {
  const { login, setView, lang } = useApp();
  const [email, setEmail] = useState('demo@estate.com');
  const [password, setPassword] = useState('demo1234');
  const [show, setShow] = useState(false);
  const [role, setRole] = useState<Role>('user');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      name: role === 'owner' ? 'Youssef Alami' : 'Sara El Idrissi',
      email,
      phone: '+216 20 123 456',
      role,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    });
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: brand panel */}
      <div className={`relative hidden lg:flex flex-col justify-between p-12 bg-navy-900 text-white overflow-hidden ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900/90 via-navy-900/80 to-navy-900/95" />
        <div className="relative">
          <Logo light size="lg" />
        </div>
        <div className="relative space-y-6">
          <h2 className="font-display text-4xl font-extrabold leading-tight">
            {lang === 'ar' ? (
              <>ابحث عن عقار أحلامك بكل سهولة.</>
            ) : lang === 'en' ? (
              <>Find your dream home with ease.</>
            ) : (
              <>Trouvez le logement<br />de vos rêves.</>
            )}
          </h2>
          <p className="text-navy-200 text-lg max-w-md">
            {lang === 'ar'
              ? 'مئات العقارات المميزة في البلاد. احجز في بضع نقرات بكل بساطة.'
              : lang === 'en'
              ? 'Hundreds of premium properties. Book in just a few clicks.'
              : 'Des centaines de biens premium. Réservez en quelques clics, en toute simplicité.'}
          </p>
          <div className="flex gap-6 pt-4">
            <div>
              <p className="font-display text-3xl font-extrabold text-gold-400">2.4k+</p>
              <p className="text-sm text-navy-300">{lang === 'ar' ? 'مستخدمون' : lang === 'en' ? 'Users' : 'Utilisateurs'}</p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-gold-400">850+</p>
              <p className="text-sm text-navy-300">{lang === 'ar' ? 'عقارات' : lang === 'en' ? 'Properties' : 'Biens immobiliers'}</p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-gold-400">12</p>
              <p className="text-sm text-navy-300">{lang === 'ar' ? 'مدن' : lang === 'en' ? 'Cities' : 'Villes'}</p>
            </div>
          </div>
        </div>
        <p className="relative text-sm text-navy-400">
          {lang === 'ar' ? '© 2026 إستيت بريميوم. جميع الحقوق محفوظة.' : '© 2026 Estate Premium. Tous droits réservés.'}
        </p>
      </div>

      {/* Right: form */}
      <div className={`flex items-center justify-center p-6 sm:p-12 bg-slate-50 dark:bg-navy-950 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
        <div className="w-full max-w-md animate-fade-in">
          <div className="lg:hidden mb-8 flex justify-center">
            <Logo size="lg" />
          </div>

          <h1 className="font-display text-3xl font-extrabold text-navy-800 dark:text-white mb-2">
            {lang === 'ar' ? 'أهلاً بك مجدداً' : lang === 'en' ? 'Welcome back' : 'Bon retour'}
          </h1>
          <p className="text-navy-400 mb-8">
            {lang === 'ar' ? 'قم بتسجيل الدخول للوصول إلى حسابك.' : lang === 'en' ? 'Sign in to access your account.' : 'Connectez-vous pour accéder à votre compte.'}
          </p>

          {/* Role toggle */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-navy-100 dark:bg-navy-900 rounded-xl mb-6">
            {(['user', 'owner'] as Role[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  role === r 
                    ? 'bg-white dark:bg-navy-800 text-navy-800 dark:text-white shadow-soft' 
                    : 'text-navy-500 dark:text-navy-400'
                }`}
              >
                {r === 'user' 
                  ? (lang === 'ar' ? 'مستعمل' : lang === 'en' ? 'User' : 'Utilisateur') 
                  : (lang === 'ar' ? 'مالك عقار' : lang === 'en' ? 'Owner' : 'Propriétaire')}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="text-sm font-semibold text-navy-600 dark:text-navy-300 mb-1.5 block">Email</label>
              <div className="relative">
                <Mail className={`absolute ${lang === 'ar' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 h-5 w-5 text-navy-400`} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@gmail.com"
                  className={`input ${lang === 'ar' ? 'pr-12' : 'pl-12'}`}
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-sm font-semibold text-navy-600 dark:text-navy-300">
                  {lang === 'ar' ? 'كلمة المرور' : lang === 'en' ? 'Password' : 'Mot de passe'}
                </label>
                <button type="button" className="text-sm text-gold-600 font-semibold hover:underline">
                  {lang === 'ar' ? 'نسيت كلمة المرور؟' : lang === 'en' ? 'Forgot password?' : 'Mot de passe oublié ?'}
                </button>
              </div>
              <div className="relative">
                <Lock className={`absolute ${lang === 'ar' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 h-5 w-5 text-navy-400`} />
                <input
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`input ${lang === 'ar' ? 'pr-12 pl-12' : 'pl-12 pr-12'}`}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className={`absolute ${lang === 'ar' ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-700`}
                >
                  {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full h-14 text-base group flex items-center justify-center gap-2">
              {lang === 'ar' ? 'تسجيل الدخول' : lang === 'en' ? 'Sign in' : 'Connexion'}
              {lang === 'ar' ? (
                <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
              ) : (
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-navy-100 dark:bg-navy-800" />
            <span className="text-xs text-navy-400 font-medium">
              {lang === 'ar' ? 'أو' : lang === 'en' ? 'OR' : 'OU'}
            </span>
            <div className="flex-1 h-px bg-navy-100 dark:bg-navy-800" />
          </div>

          <button
            onClick={() => setView('register')}
            className="btn-outline w-full h-14 text-base"
          >
            {lang === 'ar' ? 'إنشاء حساب جديد' : lang === 'en' ? 'Create an account' : 'Créer un compte'}
          </button>
        </div>
      </div>
    </div>
  );
}