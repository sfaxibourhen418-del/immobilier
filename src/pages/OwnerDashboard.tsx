import { useState } from 'react';
import {
  Building2,
  CalendarCheck,
  TrendingUp,
  Plus,
  Pencil,
  Trash2,
  MapPin,
  Upload,
  Video,
  ExternalLink,
  X,
  Bed,
  Bath,
  Maximize,
  Wifi,
  Car,
  Snowflake,
  Waves,
  Trees,
  Sparkles,
} from 'lucide-react';
import { useApp } from '@/store';
import { ownerProperties } from '@/data';
import StatisticsCard from '@/components/StatisticsCard';
import ThreeHouseViewer from '@/components/ThreeHouseViewer';
import type { OwnerProperty } from '@/types';

interface ExtendedOwnerProperty extends OwnerProperty {
  description?: string;
  mapLink?: string;
  gallery?: string[];
  video?: string;
  rooms?: number;
  bathrooms?: number;
  surface?: number;
  amenities?: string[];
  images3D?: {
    avant: string | null;
    arriere: string | null;
    droite: string | null;
    gauche: string | null;
    garage: string | null;
    piscine: string | null;
  };
}

const INITIAL_FORM_STATE = {
  title: '',
  city: '',
  description: '',
  mapLink: '',
  price: '',
  rooms: '0',
  bathrooms: '0',
  surface: '0',
};

const DEFAULT_AMENITIES = ['Wi-Fi', 'Parking', 'Climatisation', 'Piscine', 'Jardin'];

export default function OwnerDashboard() {
  const { lang } = useApp();
  const [props, setProps] = useState<ExtendedOwnerProperty[]>(
    ownerProperties.map(p => ({
      ...p,
      amenities: p.amenities || DEFAULT_AMENITIES
    }))
  );
  
  // Modal unifié pour l'ajout et l'édition
  const [modalMode, setModalMode] = useState<'add' | 'edit' | null>(null);
  const [editingPropId, setEditingPropId] = useState<string | null>(null);

  // States pour la visite 3D et le serveur Python CLIP
  const [show3DModal, setShow3DModal] = useState(false);
  const [step3D, setStep3D] = useState(1);
  const [validatingAI, setValidatingAI] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);

  const [formImages3D, setFormImages3D] = useState({
    avant: null as string | null,
    arriere: null as string | null,
    droite: null as string | null,
    gauche: null as string | null,
    garage: null as string | null,
    piscine: null as string | null,
  });

  const [form, setForm] = useState(INITIAL_FORM_STATE);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(DEFAULT_AMENITIES);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [videoPreview, setVideoPreview] = useState<string>('');

  const availableAmenities = [
    { id: 'Wi-Fi', label: 'Wi-Fi', icon: Wifi },
    { id: 'Parking', label: 'Parking', icon: Car },
    { id: 'Climatisation', label: 'Climatisation', icon: Snowflake },
    { id: 'Piscine', label: 'Piscine', icon: Waves },
    { id: 'Jardin', label: 'Jardin', icon: Trees },
  ];

  const verifyImageWithPythonServer = async (file: File, angle: string): Promise<boolean> => {
    setValidatingAI(true);
    setAiMessage(
      lang === 'ar' ? '⏳ جاري فحص الصورة عبر السيرفر المحلي (Python CLIP)...' : 
      lang === 'en' ? '⏳ Validating image with local Python server...' : 
      '⏳ Validation de l\'image avec le serveur Python...'
    );

    const formData = new FormData();
    formData.append('file', file);
    formData.append('expected_face', angle);

    try {
      const response = await fetch('http://localhost:5000/verify-image', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      setValidatingAI(false);

      if (!response.ok) throw new Error(data.error || 'Server Error');

      if (data.valid) {
        setAiMessage(
          lang === 'ar' ? `✓ صورة صحيحة بنسبة ثقة ${data.confidence}%` :
          lang === 'en' ? `✓ Valid photo with ${data.confidence}% confidence` :
          `✓ Image valide à ${data.confidence}%`
        );
        return true;
      } else {
        setAiMessage(
          lang === 'ar' ? `❌ مرفوضة! هذه الصورة تبدو وكأنها (${data.predicted}) وليست مطابقة للمتوقع.` :
          lang === 'en' ? `❌ Rejected! This looks like (${data.predicted}).` :
          `❌ Rejetée ! Ceci ressemble à (${data.predicted}).`
        );
        return false;
      }
    } catch (error) {
      console.error('Python Server Error:', error);
      setValidatingAI(false);
      setAiMessage(
        lang === 'ar' ? '❌ خطأ: تأكد أن سيرفر البايثون يعمل (python server.py)' : 
        lang === 'en' ? '❌ Error: Make sure python server is running' : 
        '❌ Erreur : Assurez-vous que le serveur Python fonctionne'
      );
      return false;
    }
  };

  const t3d = {
    ar: {
      title: 'إعداد الجولة الافتراضية ثلاثية الأبعاد (3D Tour)',
      step: `الخطوة ${step3D} من 5: أضف الصورة المطلوبة (مفحوصة بالذكاء الاصطناعي)`,
      avant: '1. صورة واجهة المنزل الأمامية (Front Facade)',
      arriere: '2. صورة الجزء الخلفي للمنزل (Rear View)',
      côtés: '3. الجانب الأيمن والأيسر (Side Walls)',
      droiteLabel: 'صورة الجانب الأيمن:',
      gaucheLabel: 'صورة الجانب الأيسر:',
      extras: '4. المرافق الإضافية (كراج / مسبح)',
      garageLabel: 'صورة الكراج:',
      piscineLabel: 'صورة المسبح:',
      successTitle: 'ممتاز جداً! تم توليد مجسم المنزل بنجاح',
      successDesc: 'تم فحص كافة الصور واعتمادها لتوليد نموذج الـ 3D الواقعي.',
      prev: 'السابق',
      next: 'التالي',
      finish: 'حفظ وإغلاق',
      uploaded: '✓ تم فحص الصورة واعتمادها بنجاح',
      buttonText: '✨ إعداد جولة 3D للمنزل',
      view3D: 'عرض جولة 3D'
    },
    en: {
      title: 'Setup 3D Virtual House Tour',
      step: `Step ${step3D} of 5: Add required photo (AI Verified)`,
      avant: '1. Front Facade of the House',
      arriere: '2. Rear View of the House',
      côtés: '3. Right and Left Side Walls',
      droiteLabel: 'Right Side Image:',
      gaucheLabel: 'Left Side Image:',
      extras: '4. Extra Amenities (Garage / Pool)',
      garageLabel: 'Garage Image:',
      piscineLabel: 'Pool Image:',
      successTitle: 'Awesome! 3D House Model Generated',
      successDesc: 'All images have been verified to generate the realistic 3D model.',
      prev: 'Previous',
      next: 'Next',
      finish: 'Save & Close',
      uploaded: '✓ Image verified and uploaded successfully',
      buttonText: '✨ Setup 3D Tour',
      view3D: 'View 3D Tour'
    },
    fr: {
      title: 'Configuration de la Visite Virtuelle 3D',
      step: `Étape ${step3D} sur 5 : Ajoutez l'image (Vérifiée par IA)`,
      avant: '1. Façade avant de la maison',
      arriere: '2. Façade arrière de la maison',
      côtés: '3. Côtés droit et gauche',
      droiteLabel: 'Image de droite :',
      gaucheLabel: 'Image de gauche :',
      extras: '4. Équipements supplémentaires (Garage / Piscine)',
      garageLabel: 'Image du garage :',
      piscineLabel: 'Image de la piscine :',
      successTitle: 'Parfait ! Modèle 3D de la maison généré',
      successDesc: 'Toutes les images ont été vérifiées pour générer le modèle 3D réaliste.',
      prev: 'Précédent',
      next: 'Suivant',
      finish: 'Enregistrer & Fermer',
      uploaded: '✓ Image vérifiée et téléchargée avec succès',
      buttonText: '✨ Configurer visite 3D',
      view3D: 'Voir Visite 3D'
    }
  };

  const currentT = t3d[lang as keyof typeof t3d] || t3d.fr;

  const toggleAmenity = (amenityId: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenityId) ? prev.filter((id) => id !== amenityId) : [...prev, amenityId]
    );
  };

  const totalRevenue = props.reduce((sum, p) => sum + p.bookings * p.price * 3, 0);
  const totalBookings = props.reduce((sum, p) => sum + p.bookings, 0);

  const toggleCalendar = (id: string) => {
    setProps((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, calendarEnabled: !p.calendarEnabled, status: !p.calendarEnabled ? 'active' : 'inactive' }
          : p
      )
    );
  };

  const removeProp = (id: string) => {
    setProps((prev) => prev.filter((p) => p.id !== id));
  };

  const handleImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      const urls = filesArray.map((file) => URL.createObjectURL(file));
      setImagePreviews((prev) => [...prev, ...urls]);
    }
  };

  const handle3DImageUpload = async (angle: keyof typeof formImages3D, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const isValid = await verifyImageWithPythonServer(file, angle);
      if (isValid) {
        const url = URL.createObjectURL(file);
        setFormImages3D(prev => ({ ...prev, [angle]: url }));
      } else {
        e.target.value = '';
      }
    }
  };

  const removeImage = (index: number) => {
    const urlToRemove = imagePreviews[index];
    if (urlToRemove?.startsWith('blob:')) {
      URL.revokeObjectURL(urlToRemove);
    }
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const openModal = (mode: 'add' | 'edit', p?: ExtendedOwnerProperty) => {
    setModalMode(mode);
    if (mode === 'edit' && p) {
      setEditingPropId(p.id);
      setForm({
        title: p.title,
        city: p.city,
        description: p.description || '',
        mapLink: p.mapLink || '',
        price: String(p.price),
        rooms: String(p.rooms ?? 0),
        bathrooms: String(p.bathrooms ?? 0),
        surface: String(p.surface ?? 0),
      });
      setSelectedAmenities(p.amenities || DEFAULT_AMENITIES);
      setImagePreviews(p.gallery || [p.image]);
      setVideoPreview(p.video || '');
      if (p.images3D) setFormImages3D(p.images3D);
    } else {
      setEditingPropId(null);
      setForm(INITIAL_FORM_STATE);
      setSelectedAmenities(DEFAULT_AMENITIES);
      setImagePreviews([]);
      setVideoPreview('');
      setFormImages3D({ avant: null, arriere: null, droite: null, gauche: null, garage: null, piscine: null });
    }
    setAiMessage(null);
  };

  const closeModal = () => {
    setModalMode(null);
    setEditingPropId(null);
  };

  const handleSubmitProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.city || !form.price) return;

    const defaultImg = 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600';
    const finalImages = imagePreviews.length > 0 ? imagePreviews : [defaultImg];

    if (modalMode === 'add') {
      const newProperty: ExtendedOwnerProperty = {
        id: `op${Date.now()}`,
        title: form.title,
        city: form.city,
        description: form.description,
        price: parseInt(form.price),
        rooms: parseInt(form.rooms) || 0,
        bathrooms: parseInt(form.bathrooms) || 0,
        surface: parseInt(form.surface) || 0,
        amenities: selectedAmenities,
        bookings: 0,
        status: 'active',
        image: finalImages[0],
        gallery: finalImages,
        calendarEnabled: true,
        mapLink: form.mapLink,
        video: videoPreview,
        images3D: formImages3D,
      };
      setProps((prev) => [newProperty, ...prev]);
    } else if (modalMode === 'edit' && editingPropId) {
      setProps((prev) =>
        prev.map((p) =>
          p.id === editingPropId
            ? {
                ...p,
                title: form.title,
                city: form.city,
                description: form.description,
                price: parseInt(form.price) || p.price,
                rooms: parseInt(form.rooms) || 0,
                bathrooms: parseInt(form.bathrooms) || 0,
                surface: parseInt(form.surface) || 0,
                amenities: selectedAmenities,
                mapLink: form.mapLink,
                image: finalImages[0],
                gallery: finalImages,
                video: videoPreview || p.video,
                images3D: formImages3D,
              }
            : p
        )
      );
    }
    closeModal();
  };

  return (
    <div className={`space-y-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy-800 dark:text-white">
            {lang === 'ar' ? 'لوحة تحكم المالك' : lang === 'en' ? 'Owner Dashboard' : 'Tableau de bord propriétaire'}
          </h1>
          <p className="text-navy-400 mt-1">
            {lang === 'ar' ? 'إدارة عقاراتك ومتابعة أرباحك.' : lang === 'en' ? 'Manage your properties and track your revenue.' : 'Gérez vos biens et suivez vos revenus.'}
          </p>
        </div>
        <button onClick={() => openModal('add')} className="btn-gold flex items-center gap-2 justify-center">
          <Plus className="h-5 w-5" />
          {lang === 'ar' ? 'إضافة عقار' : lang === 'en' ? 'Add property' : 'Ajouter un logement'}
        </button>
      </div>

      {/* Statistics Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatisticsCard
          icon={<Building2 className="h-6 w-6" />}
          label={lang === 'ar' ? 'العقارات' : lang === 'en' ? 'Properties' : 'Logements'}
          value={String(props.length)}
          accent="navy"
        />
        <StatisticsCard
          icon={<CalendarCheck className="h-6 w-6" />}
          label={lang === 'ar' ? 'الحجوزات' : lang === 'en' ? 'Bookings' : 'Réservations'}
          value={String(totalBookings)}
          trend={lang === 'ar' ? '+5 هذا الأسبوع' : lang === 'en' ? '+5 this week' : '+5 cette semaine'}
          accent="gold"
        />
        <StatisticsCard
          icon={<TrendingUp className="h-6 w-6" />}
          label={lang === 'ar' ? 'الأرباح (تقديرية)' : lang === 'en' ? 'Revenue (est.)' : 'Revenus (est.)'}
          value={`${totalRevenue.toLocaleString(lang === 'ar' ? 'ar-TN' : 'fr-FR')} DT`}
          trend={lang === 'ar' ? '+18% هذا الشهر' : lang === 'en' ? '+18% this month' : '+18% ce mois'}
          accent="success"
        />
      </div>

      {/* Property List Section */}
      <div className="space-y-3">
        <h2 className="font-display font-bold text-lg text-navy-800 dark:text-white">
          {lang === 'ar' ? 'عقاراتي' : lang === 'en' ? 'My properties' : 'Mes logements'}
        </h2>
        {props.map((p) => (
          <div key={p.id} className="card p-4 flex flex-col sm:flex-row gap-4 bg-white dark:bg-navy-900 border dark:border-navy-800">
            <img src={p.image} alt={p.title} className="h-28 w-full sm:w-36 rounded-xl object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-semibold text-navy-800 dark:text-white line-clamp-1">{p.title}</p>
                  
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-navy-500 dark:text-navy-400">
                    <span className="flex items-center gap-1"><Bed className="h-3.5 w-3.5" /> {p.rooms ?? 0} {lang === 'ar' ? 'غرف' : 'chambres'}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" /> {p.bathrooms ?? 0} {lang === 'ar' ? 'حمامات' : 'salles de bain'}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Maximize className="h-3.5 w-3.5" /> {p.surface ?? 0} m²</span>
                  </div>

                  <div className="flex items-center gap-2 mt-1.5">
                    <p className="flex items-center gap-1 text-sm text-navy-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0" /> {p.city}
                    </p>
                    {p.mapLink && (
                      <a href={p.mapLink} target="_blank" rel="noopener noreferrer" className="text-xs text-gold-600 dark:text-gold-400 hover:underline flex items-center gap-0.5">
                        Google Maps <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-3 mt-2 text-sm">
                    <span className="font-display font-bold text-navy-800 dark:text-white">
                      {p.price} DT<span className="text-xs font-normal text-navy-400"> / {lang === 'ar' ? 'ليلة' : lang === 'en' ? 'night' : 'nuit'}</span>
                    </span>
                    <span className="text-navy-400">·</span>
                    <span className="text-navy-500 dark:text-navy-400">
                      {lang === 'ar' ? `${p.bookings} حجز` : lang === 'en' ? `${p.bookings} bookings` : `${p.bookings} réservations`}
                    </span>
                  </div>

                  {p.amenities && p.amenities.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                      {p.amenities.map((amenityId) => {
                        const found = availableAmenities.find((a) => a.id === amenityId);
                        if (!found) return null;
                        const IconComp = found.icon;
                        return (
                          <span key={amenityId} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-navy-50 dark:bg-navy-800 text-[11px] font-medium text-navy-600 dark:text-navy-300 border border-navy-100 dark:border-navy-700">
                            <IconComp className="h-3 w-3 text-gold-600 dark:text-gold-400" />
                            {found.label}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
                <span className={`chip ${p.status === 'active' ? 'bg-success/10 text-success' : 'bg-navy-100 dark:bg-navy-800 text-navy-500 dark:text-navy-400'}`}>
                  {p.status === 'active' ? (lang === 'ar' ? 'نشط' : lang === 'en' ? 'Active' : 'Actif') : (lang === 'ar' ? 'غير نشط' : lang === 'en' ? 'Inactive' : 'Inactif')}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 mt-3 pt-3 border-t border-navy-100 dark:border-navy-800">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleCalendar(p.id)}
                    className={`relative h-6 w-11 rounded-full transition-colors shrink-0 ${p.calendarEnabled ? 'bg-success' : 'bg-navy-200 dark:bg-navy-700'}`}
                    aria-label="Activer le calendrier"
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-200 ${lang === 'ar' ? (p.calendarEnabled ? 'right-0.5' : 'right-[22px]') : (p.calendarEnabled ? 'left-[22px]' : 'left-0.5')}`} />
                  </button>
                  <span className="text-xs font-semibold text-navy-600 dark:text-navy-300">
                    {p.calendarEnabled ? (lang === 'ar' ? 'التقويم نشط' : lang === 'en' ? 'Calendar active' : 'Calendrier actif') : (lang === 'ar' ? 'الحجوزات معطلة' : lang === 'en' ? 'Bookings disabled' : 'Réservations désactivées')}
                  </span>
                </div>

                <div className={`flex items-center gap-2 ${lang === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
                  {p.images3D && (
                    <button
                      type="button"
                      onClick={() => { setFormImages3D(p.images3D!); setShow3DModal(true); setStep3D(5); }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-gold-500/10 text-gold-600 dark:text-gold-400 border border-gold-500/30 hover:bg-gold-500/20 transition"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {currentT.view3D}
                    </button>
                  )}
                  <button onClick={() => openModal('edit', p)} className="btn-ghost p-2 rounded-lg text-navy-600 dark:text-navy-300 hover:bg-navy-50 dark:hover:bg-navy-800" aria-label="Modifier">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button onClick={() => removeProp(p.id)} className="btn-ghost p-2 rounded-lg text-danger hover:bg-danger/5 dark:hover:bg-danger/10" aria-label="Supprimer">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Unified Add/Edit Property Modal */}
      {modalMode && (
        <div className="fixed inset-0 z-50 bg-navy-900/50 backdrop-blur-sm grid place-items-center p-4 animate-fade-in overflow-y-auto">
          <div className="card w-full max-w-lg p-6 animate-scale-in bg-white dark:bg-navy-900 border dark:border-navy-800 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-display font-bold text-xl text-navy-800 dark:text-white">
                {modalMode === 'add' 
                  ? (lang === 'ar' ? 'إضافة عقار جديد' : lang === 'en' ? 'Add new property' : 'Ajouter un nouveau logement')
                  : (lang === 'ar' ? 'تعديل العقار' : lang === 'en' ? 'Edit property' : 'Modifier le logement')}
              </h3>
              <button onClick={closeModal} className="btn-ghost p-2 rounded-lg text-navy-600 dark:text-navy-300">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmitProperty} className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-navy-600 dark:text-navy-300 mb-1.5 block">
                  {lang === 'ar' ? 'عنوان العقار' : lang === 'en' ? 'Title' : 'Titre'}
                </label>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder={lang === 'ar' ? 'فيلا مع مسبح...' : 'Villa avec piscine…'}
                  className="input"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-navy-600 dark:text-navy-300 mb-1.5 block">
                  {lang === 'ar' ? 'المدينة' : lang === 'en' ? 'City' : 'Ville'}
                </label>
                <input
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Tunis, Hammamet..."
                  className="input"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-navy-600 dark:text-navy-300 mb-1 block">
                    {lang === 'ar' ? 'الغرف' : 'Chambres'}
                  </label>
                  <input type="number" min="0" value={form.rooms} onChange={(e) => setForm({ ...form, rooms: e.target.value })} className="input text-sm" required />
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy-600 dark:text-navy-300 mb-1 block">
                    {lang === 'ar' ? 'الحمامات' : 'S. de bain'}
                  </label>
                  <input type="number" min="0" value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: e.target.value })} className="input text-sm" required />
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy-600 dark:text-navy-300 mb-1 block">
                    {lang === 'ar' ? 'المساحة (م²)' : 'Surface (m²)'}
                  </label>
                  <input type="number" min="0" value={form.surface} onChange={(e) => setForm({ ...form, surface: e.target.value })} className="input text-sm" required />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-navy-600 dark:text-navy-300 mb-2 block">
                  {lang === 'ar' ? 'المميزات والتجهيزات (Équipements)' : 'Équipements'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableAmenities.map((item) => {
                    const IconComponent = item.icon;
                    const isSelected = selectedAmenities.includes(item.id);
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => toggleAmenity(item.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition ${isSelected ? 'bg-gold-500/10 border-gold-500 text-gold-700 dark:text-gold-400' : 'bg-navy-50 dark:bg-navy-800 border-navy-200 dark:border-navy-700 text-navy-600 dark:text-navy-400'}`}
                      >
                        <IconComponent className="h-3.5 w-3.5" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-navy-600 dark:text-navy-300 mb-1.5 block">3D Tour</label>
                <button
                  type="button"
                  onClick={() => { setShow3DModal(true); setStep3D(1); setAiMessage(null); }}
                  className="w-full py-2.5 px-4 border-2 border-dashed border-gold-400 rounded-xl text-gold-600 dark:text-gold-400 hover:bg-gold-500/10 font-medium transition flex items-center justify-center gap-2 text-sm"
                >
                  {currentT.buttonText}
                </button>
              </div>

              <div>
                <label className="text-sm font-semibold text-navy-600 dark:text-navy-300 mb-1.5 block">
                  {lang === 'ar' ? 'وصف العقار' : lang === 'en' ? 'Description' : 'Description'}
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder={lang === 'ar' ? 'اكتب وصفاً مفصلاً للعقار...' : 'Write a detailed description...'}
                  className="input min-h-[80px]"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-navy-600 dark:text-navy-300 mb-1.5 block">
                  {lang === 'ar' ? 'رابط الموقع (Google Maps Link)' : lang === 'en' ? 'Google Maps Link' : 'Lien Google Maps'}
                </label>
                <div className="relative">
                  <input
                    value={form.mapLink}
                    onChange={(e) => setForm({ ...form, mapLink: e.target.value })}
                    placeholder="https://maps.google.com/..."
                    className={`input ${lang === 'ar' ? 'pr-10' : 'pl-10'}`}
                  />
                  <MapPin className={`absolute ${lang === 'ar' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 h-5 w-5 text-navy-400`} />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-navy-600 dark:text-navy-300 mb-1.5 block">
                  {lang === 'ar' ? 'صور العقار' : lang === 'en' ? 'Property Images' : "Images du logement"}
                </label>
                <label className="cursor-pointer border-2 border-dashed border-navy-200 dark:border-navy-700 hover:border-gold-400 rounded-xl p-4 text-center transition flex flex-col items-center justify-center gap-1 bg-navy-50/50 dark:bg-navy-800/50 block">
                  <Upload className="h-6 w-6 text-navy-400" />
                  <span className="text-xs font-medium text-navy-600 dark:text-navy-300">
                    {lang === 'ar' ? 'انقر لاختيار الصور' : lang === 'en' ? 'Click to select images' : 'Cliquez pour choisir des images'}
                  </span>
                  <input type="file" accept="image/*" multiple onChange={handleImagesChange} className="hidden" />
                </label>
                {imagePreviews.length > 0 && (
                  <div className="flex gap-2 mt-2 overflow-x-auto pb-2">
                    {imagePreviews.map((src, idx) => (
                      <div key={idx} className="relative shrink-0">
                        <img src={src} alt="Preview" className="h-16 w-16 rounded-lg object-cover border border-navy-200 dark:border-navy-700" />
                        <button type="button" onClick={() => removeImage(idx)} className="absolute -top-1.5 -right-1.5 bg-danger text-white rounded-full p-0.5 shadow hover:scale-110 transition" aria-label="Supprimer l'image">
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="text-sm font-semibold text-navy-600 dark:text-navy-300 mb-1.5 block">
                  {lang === 'ar' ? 'فيديو للعقار (اختياري)' : lang === 'en' ? 'Property Video (Optional)' : "Vidéo du logement (Optionnel)"}
                </label>
                <label className="cursor-pointer border-2 border-dashed border-navy-200 dark:border-navy-700 hover:border-gold-400 rounded-xl p-3 text-center transition flex items-center justify-center gap-2 bg-navy-50/50 dark:bg-navy-800/50 block">
                  <Video className="h-5 w-5 text-navy-400" />
                  <span className="text-xs font-medium text-navy-600 dark:text-navy-300 truncate">
                    {videoPreview ? (lang === 'ar' ? 'تم اختيار الفيديو بنجاح' : 'Video selected') : (lang === 'ar' ? 'اختر ملف فيديو...' : 'Choose video file...')}
                  </span>
                  <input type="file" accept="video/*" onChange={handleVideoChange} className="hidden" />
                </label>
              </div>

              <div>
                <label className="text-sm font-semibold text-navy-600 dark:text-navy-300 mb-1.5 block">
                  {lang === 'ar' ? 'السعر لكل ليلة (DT)' : lang === 'en' ? 'Price per night (DT)' : 'Prix par nuit (DT)'}
                </label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="320"
                  className="input"
                  required
                />
              </div>

              <button type="submit" className="btn-gold w-full h-13 py-3.5 flex items-center justify-center gap-2 mt-2">
                {modalMode === 'add' ? <Plus className="h-5 w-5" /> : <Pencil className="h-5 w-5" />}
                {modalMode === 'add' 
                  ? (lang === 'ar' ? 'نشر العقار' : lang === 'en' ? 'Publish property' : 'Publier le logement')
                  : (lang === 'ar' ? 'تحديث العقار' : lang === 'en' ? 'Update property' : 'Mettre à jour le logement')}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 3D Tour Modal */}
      {show3DModal && (
        <div className={`fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
          <div className="bg-white dark:bg-navy-900 rounded-2xl max-w-2xl w-full p-6 relative shadow-2xl border dark:border-navy-800 max-h-[90vh] overflow-y-auto">
            <button type="button" onClick={() => setShow3DModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="h-5 w-5 text-gold-500" />
              <h3 className="text-xl font-bold text-navy-800 dark:text-white">{currentT.title}</h3>
            </div>
            <p className="text-sm text-navy-400 mb-6">{currentT.step}</p>

            {aiMessage && (
              <div className={`p-3 mb-4 rounded-xl text-xs font-semibold ${validatingAI ? 'bg-navy-50 text-navy-600 dark:bg-navy-800 dark:text-navy-300 animate-pulse' : aiMessage.includes('✓') ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
                {aiMessage}
              </div>
            )}

            <div className="space-y-4">
              {step3D === 1 && (
                <div>
                  <label className="block font-semibold text-navy-700 dark:text-navy-200 mb-2">{currentT.avant}</label>
                  <input type="file" accept="image/*" disabled={validatingAI} onChange={(e) => handle3DImageUpload('avant', e)} className="w-full border dark:border-navy-700 p-2.5 rounded-xl bg-navy-50 dark:bg-navy-800 text-sm text-navy-800 dark:text-white" />
                  {formImages3D.avant && <p className="text-success text-xs mt-1.5 font-medium">{currentT.uploaded}</p>}
                </div>
              )}

              {step3D === 2 && (
                <div>
                  <label className="block font-semibold text-navy-700 dark:text-navy-200 mb-2">{currentT.arriere}</label>
                  <input type="file" accept="image/*" disabled={validatingAI} onChange={(e) => handle3DImageUpload('arriere', e)} className="w-full border dark:border-navy-700 p-2.5 rounded-xl bg-navy-50 dark:bg-navy-800 text-sm text-navy-800 dark:text-white" />
                  {formImages3D.arriere && <p className="text-success text-xs mt-1.5 font-medium">{currentT.uploaded}</p>}
                </div>
              )}

              {step3D === 3 && (
                <div className="space-y-3">
                  <label className="block font-semibold text-navy-700 dark:text-navy-200 mb-1">{currentT.côtés}</label>
                  <div>
                    <span className="text-xs text-navy-400">{currentT.droiteLabel}</span>
                    <input type="file" accept="image/*" disabled={validatingAI} onChange={(e) => handle3DImageUpload('droite', e)} className="w-full border dark:border-navy-700 p-2 rounded-xl bg-navy-50 dark:bg-navy-800 text-sm text-navy-800 dark:text-white mt-1" />
                    {formImages3D.droite && <p className="text-success text-xs mt-1 font-medium">{currentT.uploaded}</p>}
                  </div>
                  <div>
                    <span className="text-xs text-navy-400">{currentT.gaucheLabel}</span>
                    <input type="file" accept="image/*" disabled={validatingAI} onChange={(e) => handle3DImageUpload('gauche', e)} className="w-full border dark:border-navy-700 p-2 rounded-xl bg-navy-50 dark:bg-navy-800 text-sm text-navy-800 dark:text-white mt-1" />
                    {formImages3D.gauche && <p className="text-success text-xs mt-1 font-medium">{currentT.uploaded}</p>}
                  </div>
                </div>
              )}

              {step3D === 4 && (
                <div className="space-y-3">
                  <label className="block font-semibold text-navy-700 dark:text-navy-200 mb-1">{currentT.extras}</label>
                  <div>
                    <span className="text-xs text-navy-400">{currentT.garageLabel}</span>
                    <input type="file" accept="image/*" disabled={validatingAI} onChange={(e) => handle3DImageUpload('garage', e)} className="w-full border dark:border-navy-700 p-2 rounded-xl bg-navy-50 dark:bg-navy-800 text-sm text-navy-800 dark:text-white mt-1" />
                    {formImages3D.garage && <p className="text-success text-xs mt-1 font-medium">{currentT.uploaded}</p>}
                  </div>
                  <div>
                    <span className="text-xs text-navy-400">{currentT.piscineLabel}</span>
                    <input type="file" accept="image/*" disabled={validatingAI} onChange={(e) => handle3DImageUpload('piscine', e)} className="w-full border dark:border-navy-700 p-2 rounded-xl bg-navy-50 dark:bg-navy-800 text-sm text-navy-800 dark:text-white mt-1" />
                    {formImages3D.piscine && <p className="text-success text-xs mt-1 font-medium">{currentT.uploaded}</p>}
                  </div>
                </div>
              )}

              {step3D === 5 && (
                <div className="text-center py-2 space-y-3">
                  <div className="text-gold-500 text-4xl mb-1">✨</div>
                  <h4 className="font-bold text-base text-navy-800 dark:text-white">{currentT.successTitle}</h4>
                  <p className="text-navy-400 text-xs">{currentT.successDesc}</p>
                  
                  <div className="mt-3 text-left">
                    <span className="text-xs font-bold text-navy-600 dark:text-slate-300 mb-1.5 block">
                      {lang === 'ar' ? 'المجسم ثلاثي الأبعاد المولّد:' : 'Modèle 3D généré :'}
                    </span>
                    <ThreeHouseViewer images3D={formImages3D} lang={lang} />
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-between mt-8 pt-4 border-t dark:border-navy-800">
              {step3D > 1 ? (
                <button type="button" disabled={validatingAI} onClick={() => { setStep3D(step3D - 1); setAiMessage(null); }} className="px-4 py-2 bg-navy-100 dark:bg-navy-800 text-navy-700 dark:text-navy-300 rounded-xl font-medium text-sm hover:opacity-80 transition">
                  {currentT.prev}
                </button>
              ) : <div />}

              {step3D < 5 ? (
                <button type="button" disabled={validatingAI} onClick={() => { setStep3D(step3D + 1); setAiMessage(null); }} className="px-4 py-2 bg-gold-600 text-white rounded-xl font-medium text-sm hover:opacity-90 transition">
                  {currentT.next}
                </button>
              ) : (
                <button type="button" disabled={validatingAI} onClick={() => setShow3DModal(false)} className="px-6 py-2 bg-success text-white rounded-xl font-medium text-sm hover:opacity-90 transition">
                  {currentT.finish}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}