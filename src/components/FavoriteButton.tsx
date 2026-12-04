import { Heart } from 'lucide-react';
import { useApp } from '@/store';

export default function FavoriteButton({
  id,
  size = 'md',
}: {
  id: string;
  size?: 'sm' | 'md';
}) {
  const { isFavorite, toggleFavorite, lang } = useApp();
  const active = isFavorite(id);
  const icon = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const pad = size === 'sm' ? 'p-2' : 'p-2.5';

  const ariaLabel = lang === 'ar'
    ? (active ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة')
    : (active ? 'Retirer des favoris' : 'Ajouter aux favoris');

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite(id);
      }}
      aria-label={ariaLabel}
      className={`${pad} rounded-full bg-white/90 backdrop-blur shadow-soft transition-all hover:scale-110 active:scale-95 ${
        active ? 'text-danger' : 'text-navy-400 hover:text-navy-700'
      }`}
    >
      <Heart className={`${icon} ${active ? 'fill-danger' : ''}`} />
    </button>
  );
}