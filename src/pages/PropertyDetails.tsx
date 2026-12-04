import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Wifi,
  Car,
  Snowflake,
  Waves,
  Trees,
  MessageSquare,
  Calendar,
  Check,
} from 'lucide-react';
import { useApp } from '@/store';
import { properties } from '@/data';
import FavoriteButton from '@/components/FavoriteButton';
import ReservationCalendar from '@/components/ReservationCalendar';
import MapComponent from '@/components/MapComponent';

export default function PropertyDetails() {
  const { selectedPropertyId, setView, openProperty, lang } = useApp();
  const property = properties.find((p) => p.id === selectedPropertyId);
  const [activeImg, setActiveImg] = useState(0);
  const [dates, setDates] = useState<{ start: Date | null; end: Date | null }>({
    start: null,
    end: null,
  });

  if (!property) {
    return (
      <div className="card p-12 text-center bg-white dark:bg-navy-900 border dark:border-navy-800">
        <p className="text-navy-400">
          {lang === 'ar' ? 'العقار غير موجود.' : lang === 'en' ? 'Property not found.' : 'Bien introuvable.'}
        </p>
        <button onClick={() => setView('dashboard')} className="btn-gold mt-4">
          {lang === 'ar' ? 'العودة إلى الرئيسية' : lang === 'en' ? 'Back to home' : "Retour à l'accueil"}
        </button>
      </div>
    );
  }

  const nights =
    dates.start && dates.end
      ? Math.round((dates.end.getTime() - dates.start.getTime()) / 86400000)
      : 0;
  const total = nights * property.price;
  const fees = Math.round(total * 0.08);
  const grandTotal = total + fees;

  const amenities = [
    { key: 'wifi', label: 'Wi-Fi', icon: Wifi, on: property.amenities.wifi },
    { key: 'parking', label: 'Parking', icon: Car, on: property.amenities.parking },
    { key: 'ac', label: lang === 'ar' ? 'تكييف الهواء' : lang === 'en' ? 'Air conditioning' : 'Climatisation', icon: Snowflake, on: property.amenities.ac },
    { key: 'pool', label: lang === 'ar' ? 'مسبح' : lang === 'en' ? 'Pool' : 'Piscine', icon: Waves, on: property.amenities.pool },
    { key: 'garden', label: lang === 'ar' ? 'حديقة' : lang === 'en' ? 'Garden' : 'Jardin', icon: Trees, on: property.amenities.garden },
  ];

  return (
    <div className={`space-y-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
      <button
        onClick={() => setView('dashboard')}
        className="flex items-center gap-1.5 text-navy-500 dark:text-navy-400 hover:text-navy-800 dark:hover:text-white font-semibold text-sm"
      >
        {lang === 'ar' ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        {lang === 'ar' ? 'الرجوع' : lang === 'en' ? 'Back' : 'Retour'}
      </button>

      {/* Image slider */}
      <section className="card overflow-hidden bg-white dark:bg-navy-900 border dark:border-navy-800">
        <div className="relative h-72 sm:h-[28rem] overflow-hidden">
          <img
            src={property.gallery[activeImg]}
            alt={property.title}
            className="h-full w-full object-cover transition-opacity duration-300"
          />
          <div className={`absolute top-4 ${lang === 'ar' ? 'left-4' : 'right-4'}`}>
            <FavoriteButton id={property.id} />
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {property.gallery.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`h-2 rounded-full transition-all ${
                  activeImg === i ? 'w-8 bg-gold-400' : 'w-2 bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
        <div className="flex gap-2 p-3 overflow-x-auto no-scrollbar">
          {property.gallery.map((g, i) => (
            <button
              key={i}
              onClick={() => setActiveImg(i)}
              className={`h-16 w-24 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                activeImg === i ? 'border-gold-400' : 'border-transparent opacity-70'
              }`}
            >
              <img src={g} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="card p-6 bg-white dark:bg-navy-900 border dark:border-navy-800">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="chip bg-gold-400/20 text-gold-700 dark:text-gold-400 mb-2">{property.type}</span>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-800 dark:text-white">
                  {property.title}
                </h1>
                <p className="flex items-center gap-1.5 text-navy-400 mt-2">
                  <MapPin className="h-4 w-4 shrink-0" />
                  {property.address}
                </p>
              </div>
              <div className="text-right shrink-0">
                <div className={`flex items-center gap-1 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Star className="h-5 w-5 fill-gold-400 text-gold-400" />
                  <span className="font-display font-bold text-xl text-navy-800 dark:text-white">
                    {property.rating}
                  </span>
                </div>
                <p className="text-xs text-navy-400">
                  {property.reviews} {lang === 'ar' ? 'تقييم' : lang === 'en' ? 'reviews' : 'avis'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-navy-100 dark:border-navy-800">
              <Stat icon={<BedDouble className="h-5 w-5" />} value={property.bedrooms} label={lang === 'ar' ? 'غرف النوم' : lang === 'en' ? 'Bedrooms' : 'Chambres'} />
              <Stat icon={<Bath className="h-5 w-5" />} value={property.bathrooms} label={lang === 'ar' ? 'الحمامات' : lang === 'en' ? 'Bathrooms' : 'Salles de bain'} />
              <Stat icon={<Maximize className="h-5 w-5" />} value={`${property.surface}m²`} label={lang === 'ar' ? 'المساحة' : lang === 'en' ? 'Surface' : 'Surface'} />
            </div>
          </div>

          {/* Description */}
          <div className="card p-6 bg-white dark:bg-navy-900 border dark:border-navy-800">
            <h2 className="font-display font-bold text-lg text-navy-800 dark:text-white mb-3">
              {lang === 'ar' ? 'الوصف' : lang === 'en' ? 'Description' : 'Description'}
            </h2>
            <p className="text-navy-600 dark:text-navy-300 leading-relaxed">{property.description}</p>
          </div>

          {/* Amenities */}
          <div className="card p-6 bg-white dark:bg-navy-900 border dark:border-navy-800">
            <h2 className="font-display font-bold text-lg text-navy-800 dark:text-white mb-4">
              {lang === 'ar' ? 'المرافق والتجهيزات' : lang === 'en' ? 'Amenities' : 'Équipements'}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {amenities.map((a) => (
                <div
                  key={a.key}
                  className={`flex items-center gap-3 p-3 rounded-xl ${
                    a.on 
                      ? 'bg-success/5 dark:bg-success/10 text-navy-700 dark:text-navy-200' 
                      : 'bg-navy-50 dark:bg-navy-800/50 text-navy-300 dark:text-navy-500'
                  }`}
                >
                  <a.icon className={`h-5 w-5 shrink-0 ${a.on ? 'text-success' : ''}`} />
                  <span className="font-medium text-sm truncate">{a.label}</span>
                  {a.on && <Check className={`h-4 w-4 text-success ${lang === 'ar' ? 'mr-auto' : 'ml-auto'} shrink-0`} />}
                </div>
              ))}
            </div>
          </div>

          {/* Map */}
          <div>
            <h2 className="font-display font-bold text-lg text-navy-800 dark:text-white mb-3">
              {lang === 'ar' ? 'الموقع الجغرافي' : lang === 'en' ? 'Location' : 'Localisation'}
            </h2>
            <MapComponent properties={[property]} onSelect={openProperty} height="h-72" />
          </div>
        </div>

        {/* Right: booking */}
        <div className="space-y-6">
          <div className="card p-6 sticky top-20 bg-white dark:bg-navy-900 border dark:border-navy-800">
            <div className={`flex items-baseline gap-1 mb-4 ${lang === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
              <span className="font-display text-3xl font-extrabold text-navy-800 dark:text-white">
                {property.price} DT
              </span>
              <span className="text-navy-400">/ {lang === 'ar' ? 'ليلة' : lang === 'en' ? 'night' : 'nuit'}</span>
            </div>

            <ReservationCalendar
              pricePerNight={property.price}
              onDatesChange={(s, e) => setDates({ start: s, end: e })}
            />

            {nights > 0 && (
              <div className="mt-4 space-y-3 animate-fade-in">
                <div className="p-4 rounded-xl bg-navy-50 dark:bg-navy-800/50 space-y-2">
                  <Row label={`${property.price} DT × ${nights} ${lang === 'ar' ? 'ليالٍ' : lang === 'en' ? 'nights' : 'nuits'}`} value={`${total} DT`} lang={lang} />
                  <Row label={lang === 'ar' ? 'رسوم الخدمة' : lang === 'en' ? 'Service fees' : 'Frais de service'} value={`${fees} DT`} lang={lang} />
                  <div className={`flex justify-between font-display font-bold text-navy-800 dark:text-white pt-2 border-t border-navy-200 dark:border-navy-700 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <span>{lang === 'ar' ? 'المجموع' : lang === 'en' ? 'Total' : 'Total'}</span>
                    <span>{grandTotal} DT</span>
                  </div>
                </div>

                <button
                  onClick={() => setView('payment')}
                  disabled={!property.available}
                  className={`w-full h-14 text-base font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
                    property.available
                      ? 'btn-gold'
                      : 'bg-danger/10 text-danger cursor-not-allowed'
                  }`}
                >
                  {property.available ? (
                    <>
                      <Calendar className="h-5 w-5" />
                      {lang === 'ar' ? `احجز الآن · ${grandTotal} دينار` : lang === 'en' ? `Book · ${grandTotal} DT` : `Réserver · ${grandTotal} DT`}
                    </>
                  ) : (
                    lang === 'ar' ? 'غير متاح في هذه التواريخ' : lang === 'en' ? 'Unavailable for these dates' : 'Indisponible pour ces dates'
                  )}
                </button>

                <button className="btn-outline w-full h-12 flex items-center justify-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  {lang === 'ar' ? 'مراسلة المالك' : lang === 'en' ? 'Contact owner' : 'Contacter le propriétaire'}
                </button>
              </div>
            )}

            {nights === 0 && (
              <p className="text-sm text-navy-400 text-center mt-4 flex items-center justify-center gap-1.5">
                <Calendar className="h-4 w-4 shrink-0" />
                {lang === 'ar' ? 'اختر تواريخ الحجز' : lang === 'en' ? 'Select your dates to book' : 'Sélectionnez vos dates pour réserver'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: React.ReactNode; label: string }) {
  return (
    <div className="text-center">
      <div className="h-11 w-11 rounded-xl bg-navy-50 dark:bg-navy-800 grid place-items-center mx-auto mb-2 text-navy-700 dark:text-navy-300">
        {icon}
      </div>
      <p className="font-display font-bold text-navy-800 dark:text-white">{value}</p>
      <p className="text-xs text-navy-400">{label}</p>
    </div>
  );
}

function Row({ label, value, lang }: { label: string; value: string; lang?: string }) {
  return (
    <div className={`flex justify-between text-sm text-navy-600 dark:text-navy-300 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
      <span>{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}