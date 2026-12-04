import { Search, X } from 'lucide-react';
import { useApp } from '@/store';

export default function SearchBar({
  value,
  onChange,
  onSearch,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  onSearch?: () => void;
  placeholder?: string;
}) {
  const { lang, t } = useApp();
  const defaultPlaceholder = lang === 'ar' ? 'ابحث عن مدينة أو نوع عقار...' : 'Rechercher une ville, un type de bien…';

  return (
    <div className="relative w-full">
      <Search className={`absolute ${lang === 'ar' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 h-5 w-5 text-navy-400 pointer-events-none`} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch?.()}
        placeholder={placeholder || defaultPlaceholder}
        className={`input ${lang === 'ar' ? 'pr-12 pl-28' : 'pl-12 pr-28'} h-14 text-base font-medium shadow-soft`}
      />
      <div className={`absolute ${lang === 'ar' ? 'left-2' : 'right-2'} top-1/2 -translate-y-1/2 flex items-center gap-1`}>
        {value && (
          <button
            onClick={() => onChange('')}
            className="p-2 rounded-lg text-navy-400 hover:bg-navy-50"
            aria-label={lang === 'ar' ? 'مسح' : 'Effacer'}
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <button onClick={onSearch} className="btn-gold h-10 px-4 text-sm">
          {t('search')}
        </button>
      </div>
    </div>
  );
}