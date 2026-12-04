from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
import open_clip
from PIL import Image
import io

app = Flask(__name__)
CORS(app) # للسماح لموقعك بالاتصال به بدون مشاكل حظر (CORS)

# إعدادات الفئات (Labels) التي يفهمها نموذج CLIP
LABELS = {
    "front": "a photo of the front facade of a house, main entrance visible",
    "back": "a photo of the back facade of a house, rear view, backyard",
    "left": "a photo of the left side wall of a house exterior",
    "right": "a photo of the right side wall of a house exterior",
    "garage": "a photo of a garage, car parking door of a house",
    "pool": "a photo of a swimming pool in a house backyard",
}

print("⏳ جاري تحميل نموذج CLIP محلياً (قد يأخذ دقيقة أو دقيقتين في أول تشغيل)...")
device = "cuda" if torch.cuda.is_available() else "cpu"
model, _, preprocess = open_clip.create_model_and_transforms("ViT-B-32", pretrained="openai")
model = model.to(device).eval()
tokenizer = open_clip.get_tokenizer("ViT-B-32")
print("✅ نموذج CLIP جاهز للعمل!")

@app.route('/verify-image', methods=['POST'])
def verify_image():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"}), 400
    
    file = request.files['file']
    
    try:
        # قراءة الصورة
        img = Image.open(io.BytesIO(file.read())).convert("RGB")
        img_input = preprocess(img).unsqueeze(0).to(device)

        class_names = list(LABELS.keys())
        text_prompts = list(LABELS.values())
        text_tokens = tokenizer(text_prompts).to(device)

        with torch.no_grad():
            image_features = model.encode_image(img_input)
            text_features = model.encode_text(text_tokens)

            image_features = image_features / image_features.norm(dim=-1, keepdim=True)
            text_features = text_features / text_features.norm(dim=-1, keepdim=True)

            similarity = (100.0 * image_features @ text_features.T).softmax(dim=-1)
            probs = similarity[0].cpu().numpy()

        best_idx = probs.argmax()
        predicted_label = class_names[best_idx]
        confidence = float(probs[best_idx])

        # إذا كانت نسبة الثقة أكبر من 35% تعتبر صورة مقبولة كعقار
        is_valid = confidence >= 0.35

        return jsonify({
            "valid": is_valid,
            "predicted": predicted_label,
            "confidence": round(confidence * 100, 2)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)