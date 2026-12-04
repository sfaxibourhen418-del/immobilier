import { Heart, Trash2, MapPin } from 'lucide-react';
import { useApp } from '@/store';
import { properties } from '@/data';
import PropertyCard from '@/components/PropertyCard';

export default function Favorites() {
  const { favorites, toggleFavorite, openProperty, setView, lang } = useApp();
  const favProperties = properties.filter((p) => favorites.includes(p.id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy-800 dark:text-white">
          {lang === 'ar' ? 'المفضلة' : lang === 'en' ? 'My Favorites' : 'Mes favoris'}
        </h1>
        <p className="text-navy-400 mt-1">
          {lang === 'ar' ? (
            <>{favProperties.length} عقار محروس</>
          ) : lang === 'en' ? (
            <>{favProperties.length} saved propert{favProperties.length > 1 ? 'ies' : 'y'}</>
          ) : (
            <>{favProperties.length} bien{favProperties.length > 1 ? 's' : ''} sauvegardé{favProperties.length > 1 ? 's' : ''}</>
          )}
        </p>
      </div>

      {favProperties.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="h-16 w-16 rounded-full bg-navy-50 dark:bg-navy-800 grid place-items-center mx-auto mb-4">
            <Heart className="h-8 w-8 text-navy-300 dark:text-navy-500" />
          </div>
          <p className="text-navy-400 mb-4">
            {lang === 'ar' 
              ? 'ليس لديك أي عقارات في المفضلة بعد.' 
              : lang === 'en' 
              ? 'You have no favorites yet.' 
              : "Vous n'avez pas encore de favoris."}
          </p>
          <button onClick={() => setView('dashboard')} className="btn-gold">
            {lang === 'ar' ? 'استكشاف العقارات' : lang === 'en' ? 'Explore properties' : 'Explorer les biens'}
          </button>
        </div>
      ) : (
        <>
          {/* List view (compact) */}
          <div className="space-y-3 lg:hidden">
            {favProperties.map((p) => (
              <div
                key={p.id}
                onClick={() => openProperty(p.id)}
                className="card flex gap-3 p-3 cursor-pointer hover:shadow-float transition-shadow bg-white dark:bg-navy-900 border dark:border-navy-800"
              >
                <img src={p.image} alt={p.title} className="h-20 w-20 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-navy-800 dark:text-white line-clamp-1">{p.title}</p>
                  <p className="flex items-center gap-1 text-sm text-navy-400 mt-0.5">
                    <MapPin className="h-3.5 w-3.5" /> {p.city}
                  </p>
                  <p className="font-display font-bold text-navy-800 dark:text-white mt-1">
                    {p.price} DT<span className="text-sm font-normal text-navy-400"> / {lang === 'ar' ? 'ليلة' : lang === 'en' ? 'night' : 'nuit'}</span>
                  </p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(p.id); }}
                  className="btn-ghost p-2 rounded-lg text-danger self-start hover:bg-danger/10"
                  aria-label={lang === 'ar' ? 'حذف من المفضلة' : 'Supprimer'}
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Grid view (desktop) */}
          <div className="hidden lg:grid grid-cols-2 xl:grid-cols-3 gap-5">
            {favProperties.map((p) => (
              <div key={p.id} className="relative">
                <PropertyCard property={p} />
                <button
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(p.id); }}
                  className={`absolute top-3 ${lang === 'ar' ? 'right-3' : 'left-3'} z-10 p-2 rounded-full bg-white/90 dark:bg-navy-900/90 backdrop-blur shadow-soft text-danger hover:scale-110 transition-transform`}
                  aria-label={lang === 'ar' ? 'حذف من المفضلة' : 'Supprimer des favoris'}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}