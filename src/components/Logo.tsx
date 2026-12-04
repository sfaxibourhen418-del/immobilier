import { Building2 } from 'lucide-react';
import { useApp } from '@/store';

export default function Logo({
  size = 'md',
  light = false,
}: {
  size?: 'sm' | 'md' | 'lg';
  light?: boolean;
}) {
  const { lang } = useApp();
  const dims = { sm: 'h-8 w-8', md: 'h-10 w-10', lg: 'h-14 w-14' }[size];
  const text = { sm: 'text-lg', md: 'text-xl', lg: 'text-3xl' }[size];

  return (
    <div className={`flex items-center gap-2.5 ${lang === 'ar' ? 'flex-row-reverse text-right' : 'text-left'}`}>
      <div
        className={`${dims} rounded-xl bg-gradient-to-br from-navy-800 to-navy-900 dark:from-navy-700 dark:to-navy-800 grid place-items-center shadow-soft shrink-0`}
      >
        <Building2 className="h-1/2 w-1/2 text-gold-400" strokeWidth={2.2} />
      </div>
      <div className="leading-none">
        <span
          className={`font-display ${text} font-extrabold tracking-tight block ${
            light ? 'text-white' : 'text-navy-800 dark:text-white'
          }`}
        >
          Estate
        </span>
        <span
          className={`block text-[10px] font-semibold tracking-[0.2em] uppercase mt-1 ${
            light ? 'text-gold-300' : 'text-gold-500'
          }`}
        >
          Premium
        </span>
      </div>
    </div>
  );
}