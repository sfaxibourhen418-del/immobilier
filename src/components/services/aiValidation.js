// src/services/aiValidation.js

// دالة تحويل الصورة إلى Base64
function convertFileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
}

// دالة التحقق الرئيسية
export async function validatePropertyImage(imageFile) {
  const base64Image = await convertFileToBase64(imageFile);
  
  // يجلب المفتاح من ملف الـ .env
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY; 

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Look at this image. Does this image clearly show a real estate property, house exterior, interior room, or building? Answer ONLY with 'YES' or 'NO'."
              },
              {
                type: "image_url",
                image_url: { url: base64Image }
              }
            ]
          }
        ],
        max_tokens: 5
      })
    });

    const data = await response.json();
    const answer = data.choices[0]?.message?.content?.trim().toUpperCase() || "NO";

    if (answer.includes("YES")) {
      return { isValid: true, message: "✓ الصورة صحيحة ومطابقة للدار." };
    } else {
      return { isValid: false, message: "❌ الصورة خاطئة! الرجاء رفع صورة حقيقية للمنزل." };
    }
  } catch (error) {
    console.error("AI Error:", error);
    return { isValid: false, message: "حدث خطأ أثناء فحص الصورة." };
  }
}