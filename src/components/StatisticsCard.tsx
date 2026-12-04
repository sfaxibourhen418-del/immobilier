import type { ReactNode } from 'react';
import { useApp } from '@/store';

export default function StatisticsCard({
  icon,
  label,
  value,
  trend,
  accent = 'navy',
}: {
  icon: ReactNode;
  label: string;
  value: string;
  trend?: string;
  accent?: 'navy' | 'gold' | 'success' | 'danger';
}) {
  const { lang } = useApp();
  const accents = {
    navy: 'bg-navy-800 text-white',
    gold: 'bg-gold-400 text-navy-900',
    success: 'bg-success/10 text-success',
    danger: 'bg-danger/10 text-danger',
  }[accent];

  return (
    <div className={`card p-5 flex items-center gap-4 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
      <div className={`h-12 w-12 rounded-xl grid place-items-center shrink-0 ${accents}`}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-navy-400 font-medium truncate">{label}</p>
        <p className="font-display text-2xl font-extrabold text-navy-800 leading-tight">
          {value}
        </p>
        {trend && <p className="text-xs text-success font-semibold mt-0.5">{trend}</p>}
      </div>
    </div>
  );
}