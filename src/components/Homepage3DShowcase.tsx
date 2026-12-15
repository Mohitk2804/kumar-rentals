import { ContactShadows, Environment, Lightformer, MeshReflectorMaterial, OrbitControls, useGLTF, useProgress } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Camera, MapPin, Pause, Play, RotateCcw } from 'lucide-react';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';
import { VEHICLES } from '../data/vehicles';
import { ColourSelector } from './ColourSelector';
import { WhatsAppBookingButton } from './WhatsAppBookingButton';

useGLTF.setDecoderPath('/draco/');

type PresetId = 'showroom' | 'low' | 'profile' | 'cabin';

const PRESETS: { id: PresetId; label: string; pos: [number, number, number]; target: [number, number, number] }[] = [
  { id: 'showroom', label: '3/4 View', pos: [4.3, 1.65, 4.6], target: [0, 0.55, 0] },
  { id: 'low', label: 'Low Stance', pos: [3.2, 0.58, 3.5], target: [0, 0.42, 0] },
  { id: 'profile', label: 'Side Profile', pos: [5.4, 1.05, 0.1], target: [0, 0.55, 0] },
  { id: 'cabin', label: 'Inside Cabin', pos: [-0.25, 0.95, 0.15], target: [0.05, 0.75, -0.8] },
];

function GlbVehicle({
  slug,
  paintHex,
  autoRotate,
}: {
  slug: string;
  paintHex: string;
  autoRotate: boolean;
}) {
  const gltf = useGLTF(`/models/${slug}.glb`);
  const groupRef = useRef<THREE.Group>(null);

  const { clonedScene, paintMaterials } = useMemo(() => {
    const clone = gltf.scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);

    const scale = 4.25 / (Math.max(size.x, size.y, size.z) || 1);
    clone.scale.setScalar(scale);
    clone.position.set(0, 0, 0);
    clone.updateMatrixWorld(true);

    const scaledBox = new THREE.Box3().setFromObject(clone);
    const scaledCenter = new THREE.Vector3();
    scaledBox.getCenter(scaledCenter);

    // Ground specifically using wheel/tyre meshes if present so stray interior/helper vertices never lift the car into mid-air
    const wheelBox = new THREE.Box3();
    let hasWheels = false;
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const n = (child.name || '').toLowerCase();
        if (n.includes('wheel') || n.includes('tire') || n.includes('tyre')) {
          wheelBox.expandByObject(child);
          hasWheels = true;
        }
      }
    });

    const groundY = hasWheels && !wheelBox.isEmpty() ? wheelBox.min.y : scaledBox.min.y;

    clone.position.x = -scaledCenter.x;
    clone.position.z = -scaledCenter.z;
    clone.position.y = -groundY;

    const paints: THREE.MeshPhysicalMaterial[] = [];
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        const next = mats.map((m) => {
          if (!m) return m;
          const mName = (m.name || '').toLowerCase();
          const isPaint =
            (mName.includes('body') ||
              mName.includes('paint') ||
              mName.includes('carpaint') ||
              mName.includes('exterior')) &&
            !mName.includes('glass') &&
            !mName.includes('black') &&
            !mName.includes('chrome') &&
            !mName.includes('plastic');
          if (isPaint) {
            const pbr = (m instanceof THREE.MeshStandardMaterial ? m.clone() : new THREE.MeshPhysicalMaterial()) as THREE.MeshPhysicalMaterial;
            pbr.color = new THREE.Color(paintHex);
            pbr.metalness = 0.78;
            pbr.roughness = 0.15;
            if ('clearcoat' in pbr) {
              pbr.clearcoat = 1;
              pbr.clearcoatRoughness = 0.04;
            }
            pbr.envMapIntensity = 1.85;
            paints.push(pbr);
            return pbr;
          }
          return m;
        });
        child.material = Array.isArray(child.material) ? next : next[0];
      }
    });

    return { clonedScene: clone, paintMaterials: paints };
  }, [gltf.scene]);

  useEffect(() => {
    const target = new THREE.Color(paintHex);
    paintMaterials.forEach((mat) => {
      gsap.to(mat.color, {
        r: target.r,
        g: target.g,
        b: target.b,
        duration: 0.5,
        ease: 'power2.out',
      });
    });
  }, [paintHex, paintMaterials]);

  useEffect(() => {
    if (!groupRef.current) return;
    gsap.fromTo(
      groupRef.current.rotation,
      { y: -0.3 },
      { y: 0.42, duration: 1.0, ease: 'power3.out' },
    );
  }, [slug]);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={clonedScene} />
    </group>
  );
}

function CameraController({
  preset,
  resetSignal,
  isMobile,
}: {
  preset: PresetId;
  resetSignal: number;
  isMobile: boolean;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);

  useEffect(() => {
    const cfg = PRESETS.find((p) => p.id === preset) ?? PRESETS[0];
    const mScale = isMobile && preset !== 'cabin' ? 1.25 : 1;

    gsap.killTweensOf(camera.position);
    gsap.to(camera.position, {
      x: cfg.pos[0] * mScale,
      y: cfg.pos[1] * (isMobile && preset !== 'cabin' ? 1.12 : 1),
      z: cfg.pos[2] * mScale,
      duration: 1.0,
      ease: 'power3.inOut',
    });

    if (controlsRef.current) {
      gsap.killTweensOf(controlsRef.current.target);
      gsap.to(controlsRef.current.target, {
        x: cfg.target[0],
        y: cfg.target[1],
        z: cfg.target[2],
        duration: 1.0,
        ease: 'power3.inOut',
        onUpdate: () => controlsRef.current?.update(),
      });
    }
  }, [preset, resetSignal, isMobile, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      enablePan={false}
      enableZoom={true}
      minDistance={preset === 'cabin' ? 0.25 : 2.6}
      maxDistance={preset === 'cabin' ? 1.4 : 9.5}
      minPolarAngle={preset === 'cabin' ? Math.PI / 4 : Math.PI / 6}
      maxPolarAngle={preset === 'cabin' ? Math.PI / 1.75 : Math.PI / 2.04}
    />
  );
}

function TurntableFloorRing({ isDark }: { isDark: boolean }) {
  return (
    <group position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh>
        <ringGeometry args={[2.55, 2.6, 96]} />
        <meshBasicMaterial color={isDark ? '#E5C17B' : '#1D4ED8'} transparent opacity={0.65} />
      </mesh>
      <mesh>
        <ringGeometry args={[3.45, 3.47, 96]} />
        <meshBasicMaterial color={isDark ? '#FFFFFF' : '#090A0D'} transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

function ShowroomLoaderOverlay() {
  const { active, progress } = useProgress();
  if (!active) return null;
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/35 backdrop-blur-sm pointer-events-none">
      <div className="px-5 py-3 rounded-full bg-[var(--bg-surface)]/90 border border-[var(--border-hairline)] flex items-center gap-3 shadow-lg">
        <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-ping" />
        <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-primary)]">
          Loading 3D Model · {Math.round(progress)}%
        </span>
      </div>
    </div>
  );
}

export function Homepage3DShowcase() {
  const { theme } = useTheme();
  const showcaseVehicles = useMemo(
    () => [
      VEHICLES.find((v) => v.id === 'ertiga') ?? VEHICLES[0],
      VEHICLES.find((v) => v.id === 'creta') ?? VEHICLES[2],
    ],
    [],
  );

  const [doorsOpen, setDoorsOpen] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState(showcaseVehicles[0].slug);
  const [colorMap, setColorMap] = useState<Record<string, string>>({});
  const [preset, setPreset] = useState<PresetId>('showroom');
  const [resetSignal, setResetSignal] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    const timer = window.setTimeout(() => setDoorsOpen(true), 650);
    return () => {
      window.removeEventListener('resize', check);
      window.clearTimeout(timer);
    };
  }, []);

  const activeVehicle = showcaseVehicles.find((v) => v.slug === selectedSlug) ?? showcaseVehicles[0];
  const activeColorId = colorMap[activeVehicle.id] ?? activeVehicle.colors[0].id;
  const activeColor =
    activeVehicle.colors.find((c) => c.id === activeColorId) ?? activeVehicle.colors[0];

  const isDark = theme === 'dark';
  const stageBg = isDark ? '#05060A' : '#ECEEF2';
  const floorColor = isDark ? '#07090F' : '#DFE2E8';

  const scrollToFleet = () => {
    const el = document.getElementById('fleet');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="showcase-3d"
      aria-label="Kumar Rentals Walk-In 3D Showroom"
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden select-none"
      style={{ backgroundColor: stageBg }}
    >
      {/* ARCHITECTURAL SHOWROOM ENTRANCE DOORS (PART OPEN ON LOAD) */}
      <AnimatePresence>
        {!doorsOpen && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[80] flex pointer-events-none"
          >
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              className="w-1/2 h-full bg-[#030305] border-r border-[#E5C17B]/30 flex items-center justify-end pr-4 sm:pr-8"
            >
              <span className="font-display font-bold text-2xl sm:text-5xl tracking-[0.3em] text-white">
                KUMAR
              </span>
            </motion.div>
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              className="w-1/2 h-full bg-[#030305] border-l border-[#E5C17B]/30 flex items-center justify-start pl-4 sm:pl-8"
            >
              <span className="font-display font-bold text-2xl sm:text-5xl tracking-[0.3em] text-[#E5C17B]">
                RENTALS
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULL-SCREEN LIVE 3D SHOWROOM CANVAS */}
      <div className="absolute inset-0 z-0">
        <ShowroomLoaderOverlay />
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.4] : [1, 2]}
          camera={{ position: [4.3, 1.65, 4.6], fov: isMobile ? 44 : 34, near: 0.1, far: 60 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          className="w-full h-full touch-pan-y"
        >
          <color attach="background" args={[stageBg]} />
          <fog attach="fog" args={[stageBg, 15, 36]} />

          <ambientLight intensity={isDark ? 0.85 : 1.1} />
          <hemisphereLight args={['#FFFFFF', floorColor, 0.9]} />
          <spotLight position={[0, 11, 5]} angle={0.58} penumbra={0.8} intensity={4.4} castShadow={!isMobile} />
          <directionalLight position={[-6, 5, 4]} intensity={1.8} color="#DCE8FF" />
          <directionalLight position={[6, 4, -4]} intensity={1.6} color="#FFE8C2" />

          <Environment resolution={isMobile ? 128 : 256}>
            <Lightformer form="rect" intensity={5.8} position={[0, 7, 1]} scale={[20, 3.5, 1]} rotation={[Math.PI / 2, 0, 0]} color="#FFFFFF" />
            <Lightformer form="rect" intensity={2.8} position={[-8, 3, 2]} scale={[8, 2.5, 1]} rotation={[0, Math.PI / 2, 0]} color="#DCE8FF" />
            <Lightformer form="ring" intensity={2.4} position={[8, 3, -2]} scale={4} rotation={[0, -Math.PI / 2, 0]} color="#F5D39E" />
          </Environment>

          <Suspense fallback={null}>
            <GlbVehicle
              slug={activeVehicle.slug}
              paintHex={activeColor.hex}
              autoRotate={autoRotate && preset !== 'cabin'}
            />
          </Suspense>

          <TurntableFloorRing isDark={isDark} />

          <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[50, 50]} />
            <MeshReflectorMaterial
              blur={[320, 90]}
              resolution={512}
              mixBlur={0.9}
              mixStrength={isDark ? 42 : 20}
              roughness={0.52}
              color={floorColor}
              metalness={isDark ? 0.68 : 0.25}
              mirror={isDark ? 0.58 : 0.35}
            />
          </mesh>
          <ContactShadows position={[0, 0.01, 0]} opacity={0.55} scale={11} blur={2} far={3} />

          <CameraController preset={preset} resetSignal={resetSignal} isMobile={isMobile} />
        </Canvas>
      </div>

      {/* TOP SHOWROOM HUD (MINIMALIST GLASS — DOES NOT BLOCK CAR) */}
      <div className="relative z-10 max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-14 pt-20 sm:pt-24 flex flex-col sm:flex-row sm:items-start justify-between gap-4 pointer-events-none">
        <div className="space-y-2 pointer-events-auto">
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)]/80 backdrop-blur-xl border border-[var(--border-hairline)] text-[10px] font-mono uppercase tracking-[0.18em]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <MapPin className="w-3 h-3 text-[var(--accent)]" />
            <span className="text-[var(--text-primary)]">
              Ulhasnagar · Ambernath · Kalyan · Badlapur
            </span>
            <span className="text-[var(--accent)]">| Mumbai Coming Soon</span>
          </div>

          <h1 className="font-display font-semibold text-2xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[var(--text-primary)]">
            YOUR JOURNEY.{' '}
            <span className="font-serif italic font-normal text-[var(--accent)]">
              YOUR CHOICE.
            </span>
          </h1>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
            RENTALS START FROM JUST ₹1,200/-
          </p>
        </div>

        {/* Bay Switcher: 01 Ertiga | 02 Creta */}
        <div className="pointer-events-auto inline-flex rounded-full p-1 bg-[var(--bg-surface)]/85 backdrop-blur-xl border border-[var(--border-hairline)] self-start">
          {showcaseVehicles.map((v, idx) => {
            const active = v.slug === activeVehicle.slug;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setSelectedSlug(v.slug);
                  setPreset('showroom');
                }}
                className={`px-4 sm:px-5 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] transition-all cursor-pointer min-h-[38px] ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                0{idx + 1} · {v.name.replace('Maruti Suzuki ', '').replace('Hyundai ', '')}
              </button>
            );
          })}
        </div>
      </div>

      {/* BOTTOM SHOWROOM CONSOLE */}
      <div className="absolute bottom-4 sm:bottom-6 inset-x-0 z-10 px-4 sm:px-8 lg:px-14 pointer-events-none">
        <div className="max-w-[1560px] mx-auto p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)]/85 backdrop-blur-2xl border border-[var(--border-hairline)] flex flex-col xl:flex-row xl:items-center justify-between gap-4 pointer-events-auto shadow-2xl">
          {/* Active Car + Camera Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="mr-3">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                3D Showroom Floor
              </div>
              <div className="font-display font-semibold text-lg sm:text-xl text-[var(--text-primary)]">
                {activeVehicle.name}
              </div>
            </div>

            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPreset(p.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] border transition-all cursor-pointer min-h-[38px] ${
                  preset === p.id
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)] font-semibold'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--accent)]'
                }`}
              >
                <Camera className="w-3 h-3" aria-hidden="true" />
                <span>{p.label}</span>
              </button>
            ))}

            <button
              type="button"
              onClick={() => setAutoRotate((r) => !r)}
              aria-label={autoRotate ? 'Pause spin' : 'Auto spin'}
              className="w-9 h-9 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-secondary)] hover:border-[var(--accent)] cursor-pointer"
            >
              {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setPreset('showroom');
                setResetSignal((n) => n + 1);
              }}
              aria-label="Reset camera"
              className="w-9 h-9 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-secondary)] hover:border-[var(--accent)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Paint Swatches + Actions */}
          <div className="flex flex-wrap items-center justify-between xl:justify-end gap-4">
            <ColourSelector
              colors={activeVehicle.colors}
              selectedColorId={activeColor.id}
              onSelect={(cId) => setColorMap((prev) => ({ ...prev, [activeVehicle.id]: cId }))}
              size="sm"
              showLabel={false}
            />

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={scrollToFleet}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--text-primary)] cursor-pointer min-h-[42px]"
              >
                <span>All 15 Cars</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <Link
                to={`/vehicle/${activeVehicle.slug}?color=${activeColor.id}`}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--border-hairline)] hover:border-[var(--accent)] text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--text-primary)] min-h-[42px]"
              >
                <span>Specs</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <WhatsAppBookingButton
                vehicleName={activeVehicle.name}
                colorName={activeColor.name}
                label="BOOK NOW"
                variant="compact"
                className="rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
