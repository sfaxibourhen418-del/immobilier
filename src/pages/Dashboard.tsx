import { useState, useMemo } from 'react';
import { Users, Home, MapPin, SlidersHorizontal, List, Map } from 'lucide-react';
import { useApp } from '@/store';
import { properties } from '@/data';
import SearchBar from '@/components/SearchBar';
import FilterPanel, { defaultFilters, type Filters } from '@/components/FilterPanel';
import PropertyCard from '@/components/PropertyCard';
import StatisticsCard from '@/components/StatisticsCard';
import MapComponent from '@/components/MapComponent';

export default function Dashboard() {
  const { openProperty, lang } = useApp();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [showMap, setShowMap] = useState(false);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (query) {
        const q = query.toLowerCase();
        if (!p.title.toLowerCase().includes(q) && !p.city.toLowerCase().includes(q))
          return false;
      }
      if (filters.city && p.city !== filters.city) return false;
      if (filters.type && p.type !== filters.type) return false;
      if (filters.bedrooms && p.bedrooms < parseInt(filters.bedrooms)) return false;
      if (filters.minPrice && p.price < parseInt(filters.minPrice)) return false;
      if (filters.maxPrice && p.price > parseInt(filters.maxPrice)) return false;
      if (filters.availableOnly && !p.available) return false;
      return true;
    });
  }, [query, filters]);

  return (
    <div className="space-y-6">
      {/* Hero search */}
      <section className="relative overflow-hidden rounded-2xl bg-navy-900 text-white p-6 sm:p-10 shadow-card">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900/90 to-navy-900/70" />
        <div className="relative space-y-4">
          <div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight">
              {lang === 'ar' ? 'ابحث عن عقارك القادم' : lang === 'en' ? 'Find your next home' : 'Trouvez votre prochain logement'}
            </h1>
            <p className="text-navy-200 mt-2">
              {lang === 'ar' 
                ? 'عقارات مميزة مختارة بعناية في جميع أنحاء البلاد.' 
                : lang === 'en' 
                ? 'Handpicked premium properties across the country.' 
                : 'Des biens premium sélectionnés à travers tout le pays.'}
            </p>
          </div>
          <SearchBar value={query} onChange={setQuery} onSearch={() => {}} />
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatisticsCard
          icon={<Users className="h-6 w-6" />}
          label={lang === 'ar' ? 'المستخدمون النشطون' : lang === 'en' ? 'Active Users' : 'Utilisateurs actifs'}
          value="2 480"
          trend={lang === 'ar' ? '+12% هذا الشهر' : lang === 'en' ? '+12% this month' : '+12% ce mois'}
          accent="navy"
        />
        <StatisticsCard
          icon={<Home className="h-6 w-6" />}
          label={lang === 'ar' ? 'العقارات المتاحة' : lang === 'en' ? 'Available Properties' : 'Biens disponibles'}
          value="852"
          trend={lang === 'ar' ? '+8% هذا الشهر' : lang === 'en' ? '+8% this month' : '+8% ce mois'}
          accent="gold"
        />
        <StatisticsCard
          icon={<MapPin className="h-6 w-6" />}
          label={lang === 'ar' ? 'المدن المغطاة' : lang === 'en' ? 'Covered Cities' : 'Villes couvertes'}
          value="12"
          accent="success"
        />
      </section>

      {/* Filters */}
      <FilterPanel filters={filters} onChange={setFilters} />

      {/* Map toggle + results */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-bold text-navy-800 dark:text-white">
            {lang === 'ar' ? (
              <>{filtered.length} عقار تم العثور عليه</>
            ) : lang === 'en' ? (
              <>{filtered.length} property{filtered.length > 1 ? 'ies' : 'y'} found</>
            ) : (
              <>{filtered.length} bien{filtered.length > 1 ? 's' : ''} trouvé{filtered.length > 1 ? 's' : ''}</>
            )}
          </h2>
          <button
            onClick={() => setShowMap(!showMap)}
            className="btn-outline text-sm py-2 flex items-center gap-1.5"
          >
            {showMap ? <List className="h-4 w-4" /> : <Map className="h-4 w-4" />}
            {showMap 
              ? (lang === 'ar' ? 'القائمة' : lang === 'en' ? 'List' : 'Liste') 
              : (lang === 'ar' ? 'الخريطة' : lang === 'en' ? 'Map' : 'Carte')}
          </button>
        </div>

        {showMap ? (
          <div className="space-y-4">
            <MapComponent properties={filtered} onSelect={openProperty} height="h-[32rem]" />
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="card p-12 text-center">
            <p className="text-navy-400">
              {lang === 'ar' 
                ? 'لا توجد عقارات تطابق معايير بحثك.' 
                : lang === 'en' 
                ? 'No properties match your criteria.' 
                : 'Aucun bien ne correspond à vos critères.'}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}