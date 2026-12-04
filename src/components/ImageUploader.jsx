import React, { useState } from 'react';
import { validatePropertyImage } from '../services/aiValidation';

export default function ImageUploader() {
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    setStatusMessage("⏳ جاري فحص الصورة بالذكاء الاصطناعي...");

    // استدعاء دالة الـ AI
    const result = await validatePropertyImage(file);

    setLoading(false);
    setStatusMessage(result.message);

    if (result.isValid) {
      // الصورة صحيحة: يمكنك حفظها أو إرسالها للـ Backend لتكوين الـ 3D
      console.log("صورة مقبولة:", file);
    } else {
      // الصورة خاطئة: قم بإلغاء اختيار الملف
      e.target.value = null; 
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>رفع صورة المنزل:</h3>
      <input 
        type="file" 
        accept="image/*" 
        onChange={handleImageChange} 
        disabled={loading} 
      />
      
      {statusMessage && <p>{statusMessage}</p>}
    </div>
  );
}