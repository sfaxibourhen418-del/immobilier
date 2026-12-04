import { Star, MapPin, BedDouble, Maximize, ArrowRight } from 'lucide-react';
import type { Property } from '@/types';
import { useApp } from '@/store';
import FavoriteButton from './FavoriteButton';

export default function PropertyCard({ property }: { property: Property }) {
  const { openProperty, t, lang } = useApp();

  return (
    <article
      onClick={() => openProperty(property.id)}
      className="card group cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-float"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 to-transparent" />
        <div className={`absolute top-3 ${lang === 'ar' ? 'left-3' : 'right-3'}`}>
          <FavoriteButton id={property.id} />
        </div>
        <div className={`absolute top-3 ${lang === 'ar' ? 'right-3' : 'left-3'} flex gap-2`}>
          <span className="chip bg-white/90 backdrop-blur text-navy-800">
            {property.type}
          </span>
          {!property.available && (
            <span className="chip bg-danger text-white">
              {lang === 'ar' ? 'غير متاح' : 'Indisponible'}
            </span>
          )}
        </div>
        <div className={`absolute bottom-3 ${lang === 'ar' ? 'right-3' : 'left-3'} flex items-center gap-1.5 text-white`}>
          <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
          <span className="font-bold text-sm">{property.rating}</span>
          <span className="text-white/80 text-xs">({property.reviews})</span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-bold text-navy-800 leading-snug line-clamp-1">
            {property.title}
          </h3>
        </div>
        <p className="flex items-center gap-1 text-sm text-navy-400 mt-1">
          <MapPin className="h-3.5 w-3.5" />
          {property.city}
        </p>

        <div className="flex items-center gap-4 mt-4 text-sm text-navy-500">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-navy-300" />
            {property.bedrooms} {lang === 'ar' ? 'غرف' : 'ch.'}
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize className="h-4 w-4 text-navy-300" />
            {property.surface} m²
          </span>
        </div>

        <div className="flex items-end justify-between mt-4 pt-4 border-t border-navy-100">
          <div>
            <span className="font-display text-2xl font-extrabold text-navy-800">
              {property.price} DT
            </span>
            <span className="text-sm text-navy-400"> / {t('night')}</span>
          </div>
          <span className="btn-ghost text-sm text-gold-700 group-hover:bg-gold-50 flex items-center gap-1">
            {t('details')}
            <ArrowRight className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          </span>
        </div>
      </div>
    </article>
  );
}