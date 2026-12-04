import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, MapPin, Calendar, Clock } from 'lucide-react';
import { useApp } from '@/store';
import { properties } from '@/data';
import PaymentForm from '@/components/PaymentForm';

export default function Payment() {
  const { selectedPropertyId, selectedBookingDates, setView, lang } = useApp();
  const property = properties.find((p) => p.id === selectedPropertyId);

  const nights =
    selectedBookingDates.start && selectedBookingDates.end
      ? Math.round(
          (selectedBookingDates.end.getTime() - selectedBookingDates.start.getTime()) / 86400000
        )
      : 4;
  const price = property?.price ?? 320;
  const total = nights * price;
  const fees = Math.round(total * 0.08);
  const grandTotal = total + fees;

  const fmtDate = (d: Date | null) => {
    if (!d) return lang === 'ar' ? '12 أغسطس — 18 أغسطس' : '12 août — 18 août';
    return d.toLocaleDateString(lang === 'ar' ? 'ar-TN' : lang === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'short' });
  };

  if (!property) {
    return (
      <div className="card p-12 text-center bg-white dark:bg-navy-900 border dark:border-navy-800">
        <p className="text-navy-400">
          {lang === 'ar' ? 'لا توجد حجز جاري.' : lang === 'en' ? 'No active reservation.' : 'Aucune réservation en cours.'}
        </p>
        <button onClick={() => setView('dashboard')} className="btn-gold mt-4">
          {lang === 'ar' ? 'عرض العقارات' : lang === 'en' ? 'View properties' : 'Voir les biens'}
        </button>
      </div>
    );
  }

  return (
    <div className={`max-w-4xl mx-auto space-y-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
      <button
        onClick={() => setView('property')}
        className="flex items-center gap-1.5 text-navy-500 dark:text-navy-400 hover:text-navy-800 dark:hover:text-white font-semibold text-sm"
      >
        {lang === 'ar' ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        {lang === 'ar' ? 'العودة إلى العقار' : lang === 'en' ? 'Back to property' : 'Retour au bien'}
      </button>

      <h1 className="font-display text-2xl font-extrabold text-navy-800 dark:text-white">
        {lang === 'ar' ? 'إتمام الدفع' : lang === 'en' ? 'Finalize payment' : 'Finaliser le paiement'}
      </h1>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Payment form */}
        <div className="lg:col-span-3 order-2 lg:order-1">
          <PaymentForm total={grandTotal} onPay={() => {}} />
        </div>

        {/* Summary */}
        <div className="lg:col-span-2 order-1 lg:order-2">
          <div className="card p-6 sticky top-20 bg-white dark:bg-navy-900 border dark:border-navy-800">
            <h3 className="font-display font-bold text-navy-800 dark:text-white mb-4">
              {lang === 'ar' ? 'ملخص الحجز' : lang === 'en' ? 'Booking summary' : 'Résumé de réservation'}
            </h3>

            <div className="flex gap-3 mb-4">
              <img
                src={property.image}
                alt={property.title}
                className="h-20 w-20 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="font-semibold text-navy-800 dark:text-white line-clamp-1">{property.title}</p>
                <p className="flex items-center gap-1 text-sm text-navy-400 mt-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {property.city}
                </p>
              </div>
            </div>

            <div className="space-y-3 py-4 border-y border-navy-100 dark:border-navy-800">
              <div className="flex items-center gap-3 text-sm">
                <div className="h-9 w-9 rounded-lg bg-navy-50 dark:bg-navy-800 grid place-items-center text-navy-700 dark:text-navy-300">
                  <Calendar className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-navy-400 text-xs">{lang === 'ar' ? 'التواريخ' : lang === 'en' ? 'Dates' : 'Dates'}</p>
                  <p className="font-semibold text-navy-800 dark:text-white">
                    {fmtDate(selectedBookingDates.start)} — {fmtDate(selectedBookingDates.end)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="h-9 w-9 rounded-lg bg-navy-50 dark:bg-navy-800 grid place-items-center text-navy-700 dark:text-navy-300">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-navy-400 text-xs">{lang === 'ar' ? 'المدة' : lang === 'en' ? 'Duration' : 'Durée'}</p>
                  <p className="font-semibold text-navy-800 dark:text-white">
                    {nights} {lang === 'ar' ? 'ليالٍ' : lang === 'en' ? 'nights' : 'nuits'}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4">
              <div className="flex justify-between text-sm text-navy-600 dark:text-navy-300">
                <span>{price} DT × {nights} {lang === 'ar' ? 'ليالٍ' : lang === 'en' ? 'nights' : 'nuits'}</span>
                <span className="font-semibold">{total} DT</span>
              </div>
              <div className="flex justify-between text-sm text-navy-600 dark:text-navy-300">
                <span>{lang === 'ar' ? 'رسوم الخدمة' : lang === 'en' ? 'Service fees' : 'Frais de service'}</span>
                <span className="font-semibold">{fees} DT</span>
              </div>
              <div className="flex justify-between text-sm text-navy-600 dark:text-navy-300">
                <span>{lang === 'ar' ? 'الضرائب' : lang === 'en' ? 'Taxes' : 'Taxes'}</span>
                <span className="font-semibold">0 DT</span>
              </div>
              <div className="flex justify-between font-display font-bold text-navy-800 dark:text-white pt-3 border-t border-navy-200 dark:border-navy-800 text-lg">
                <span>{lang === 'ar' ? 'المبلغ الإجمالي' : lang === 'en' ? 'Grand total' : 'Montant final'}</span>
                <span>{grandTotal} DT</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 p-3 rounded-xl bg-success/5 dark:bg-success/10 text-success text-sm font-medium">
              <Check className="h-4 w-4 shrink-0" />
              {lang === 'ar' 
                ? 'إلغاء مجاني حتى 48 ساعة قبل الموعد' 
                : lang === 'en' 
                ? 'Free cancellation up to 48h before' 
                : "Annulation gratuite jusqu'à 48h avant"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}