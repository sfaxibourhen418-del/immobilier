import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '@/store';

const MONTHS_FR = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
];

const MONTHS_AR = [
  'جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان',
  'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
];

const DAYS_FR = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const DAYS_AR = ['إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت', 'أحد'];

// Mock reserved dates
const reservedRanges = [
  [new Date(2026, 7, 5), new Date(2026, 7, 10)],
  [new Date(2026, 7, 22), new Date(2026, 7, 26)],
];

function isReserved(d: Date) {
  return reservedRanges.some(([s, e]) => d >= s && d <= e);
}

function sameDay(a: Date | null, b: Date | null) {
  if (!a || !b) return false;
  return a.toDateString() === b.toDateString();
}

function isInRange(d: Date, start: Date | null, end: Date | null) {
  if (!start || !end) return false;
  return d > start && d < end;
}

export default function ReservationCalendar({
  pricePerNight,
  onDatesChange,
}: {
  pricePerNight: number;
  onDatesChange?: (start: Date | null, end: Date | null) => void;
}) {
  const { lang, t } = useApp();
  const MONTHS = lang === 'ar' ? MONTHS_AR : MONTHS_FR;
  const DAYS = lang === 'ar' ? DAYS_AR : DAYS_FR;

  const today = new Date(2026, 6, 1);
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [start, setStart] = useState<Date | null>(null);
  const [end, setEnd] = useState<Date | null>(null);

  const days = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1);
    const dayOfWeek = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < dayOfWeek; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(viewYear, viewMonth, d));
    return cells;
  }, [viewMonth, viewYear]);

  const nights = useMemo(() => {
    if (!start || !end) return 0;
    return Math.round((end.getTime() - start.getTime()) / 86400000);
  }, [start, end]);

  const total = nights * pricePerNight;

  const handleDayClick = (d: Date) => {
    if (isReserved(d)) return;
    if (!start || (start && end)) {
      setStart(d);
      setEnd(null);
      onDatesChange?.(d, null);
    } else if (d < start) {
      setStart(d);
      onDatesChange?.(d, null);
    } else {
      setEnd(d);
      onDatesChange?.(start, d);
    }
  };

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else setViewMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else setViewMonth((m) => m + 1);
  };

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-navy-800">
          {MONTHS[viewMonth]} {viewYear}
        </h3>
        <div className="flex gap-1">
          <button onClick={prevMonth} className="btn-ghost p-2 rounded-lg" aria-label="Mois précédent">
            {lang === 'ar' ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </button>
          <button onClick={nextMonth} className="btn-ghost p-2 rounded-lg" aria-label="Mois suivant">
            {lang === 'ar' ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-xs font-semibold text-navy-400 py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((d, i) => {
          if (!d) return <div key={i} />;
          const reserved = isReserved(d);
          const isStart = sameDay(d, start);
          const isEnd = sameDay(d, end);
          const inRange = isInRange(d, start, end);
          const selected = isStart || isEnd;

          return (
            <button
              key={i}
              onClick={() => handleDayClick(d)}
              disabled={reserved}
              className={`aspect-square rounded-lg text-sm font-medium transition-all relative
                ${reserved ? 'bg-danger/10 text-danger/60 cursor-not-allowed line-through' : ''}
                ${selected ? 'bg-gold-400 text-navy-900 font-bold shadow-soft' : ''}
                ${inRange ? 'bg-gold-400/30 text-navy-700' : ''}
                ${!reserved && !selected && !inRange ? 'hover:bg-navy-50 text-navy-700' : ''}
              `}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-navy-100 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-danger/20" /> {lang === 'ar' ? 'محجوز' : 'Réservé'}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-white border border-navy-200" /> {lang === 'ar' ? 'متاح' : 'Disponible'}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-gold-400" /> {lang === 'ar' ? 'محدد' : 'Sélectionné'}
        </span>
      </div>

      {nights > 0 && (
        <div className="mt-4 p-4 rounded-xl bg-navy-50 animate-fade-in">
          <div className="flex justify-between text-sm text-navy-600 mb-1">
            <span>{pricePerNight} DT × {nights} {lang === 'ar' ? 'ليالٍ' : 'nuits'}</span>
            <span className="font-semibold">{total} DT</span>
          </div>
          <div className="flex justify-between text-sm text-navy-600 mb-2">
            <span>{lang === 'ar' ? 'رسوم الخدمة' : 'Frais de service'}</span>
            <span className="font-semibold">{Math.round(total * 0.08)} DT</span>
          </div>
          <div className="flex justify-between font-display font-bold text-navy-800 pt-2 border-t border-navy-200">
            <span>{lang === 'ar' ? 'المجموع' : 'Total'}</span>
            <span>{total + Math.round(total * 0.08)} DT</span>
          </div>
        </div>
      )}
    </div>
  );
}