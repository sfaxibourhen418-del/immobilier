import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeHouseViewerProps {
  images3D: {
    avant?: string | null;
    arriere?: string | null;
    droite?: string | null;
    gauche?: string | null;
    garage?: string | null;
    piscine?: string | null;
  };
  lang?: string;
}

export default function ThreeHouseViewer({ images3D, lang = 'fr' }: ThreeHouseViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  const texts = {
    ar: '✨ ماكيت معماري حقيقي (مدمج بالذكاء الاصطناعي)',
    en: '✨ Realistic Architectural Maquette (AI Powered)',
    fr: '✨ Maquette architecturale réaliste (Propulsée par IA)'
  };

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0f1d);

    const camera = new THREE.PerspectiveCamera(40, mount.clientWidth / mount.clientHeight, 0.1, 1000);
    camera.position.set(3.8, 4.2, 4.8); // زاوية مائلة احترافية لإظهار المجسم كأنه ماكيت حقيقي موضوع على الطاولة
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    // 2. Lighting (إضاءة احترافية تبرز التفاصيل والظلال)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.6);
    sunLight.position.set(6, 12, 6);
    sunLight.castShadow = true;
    scene.add(sunLight);

    const textureLoader = new THREE.TextureLoader();
    const defaultImg = 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600';

    // تحميل الصور المعتمدة عبر الـ AI كـ Textures حقيقية للمجسم
    const frontTex = textureLoader.load(images3D.avant || defaultImg);
    const backTex = textureLoader.load(images3D.arriere || defaultImg);
    const rightTex = textureLoader.load(images3D.droite || defaultImg);
    const leftTex = textureLoader.load(images3D.gauche || defaultImg);

    const maquetteGroup = new THREE.Group();

    // 3. قاعدة المجسم (اللوحة الحاملة للماكيت)
    const basePlateGeo = new THREE.BoxGeometry(4.8, 0.12, 4.8);
    const basePlateMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
    const basePlate = new THREE.Mesh(basePlateGeo, basePlateMat);
    basePlate.position.y = -0.06;
    maquetteGroup.add(basePlate);

    // 4. أرضية الحديقة الخضراء (Grass)
    const grassGeo = new THREE.PlaneGeometry(4.4, 4.4);
    const grassMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.9 });
    const grass = new THREE.Mesh(grassGeo, grassMat);
    grass.rotation.x = -Math.PI / 2;
    grass.position.y = 0.005;
    maquetteGroup.add(grass);

    // 5. المسبح الأزرق الواقعي (Swimming Pool)
    const poolGeo = new THREE.BoxGeometry(1.3, 0.04, 0.7);
    const poolMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.1, metalness: 0.2 });
    const pool = new THREE.Mesh(poolGeo, poolMat);
    pool.position.set(-1.2, 0.02, 1.1);
    maquetteGroup.add(pool);

    // حافة المسبح البيضاء
    const poolBorderGeo = new THREE.BoxGeometry(1.42, 0.05, 0.82);
    const poolBorderMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc });
    const poolBorder = new THREE.Mesh(poolBorderGeo, poolBorderMat);
    poolBorder.position.set(-1.2, 0.01, 1.1);
    maquetteGroup.add(poolBorder);

    // 6. مبنى المنزل الرئيسي وتطبيق صور الـ AI عليها
    const houseWidth = 2.4;
    const houseHeight = 0.85;
    const houseDepth = 1.4;
    const houseGeo = new THREE.BoxGeometry(houseWidth, houseHeight, houseDepth);
    
    const houseMaterials = [
      new THREE.MeshStandardMaterial({ map: rightTex, roughness: 0.5 }), // Right
      new THREE.MeshStandardMaterial({ map: leftTex, roughness: 0.5 }),  // Left
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9 }),               // Top ceiling
      new THREE.MeshStandardMaterial({ color: 0x0f172a }),               // Bottom floor
      new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.5 }), // Front (الواجهة الحقيقية المرفوعة)
      new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.5 }),  // Back
    ];
    
    const house = new THREE.Mesh(houseGeo, houseMaterials);
    house.position.set(0.3, houseHeight / 2 + 0.01, -0.4);
    maquetteGroup.add(house);

    // 7. السقف القرميدي المائل الاحترافي (Tiled Roof)
    const roofGeo = new THREE.ConeGeometry(1.55, 0.55, 4);
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.4 }); // لون قرميدي أنيق
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.set(0.3, houseHeight + 0.28, -0.4);
    roof.rotation.y = Math.PI / 4;
    maquetteGroup.add(roof);

    // 8. ملحق الكراج (Garage Extension)
    const garageGeo = new THREE.BoxGeometry(1.3, 0.65, 1.1);
    const garageTex = textureLoader.load(images3D.garage || defaultImg);
    const garageMat = [
      new THREE.MeshStandardMaterial({ color: 0x334155 }),
      new THREE.MeshStandardMaterial({ color: 0x334155 }),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9 }),
      new THREE.MeshStandardMaterial({ color: 0x0f172a }),
      new THREE.MeshStandardMaterial({ map: garageTex }),
      new THREE.MeshStandardMaterial({ color: 0x334155 }),
    ];
    const garage = new THREE.Mesh(garageGeo, garageMat);
    garage.position.set(-1.1, 0.32, -0.5);
    maquetteGroup.add(garage);

    // سقف الكراج
    const garageRoofGeo = new THREE.BoxGeometry(1.42, 0.08, 1.22);
    const garageRoof = new THREE.Mesh(garageRoofGeo, roofMat);
    garageRoof.position.set(-1.1, 0.68, -0.5);
    maquetteGroup.add(garageRoof);

    // 9. أشجار مصغرة واقعية (Miniature Trees) لتجميل الماكيت
    const createMiniTree = (x: number, z: number) => {
      const tree = new THREE.Group();
      
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.04, 0.35),
        new THREE.MeshStandardMaterial({ color: 0x78350f })
      );
      trunk.position.y = 0.175;
      tree.add(trunk);

      const leaves = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.22),
        new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.7 })
      );
      leaves.position.y = 0.45;
      tree.add(leaves);

      tree.position.set(x, 0.01, z);
      return tree;
    };

    maquetteGroup.add(createMiniTree(1.6, 1.3));
    maquetteGroup.add(createMiniTree(1.5, 0.4));
    maquetteGroup.add(createMiniTree(-1.6, -1.6));
    maquetteGroup.add(createMiniTree(1.6, -1.5));

    scene.add(maquetteGroup);

    // 10. التفاعل السلس بالماوس للتدوير من كل الزوايا
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => { isDragging = true; prevMouse = { x: e.clientX, y: e.clientY }; };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      maquetteGroup.rotation.y += (e.clientX - prevMouse.x) * 0.007;
      prevMouse = { x: e.clientX, y: e.clientY };
    };
    const onMouseUp = () => { isDragging = false; };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isDragging) maquetteGroup.rotation.y += 0.0015; // دوران تلقائي هادئ وجذاب للغاية
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [images3D]);

  return (
    <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-2xl border border-navy-700 bg-slate-950">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      <div className={`absolute bottom-3 ${lang === 'ar' ? 'right-3' : 'left-3'} bg-navy-950/90 backdrop-blur px-3.5 py-2 rounded-xl text-xs font-bold text-gold-400 shadow-md pointer-events-none border border-gold-500/30 flex items-center gap-1.5`}>
        <span>✨</span>
        {texts[lang as keyof typeof texts] || texts.fr}
      </div>
    </div>
  );
}