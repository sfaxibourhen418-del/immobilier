import { MapPin, Navigation } from 'lucide-react';
import type { Property } from '@/types';
import { useApp } from '@/store';
import { useState } from 'react';

export default function MapComponent({
  properties = [],
  height = 'h-96',
  onSelect,
}: {
  properties?: Property[];
  height?: string;
  onSelect?: (id: string) => void;
}) {
  const { lang } = useApp();
  
  // اختيار الدار النشطة حالياً على الخريطة
  const [selectedProperty, setSelectedProperty] = useState<Property>(properties[0] || {});

  // إذا تم إضافة دار جديدة، نأخذ إحداثياتها أو نلجأ للمركز الافتراضي
  const lat = (selectedProperty as any)?.lat || 36.8065;
  const lng = (selectedProperty as any)?.lng || 10.1815;

  const mapSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=14&output=embed`;

  return (
    <div className={`relative w-full ${height} rounded-2xl overflow-hidden border border-navy-100 dark:border-navy-800 shadow-card z-0 flex flex-col`}>
      
      {/* الخريطة تتحدث تلقائياً حسب الدار المختارة */}
      <div className="relative w-full h-full flex-1">
        <iframe
          title="Smart Property Map"
          src={mapSrc}
          className="w-full h-full border-0"
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        {selectedProperty && selectedProperty.title && (
          <div className="absolute top-3 right-3 bg-white/95 dark:bg-navy-900/95 backdrop-blur p-3 rounded-2xl shadow-lg border border-navy-100 dark:border-navy-800 max-w-xs flex items-center gap-3">
            {selectedProperty.image && (
              <img src={selectedProperty.image} alt={selectedProperty.title} className="w-12 h-12 rounded-xl object-cover" />
            )}
            <div>
              <h5 className="font-bold text-xs text-navy-900 dark:text-white line-clamp-1">{selectedProperty.title}</h5>
              <p className="text-xs font-semibold text-gold-600">{selectedProperty.price} DT / ليلة</p>
            </div>
            <button 
              onClick={() => onSelect?.(selectedProperty.id)}
              className="bg-navy-900 text-white text-xs px-2.5 py-1.5 rounded-xl font-medium hover:bg-navy-800 transition"
            >
              {lang === 'ar' ? 'التفاصيل' : 'Voir'}
            </button>
          </div>
        )}
      </div>

      {/* شريط يحتوي على كل الديار (القديمة والجديدة المضافة) */}
      <div className="bg-white/90 dark:bg-navy-900/90 backdrop-blur p-3 border-t border-navy-100 dark:border-navy-800 flex gap-3 overflow-x-auto no-scrollbar">
        {properties.map((p) => {
          const isSelected = p.id === selectedProperty?.id;
          return (
            <button
              key={p.id}
              onClick={() => setSelectedProperty(p)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap shadow-sm ${
                isSelected 
                  ? 'bg-navy-900 text-white dark:bg-gold-400 dark:text-navy-900 scale-105' 
                  : 'bg-navy-50 text-navy-800 dark:bg-navy-800 dark:text-slate-200 hover:bg-navy-100'
              }`}
            >
              <Navigation className={`h-3 w-3 ${isSelected ? 'text-gold-400 dark:text-navy-900' : 'text-gold-500'}`} />
              <span>{p.title}</span>
              <span className="opacity-75">({p.price} DT)</span>
            </button>
          );
        })}
      </div>

      <div className={`absolute top-3 ${lang === 'ar' ? 'left-3' : ''} card px-3 py-2 flex items-center gap-2 text-xs font-semibold text-navy-600 dark:text-navy-300 bg-white/90 dark:bg-navy-900/90 backdrop-blur shadow-md pointer-events-none`}>
        <MapPin className="h-4 w-4 text-gold-500"/>
        {lang === 'ar' ? 'خريطة الديار واللوكيشن' : 'Carte des logements'}
      </div>
    </div>
  );
}