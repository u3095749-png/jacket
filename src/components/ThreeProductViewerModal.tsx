import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Check,
  Compass,
  Eye,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  X,
  Zap
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

interface ThreeProductViewerModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ThreeProductViewerModal: React.FC<ThreeProductViewerModalProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const { addToCart, setIsCheckoutOpen } = useStore();
  const mountRef = useRef<HTMLDivElement>(null);

  // Viewer customization state
  const [selectedColor, setSelectedColor] = useState('#082C2E');
  const [colorName, setColorName] = useState('Deep Teal');
  const [selectedSize, setSelectedSize] = useState('L');
  const [isWireframe, setIsWireframe] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(true);

  // References to dynamic 3D materials
  const materialRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  const colors = [
    { name: 'Deep Teal', hex: '#082C2E', threeColor: 0x082c2e },
    { name: 'Burnt Copper', hex: '#B96F48', threeColor: 0xb96f48 },
    { name: 'Obsidian Black', hex: '#111719', threeColor: 0x111719 },
    { name: 'Warm Ivory', hex: '#F4EBDD', threeColor: 0xf4ebdd },
  ];

  const handleColorChange = (c: typeof colors[0]) => {
    setSelectedColor(c.hex);
    setColorName(c.name);
    if (materialRef.current) {
      materialRef.current.color.setHex(c.threeColor);
      materialRef.current.needsUpdate = true;
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 550;
    const height = container.clientHeight || 550;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x061c20);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 4.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    container.appendChild(renderer.domElement);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 2.5;
    controls.maxDistance = 7;
    controls.autoRotate = isAutoRotating;
    controls.autoRotateSpeed = 1.8;
    controlsRef.current = controls;

    // PMREM Environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Studio Lights
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd69a72, 1.8);
    fillLight.position.set(-4, 2, 3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xb96f48, 2.5, 10);
    rimLight.position.set(0, 3, -3);
    scene.add(rimLight);

    const ambientLight = new THREE.HemisphereLight(0xd9b99a, 0x082c2e, 0.7);
    scene.add(ambientLight);

    // 3D Procedural Jacket
    const jacketGroup = new THREE.Group();

    // Procedural leather bump map
    const leatherCanvas = document.createElement('canvas');
    leatherCanvas.width = 256;
    leatherCanvas.height = 256;
    const lCtx = leatherCanvas.getContext('2d')!;
    lCtx.fillStyle = '#808080';
    lCtx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3500; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const r = Math.random() * 1.6;
      lCtx.fillStyle = `rgb(${Math.random() * 80 + 70},${Math.random() * 80 + 70},${Math.random() * 80 + 70})`;
      lCtx.beginPath();
      lCtx.arc(x, y, r, 0, Math.PI * 2);
      lCtx.fill();
    }
    const leatherBump = new THREE.CanvasTexture(leatherCanvas);
    leatherBump.wrapS = THREE.RepeatWrapping;
    leatherBump.wrapT = THREE.RepeatWrapping;
    leatherBump.repeat.set(5, 5);

    // Primary Body Material
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(selectedColor),
      roughness: 0.38,
      metalness: 0.12,
      bumpMap: leatherBump,
      bumpScale: 0.02,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
      sheen: 0.6,
      sheenColor: new THREE.Color(0xd69a72),
      wireframe: isWireframe,
    });
    materialRef.current = bodyMat;

    // Copper Hardware Material
    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xb96f48,
      roughness: 0.2,
      metalness: 0.95,
      wireframe: isWireframe,
    });

    // Shearling Collar Material
    const fleeceMat = new THREE.MeshStandardMaterial({
      color: 0xf4ebdd,
      roughness: 0.95,
      metalness: 0.05,
      wireframe: isWireframe,
    });

    // Ribbed Trims
    const ribMat = new THREE.MeshStandardMaterial({
      color: 0x111719,
      roughness: 0.8,
      wireframe: isWireframe,
    });

    // Torso Mesh
    const torsoGeo = new THREE.CylinderGeometry(0.85, 0.72, 1.7, 32, 16);
    torsoGeo.scale(1.15, 1, 0.75);
    const torso = new THREE.Mesh(torsoGeo, bodyMat);
    torso.position.y = 0.1;
    jacketGroup.add(torso);

    // Hem
    const hemGeo = new THREE.CylinderGeometry(0.74, 0.73, 0.22, 32);
    hemGeo.scale(1.15, 1, 0.75);
    const hem = new THREE.Mesh(hemGeo, ribMat);
    hem.position.y = -0.85;
    jacketGroup.add(hem);

    // Collar
    const collarGeo = new THREE.TorusGeometry(0.58, 0.22, 16, 32, Math.PI * 1.2);
    collarGeo.rotateX(Math.PI / 2.3);
    collarGeo.rotateZ(Math.PI / 1.1);
    const collar = new THREE.Mesh(collarGeo, fleeceMat);
    collar.position.set(0, 0.92, 0.05);
    jacketGroup.add(collar);

    // Center Copper Zipper
    const zipGeo = new THREE.BoxGeometry(0.05, 1.65, 0.06);
    const zip = new THREE.Mesh(zipGeo, copperMat);
    zip.position.set(0, 0.1, 0.58);
    jacketGroup.add(zip);

    // Left & Right Sleeves
    const leftSleeveGeo = new THREE.CylinderGeometry(0.35, 0.26, 1.5, 24);
    leftSleeveGeo.rotateZ(-Math.PI / 7);
    const leftSleeve = new THREE.Mesh(leftSleeveGeo, bodyMat);
    leftSleeve.position.set(1.15, 0.05, 0);
    jacketGroup.add(leftSleeve);

    const rightSleeveGeo = new THREE.CylinderGeometry(0.35, 0.26, 1.5, 24);
    rightSleeveGeo.rotateZ(Math.PI / 7);
    const rightSleeve = new THREE.Mesh(rightSleeveGeo, bodyMat);
    rightSleeve.position.set(-1.15, 0.05, 0);
    jacketGroup.add(rightSleeve);

    scene.add(jacketGroup);

    // Circular Display Pedestal / Orbit Grid
    const gridHelper = new THREE.PolarGridHelper(2.5, 16, 8, 64, 0xb96f48, 0x082c2e);
    gridHelper.position.y = -1.2;
    scene.add(gridHelper);

    // Animation Loop
    let animId: number;
    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      torsoGeo.dispose();
      hemGeo.dispose();
      collarGeo.dispose();
      zipGeo.dispose();
      leftSleeveGeo.dispose();
      rightSleeveGeo.dispose();
      gridHelper.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isOpen, isWireframe, isAutoRotating]);

  if (!isOpen) return null;

  const currentProduct = product || {
    id: 'velora-3d-custom',
    name: 'Velora 3D Bespoke Jacket',
    category: 'varsity' as const,
    categoryLabel: 'Varsity Collection',
    price: 18500,
    originalPrice: 24000,
    discountPercent: 23,
    rating: 4.98,
    reviewsCount: 340,
    image: '/src/assets/images/velora_varsity_jacket_1798540105202.jpg',
    gallery: [],
    description: 'Interactive 3D model with real-time PBR shaders and antique copper zippers.',
    story: '',
    features: [],
    material: 'Virgin Wool & Italian Nappa Leather',
    lining: 'Cupro Satin',
    hardware: 'Antiqued Burnt Copper',
    fit: 'European Tailored',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'] as any,
    colors: [],
    inStock: true,
    stockCount: 12,
  };

  const handleAddToCart = () => {
    addToCart(currentProduct, selectedSize, colorName, 1);
  };

  const handleInstantBuy = () => {
    addToCart(currentProduct, selectedSize, colorName, 1);
    onClose();
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-in fade-in duration-300">
      <div className="relative w-full max-w-5xl rounded-3xl bg-[#061C20] border border-[#B96F48]/50 shadow-[0_30px_90px_rgba(0,0,0,0.95)] overflow-hidden my-auto max-h-[95vh] flex flex-col">
        {/* Top Header */}
        <div className="p-5 border-b border-[#B96F48]/25 bg-[#082C2E]/85 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#B96F48]/20 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72]">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-editorial text-xl sm:text-2xl text-[#F4EBDD] font-medium">
                  Interactive 3D Jacket Studio
                </h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#B96F48] text-white font-bold uppercase tracking-wider">
                  Real WebGL
                </span>
              </div>
              <p className="text-xs text-[#D9B99A]/70">
                Drag to rotate in 360° · Scroll to zoom · Inspect bespoke textures & copper hardware
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#D9B99A] hover:text-white hover:bg-[#082C2E] transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 3D Viewport & Control Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-hidden">
          {/* 3D Canvas Area */}
          <div className="lg:col-span-8 relative min-h-[380px] sm:min-h-[460px] bg-[#061C20] flex items-center justify-center">
            <div ref={mountRef} className="w-full h-full min-h-[380px] sm:min-h-[460px] cursor-grab active:cursor-grabbing" />

            {/* Quick 3D Viewport Controls Pill */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#082C2E]/85 border border-[#B96F48]/40 backdrop-blur-md shadow-lg text-xs">
              <button
                onClick={() => setIsAutoRotating(!isAutoRotating)}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  isAutoRotating ? 'bg-[#B96F48] text-white' : 'text-[#D9B99A] hover:text-white'
                }`}
              >
                Auto-Rotate: {isAutoRotating ? 'ON' : 'OFF'}
              </button>
              <span className="text-[#B96F48]/40">|</span>
              <button
                onClick={() => setIsWireframe(!isWireframe)}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  isWireframe ? 'bg-[#B96F48] text-white' : 'text-[#D9B99A] hover:text-white'
                }`}
              >
                Wireframe: {isWireframe ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          {/* Right Customization & Purchase Panel */}
          <div className="lg:col-span-4 p-6 bg-[#082C2E]/70 border-t lg:border-t-0 lg:border-l border-[#B96F48]/25 flex flex-col justify-between space-y-6 overflow-y-auto">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold text-[#D69A72] uppercase tracking-wider">
                  {currentProduct.categoryLabel}
                </span>
                <h3 className="font-editorial text-xl sm:text-2xl text-[#F4EBDD] font-medium mt-0.5">
                  {currentProduct.name}
                </h3>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="font-mono text-2xl font-bold text-[#F4EBDD]">
                    Rs. {currentProduct.price.toLocaleString()}
                  </span>
                  {currentProduct.originalPrice > currentProduct.price && (
                    <span className="font-mono text-xs text-[#D9B99A]/50 line-through">
                      Rs. {currentProduct.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              {/* 3D Color Switcher */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[#F4EBDD] block">
                  Material Finish: <strong className="text-[#D69A72]">{colorName}</strong>
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => handleColorChange(c)}
                      className={`flex items-center gap-2 p-2 rounded-xl border text-xs transition-all cursor-pointer ${
                        selectedColor === c.hex
                          ? 'bg-[#061C20] border-[#B96F48] text-white shadow-md'
                          : 'bg-[#082C2E] border-[#B96F48]/20 text-[#D9B99A] hover:border-[#B96F48]/40'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/30 shrink-0"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className="truncate">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[#F4EBDD] block">
                  Tailored Size: <strong className="text-[#D69A72]">{selectedSize}</strong>
                </span>
                <div className="flex gap-2">
                  {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`w-10 h-10 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-[#B96F48] text-white shadow-md scale-105'
                          : 'bg-[#061C20] text-[#D9B99A] border border-[#B96F48]/30 hover:border-[#B96F48]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3D Specs Highlight */}
              <div className="p-3.5 rounded-xl bg-[#061C20]/80 border border-[#B96F48]/20 space-y-1 text-xs">
                <div className="flex items-center justify-between text-[#D9B99A]/80">
                  <span>Hardware Finish:</span>
                  <span className="text-[#F4EBDD] font-medium">Antiqued Burnt Copper</span>
                </div>
                <div className="flex items-center justify-between text-[#D9B99A]/80">
                  <span>Collar Material:</span>
                  <span className="text-[#F4EBDD] font-medium">Warm Ivory Shearling Fleece</span>
                </div>
                <div className="flex items-center justify-between text-[#D9B99A]/80">
                  <span>Tailored Fit:</span>
                  <span className="text-[#F4EBDD] font-medium">European Biker / Bomber</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2.5 pt-2 border-t border-[#B96F48]/20">
              <button
                onClick={handleAddToCart}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#B96F48] to-[#9B5532] hover:from-[#C77C54] text-white font-semibold text-xs tracking-wide shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Custom 3D Jacket to Bag</span>
              </button>

              <button
                onClick={handleInstantBuy}
                className="w-full py-3 px-4 rounded-xl bg-[#061C20] hover:bg-[#082C2E] border border-[#B96F48]/50 text-[#D69A72] font-semibold text-xs tracking-wide flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <Zap className="w-4 h-4" />
                <span>Instant Checkout (Cash on Delivery)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
