import { useState } from 'react';
import { CreditCard, Lock, Check } from 'lucide-react';
import { useApp } from '@/store';

type Method = 'visa' | 'mastercard' | 'paypal' | 'applepay' | 'googlepay';

const methods: { id: Method; label: string; icon: string }[] = [
  { id: 'visa', label: 'Visa', icon: '💳' },
  { id: 'mastercard', label: 'MasterCard', icon: '💳' },
  { id: 'paypal', label: 'PayPal', icon: '🅿️' },
  { id: 'applepay', label: 'Apple Pay', icon: '' },
  { id: 'googlepay', label: 'Google Pay', icon: 'G' },
];

export default function PaymentForm({
  total,
  onPay,
}: {
  total: number;
  onPay?: () => void;
}) {
  const { lang } = useApp();
  const [method, setMethod] = useState<Method>('visa');
  const [paid, setPaid] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPaid(true);
      onPay?.();
    }, 1200);
  };

  if (paid) {
    return (
      <div className="card p-8 text-center animate-scale-in">
        <div className="h-16 w-16 rounded-full bg-success/10 grid place-items-center mx-auto mb-4">
          <Check className="h-8 w-8 text-success" />
        </div>
        <h3 className="font-display font-bold text-xl text-navy-800 dark:text-white mb-2">
          {lang === 'ar' ? 'تم تأكيد الدفع' : 'Paiement confirmé'}
        </h3>
        <p className="text-navy-400">
          {lang === 'ar' 
            ? 'تم تسجيل حجزك بنجاح. تم إرسال بريد إلكتروني للتأكيد.' 
            : 'Votre réservation a bien été enregistrée. Un email de confirmation vous a été envoyé.'}
        </p>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <h3 className="font-display font-bold text-navy-800 dark:text-white mb-4">
        {lang === 'ar' ? 'طريقة الدفع' : 'Mode de paiement'}
      </h3>

      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-6">
        {methods.map((m) => (
          <button
            key={m.id}
            onClick={() => setMethod(m.id)}
            className={`flex flex-col items-center justify-center gap-1 py-3 rounded-xl border-2 transition-all text-xs font-semibold
              ${
                method === m.id
                  ? 'border-gold-400 bg-gold-400/10 text-navy-800 dark:text-white'
                  : 'border-navy-100 dark:border-navy-800 text-navy-500 dark:text-navy-400 hover:border-navy-200'
              }`}
          >
            <span className="text-lg">{m.icon}</span>
            {m.label}
          </button>
        ))}
      </div>

      {(method === 'visa' || method === 'mastercard') && (
        <div className="space-y-4 animate-fade-in">
          <div>
            <label className="text-xs font-semibold text-navy-500 dark:text-navy-400 mb-1.5 block">
              {lang === 'ar' ? 'رقم البطاقة' : 'Numéro de carte'}
            </label>
            <div className="relative">
              <CreditCard className={`absolute ${lang === 'ar' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 h-5 w-5 text-navy-400`} />
              <input className={`input ${lang === 'ar' ? 'pr-12' : 'pl-12'}`} placeholder="4242 4242 4242 4242" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-navy-500 dark:text-navy-400 mb-1.5 block">
                {lang === 'ar' ? 'تاريخ الصلاحية' : 'Expiration'}
              </label>
              <input className="input" placeholder="MM / AA" />
            </div>
            <div>
              <label className="text-xs font-semibold text-navy-500 dark:text-navy-400 mb-1.5 block">
                CVC
              </label>
              <input className="input" placeholder="123" />
            </div>
          </div>
        </div>
      )}

      {method === 'paypal' && (
        <div className="p-6 rounded-xl bg-navy-50 dark:bg-navy-800/50 text-center animate-fade-in">
          <p className="text-navy-600 dark:text-navy-300 text-sm">
            {lang === 'ar' ? (
              <>سيتم توجيهك إلى بايبال لإتمام دفع مبلغ <strong>{total} دينار</strong>.</>
            ) : (
              <>Vous serez redirigé vers PayPal pour finaliser le paiement de <strong>{total} DT</strong>.</>
            )}
          </p>
        </div>
      )}

      {(method === 'applepay' || method === 'googlepay') && (
        <div className="p-6 rounded-xl bg-navy-50 dark:bg-navy-800/50 text-center animate-fade-in">
          <p className="text-navy-600 dark:text-navy-300 text-sm">
            {lang === 'ar' ? (
              <>تأكيد الدفع بمبلغ <strong>{total} دينار</strong> باستخدام جهازك.</>
            ) : (
              <>Confirmez le paiement de <strong>{total} DT</strong> avec votre appareil.</>
            )}
          </p>
        </div>
      )}

      <button
        onClick={handlePay}
        disabled={loading}
        className="btn-gold w-full mt-6 h-14 text-base flex items-center justify-center gap-2"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="h-5 w-5 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" />
            {lang === 'ar' ? 'جاري المعالجة...' : 'Traitement…'}
          </span>
        ) : (
          <>
            <Lock className="h-5 w-5" />
            {lang === 'ar' ? `ادفع الآن · ${total} دينار` : `Payer maintenant · ${total} DT`}
          </>
        )}
      </button>

      <p className="flex items-center justify-center gap-1.5 mt-3 text-xs text-navy-400">
        <Lock className="h-3 w-3" />
        {lang === 'ar' ? 'دفع آمن · تشفير SSL 256-bit' : 'Paiement sécurisé · Chiffrement SSL 256 bits'}
      </p>
    </div>
  );
}