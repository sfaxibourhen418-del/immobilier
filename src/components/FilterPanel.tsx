import { useState } from 'react';
import { SlidersHorizontal, ChevronDown, MapPin, Home, BedDouble, Check } from 'lucide-react';
import { cities, propertyTypes } from '@/data';
import { useApp } from '@/store';

export interface Filters {
  city: string;
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
  type: string;
  availableOnly: boolean;
}

export const defaultFilters: Filters = {
  city: '',
  minPrice: '',
  maxPrice: '',
  bedrooms: '',
  type: '',
  availableOnly: false,
};

export default function FilterPanel({
  filters,
  onChange,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
}) {
  const { t, lang } = useApp();
  const [open, setOpen] = useState(false);

  const update = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });
  const activeCount = Object.values(filters).filter(
    (v) => v === true || (v !== '' && v !== false)
  ).length;

  return (
    <div className="card overflow-visible">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-5 py-4"
      >
        <span className="flex items-center gap-2 font-semibold text-navy-800">
          <SlidersHorizontal className="h-5 w-5 text-gold-500" />
          {lang === 'ar' ? 'التصفية' : 'Filtres'}
          {activeCount > 0 && (
            <span className="chip bg-gold-400/20 text-gold-700">{activeCount}</span>
          )}
        </span>
        <ChevronDown
          className={`h-5 w-5 text-navy-400 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="px-5 pb-5 pt-1 border-t border-navy-100 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            <Field label={lang === 'ar' ? 'المدينة' : 'Ville'} icon={<MapPin className="h-4 w-4" />}>
              <select
                value={filters.city}
                onChange={(e) => update({ city: e.target.value })}
                className="input py-2.5"
              >
                <option value="">{lang === 'ar' ? 'جميع المدن' : 'Toutes les villes'}</option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={lang === 'ar' ? 'نوع العقار' : 'Type de logement'} icon={<Home className="h-4 w-4" />}>
              <select
                value={filters.type}
                onChange={(e) => update({ type: e.target.value })}
                className="input py-2.5"
              >
                <option value="">{lang === 'ar' ? 'جميع الأنواع' : 'Tous les types'}</option>
                {propertyTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={lang === 'ar' ? 'الحد الأدنى لغرف النوم' : 'Chambres min.'} icon={<BedDouble className="h-4 w-4" />}>
              <select
                value={filters.bedrooms}
                onChange={(e) => update({ bedrooms: e.target.value })}
                className="input py-2.5"
              >
                <option value="">{lang === 'ar' ? 'غير مهم' : 'Indifférent'}</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </Field>

            <Field label={lang === 'ar' ? 'الحد الأدنى للسعر (دينار)' : 'Prix minimum (DT)'}>
              <input
                type="number"
                value={filters.minPrice}
                onChange={(e) => update({ minPrice: e.target.value })}
                placeholder="0"
                className="input py-2.5"
              />
            </Field>

            <Field label={lang === 'ar' ? 'الحد الأقصى للسعر (دينار)' : 'Prix maximum (DT)'}>
              <input
                type="number"
                value={filters.maxPrice}
                onChange={(e) => update({ maxPrice: e.target.value })}
                placeholder="500"
                className="input py-2.5"
              />
            </Field>

            <div className="flex items-end">
              <label className="flex items-center gap-3 cursor-pointer select-none py-2.5">
                <button
                  type="button"
                  onClick={() => update({ availableOnly: !filters.availableOnly })}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    filters.availableOnly ? 'bg-success' : 'bg-navy-200'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      filters.availableOnly ? 'translate-x-5' : 'translate-x-0.5'
                    }`}
                  />
                </button>
                <span className="flex items-center gap-1.5 text-sm font-medium text-navy-700">
                  <Check className="h-4 w-4 text-success" />
                  {lang === 'ar' ? 'المتاحة فقط' : 'Disponibles uniquement'}
                </span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-5">
            <button
              onClick={() => onChange(defaultFilters)}
              className="btn-ghost text-sm"
            >
              {lang === 'ar' ? 'إعادة تعيين' : 'Réinitialiser'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-xs font-semibold text-navy-500 mb-1.5">
        {icon}
        {label}
      </label>
      {children}
    </div>
  );
}