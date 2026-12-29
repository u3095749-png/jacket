import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const ThreeHeroScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Respect reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Software WebGL guard
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 720;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x061c20, 0.04);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.appendChild(renderer.domElement);

    // Studio Environment Reflection for metallic copper & chrome highlights
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Warm Copper & Soft Ivory Atmospheric Lighting
    const keyLight = new THREE.DirectionalLight(0xf4ebdd, 2.2);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const copperRimLight = new THREE.PointLight(0xb96f48, 3.5, 16);
    copperRimLight.position.set(1.8, 1.2, 2);
    scene.add(copperRimLight);

    const tealAmbient = new THREE.HemisphereLight(0xd69a72, 0x061c20, 0.7);
    scene.add(tealAmbient);

    // -------------------------------------------------------------
    // SUBTLE EDGE FLOATING COPPER & CHAMPAGNE SPHERES
    // (Positioned cleanly outside the models' faces & jackets)
    // -------------------------------------------------------------
    const spheresGroup = new THREE.Group();

    const copperSphereMat = new THREE.MeshStandardMaterial({
      color: 0xb96f48,
      metalness: 0.96,
      roughness: 0.14,
      emissive: 0x4a2410,
      emissiveIntensity: 0.25,
    });

    const chromeSphereMat = new THREE.MeshStandardMaterial({
      color: 0xd9b99a,
      metalness: 0.98,
      roughness: 0.08,
    });

    const sphereConfigs = [
      { radius: 0.16, pos: [-5.1, 1.35, 0.2], mat: chromeSphereMat },
      { radius: 0.11, pos: [-1.45, -0.35, 0.6], mat: copperSphereMat },
      { radius: 0.14, pos: [4.85, 1.55, 0.3], mat: copperSphereMat },
      { radius: 0.08, pos: [4.65, -0.95, 0.5], mat: chromeSphereMat },
    ];

    const sphereMeshes: THREE.Mesh[] = [];
    const sphereBaseY: number[] = [];
    const sphereGeos: THREE.SphereGeometry[] = [];

    sphereConfigs.forEach((cfg) => {
      const geo = new THREE.SphereGeometry(cfg.radius, 28, 28);
      const mesh = new THREE.Mesh(geo, cfg.mat);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      spheresGroup.add(mesh);
      sphereMeshes.push(mesh);
      sphereBaseY.push(cfg.pos[1]);
      sphereGeos.push(geo);
    });

    scene.add(spheresGroup);

    // -------------------------------------------------------------
    // SUBTLE ATMOSPHERIC COPPER & CHAMPAGNE PARTICLES
    // -------------------------------------------------------------
    const particleCount = isSoftwareGl ? 90 : 180;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cCopper = new THREE.Color(0xb96f48);
    const cSoftCopper = new THREE.Color(0xd69a72);
    const cIvory = new THREE.Color(0xf4ebdd);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1.5;

      const pick = Math.random() > 0.55 ? cCopper : Math.random() > 0.3 ? cSoftCopper : cIvory;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // -------------------------------------------------------------
    // MOUSE PARALLAX & SUBTLE ANIMATION LOOP
    // -------------------------------------------------------------
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.targetX = nx;
      mouseRef.current.targetY = ny;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const delta = Math.min(clock.getDelta(), 0.1);
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        mouseRef.current.x = THREE.MathUtils.damp(mouseRef.current.x, mouseRef.current.targetX, 3.2, delta);
        mouseRef.current.y = THREE.MathUtils.damp(mouseRef.current.y, mouseRef.current.targetY, 3.2, delta);

        // Soft floating spheres
        sphereMeshes.forEach((mesh, idx) => {
          mesh.position.y = sphereBaseY[idx] + Math.sin(t * 0.9 + idx * 1.7) * 0.14;
        });
        spheresGroup.position.x = mouseRef.current.x * 0.18;
        spheresGroup.position.y = mouseRef.current.y * 0.1;

        // Subtle particle drift
        particles.rotation.y = t * 0.012;
        particles.position.x = mouseRef.current.x * 0.15;

        // Subtle camera parallax
        camera.position.x = THREE.MathUtils.damp(camera.position.x, mouseRef.current.x * 0.22, 3, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, mouseRef.current.y * 0.14, 3, delta);
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      particleGeo.dispose();
      sphereGeos.forEach((g) => g.dispose());
      copperSphereMat.dispose();
      chromeSphereMat.dispose();
      particleMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
};
