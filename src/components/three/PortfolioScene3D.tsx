import React, { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Tracks both overall page scroll (0..1) and dedicated Hero section scroll (0..1)
 * so the Hero's exploded 3D gyroscope stays locked to Beats 01, 02, and 03.
 */
function useScrollAndPointer() {
  const pageScrollRef = useRef(0);
  const heroScrollRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const maxPage =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      pageScrollRef.current = THREE.MathUtils.clamp(scrollY / maxPage, 0, 1);

      const heroEl = document.getElementById("home");
      if (heroEl) {
        const heroScrollable = Math.max(
          heroEl.offsetHeight - window.innerHeight,
          1
        );
        heroScrollRef.current = THREE.MathUtils.clamp(
          scrollY / heroScrollable,
          0,
          1
        );
      } else {
        heroScrollRef.current = 0;
      }
    };
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return { pageScrollRef, heroScrollRef, pointerRef };
}

/**
 * Smooth bell curve peaking at 1.0 around heroProgress = 0.5 (Beat 02 exploded state).
 */
function explodeCurve(h: number): number {
  const t = THREE.MathUtils.clamp((h - 0.14) / 0.72, 0, 1);
  return Math.sin(t * Math.PI);
}

/**
 * Apple Keynote-inspired Studio 3D Scene featuring the Exploded Titanium Gyroscope.
 * - Beat 01 (0.00–0.33): Assembled sleek obsidian-gold ring framing the Hero portrait.
 * - Beat 02 (0.33–0.66): Real 3D exploded view — 3 concentric rings separate on distinct axes.
 * - Beat 03 (0.66–1.00): Rings snap smoothly back together around a glowing core for the finale.
 */
function SceneContent({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera, size } = useThree();
  const isMobile = size.width < 768;
  const { pageScrollRef, heroScrollRef, pointerRef } = useScrollAndPointer();

  // Gyroscope assembly refs
  const gyroRootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const filamentRef = useRef<THREE.Mesh>(null);
  const ticksRef = useRef<THREE.InstancedMesh>(null);
  const corePearlRef = useRef<THREE.Mesh>(null);
  const satNodeARef = useRef<THREE.Mesh>(null);
  const satNodeBRef = useRef<THREE.Mesh>(null);
  const satNodeCRef = useRef<THREE.Mesh>(null);

  const tickCount = 36;
  const tickDummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (!ticksRef.current) return;
    const radius = 2.68;
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 3 === 0;
      tickDummy.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        0
      );
      tickDummy.rotation.set(0, 0, angle);
      tickDummy.scale.set(isMajor ? 0.16 : 0.085, 0.022, 0.028);
      tickDummy.updateMatrix();
      ticksRef.current.setMatrixAt(i, tickDummy.matrix);
    }
    ticksRef.current.instanceMatrix.needsUpdate = true;
  }, [tickDummy]);

  // Lower-page landmarks
  const midSculpture = useRef<THREE.Group>(null);
  const lowerSculpture = useRef<THREE.Mesh>(null);
  const contactBeacon = useRef<THREE.Group>(null);
  const gridRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const gridCount = 63;

  const barCoords = useMemo(() => {
    const coords: { x: number; z: number; phase: number; height: number }[] = [];
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 7; j++) {
        const seed = Math.sin(i * 19.13 + j * 73.71) * 43758.5453;
        const frac = seed - Math.floor(seed);
        coords.push({
          x: (i - 4) * 0.85,
          z: (j - 3) * 0.85,
          phase: frac * Math.PI * 2,
          height: 0.22 + frac * 1.1,
        });
      }
    }
    return coords;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const h = heroScrollRef.current; // 0..1 across Hero's 3 beats
    const s = pageScrollRef.current; // 0..1 across full site
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // Normalized post-hero scroll so lower sections glide naturally after Beat 03
    const postHero = THREE.MathUtils.clamp((s - 0.28) / 0.72, 0, 1);

    const targetY = -postHero * 22;
    const targetX = reducedMotion || isMobile ? 0 : px * 0.38;
    const targetZ = (isMobile ? 10.6 : 8.6) - explodeCurve(h) * 0.55;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, delta * 3);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      targetY + (reducedMotion ? 0 : py * 0.2),
      delta * 3
    );
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, delta * 3);
    camera.lookAt(0, targetY, 0);

    if (reducedMotion) return;

    // Explode amount: 0 at Beat 01 -> 1.0 peak at Beat 02 -> 0 locked at Beat 03
    const explode = explodeCurve(h);

    // Move entire gyroscope cleanly across the 3 hero beats:
    // Beat 01: Right behind portrait edge (x = 1.65)
    // Beat 02: Moves left to center-stage left (x = -2.55) so Beat 02 glass cards sit cleanly on right
    // Beat 03: Centers dead-center (x = 0) behind the 4 Production metrics
    // Mobile centers and scales the gyroscope so it stays completely inside narrow viewports
    let gx = isMobile ? 0.0 : 1.55;
    let gy = isMobile ? 0.85 : 0.1;
    let gz = isMobile ? -3.4 : -2.8;
    let gScale = isMobile ? 0.64 : 1.0;

    if (h < 0.5) {
      const k = THREE.MathUtils.smoothstep(h, 0.08, 0.48);
      gx = THREE.MathUtils.lerp(isMobile ? 0.0 : 1.55, isMobile ? 0.0 : -2.55, k);
      gy = THREE.MathUtils.lerp(isMobile ? 0.85 : 0.1, isMobile ? 0.0 : 0.05, k);
      gz = THREE.MathUtils.lerp(isMobile ? -3.4 : -2.8, isMobile ? -2.8 : -1.6, k);
      gScale = THREE.MathUtils.lerp(isMobile ? 0.64 : 1.0, isMobile ? 0.72 : 1.12, k);
    } else {
      const k = THREE.MathUtils.smoothstep(h, 0.52, 0.92);
      gx = THREE.MathUtils.lerp(isMobile ? 0.0 : -2.55, 0.0, k);
      gy = THREE.MathUtils.lerp(isMobile ? 0.0 : 0.05, 0.15, k);
      gz = THREE.MathUtils.lerp(isMobile ? -2.8 : -1.6, -2.9, k);
      gScale = THREE.MathUtils.lerp(isMobile ? 0.72 : 1.12, isMobile ? 0.68 : 1.06, k);
    }

    if (gyroRootRef.current) {
      gyroRootRef.current.position.x = THREE.MathUtils.lerp(
        gyroRootRef.current.position.x,
        gx,
        delta * 4
      );
      gyroRootRef.current.position.y = THREE.MathUtils.lerp(
        gyroRootRef.current.position.y,
        gy,
        delta * 4
      );
      gyroRootRef.current.position.z = THREE.MathUtils.lerp(
        gyroRootRef.current.position.z,
        gz,
        delta * 4
      );
      gyroRootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(gyroRootRef.current.scale.x, gScale, delta * 4)
      );
      gyroRootRef.current.rotation.y =
        t * 0.12 + h * Math.PI * 1.15 + px * 0.22;
      gyroRootRef.current.rotation.x = 0.24 - py * 0.12 + explode * 0.22;
    }

    // Individual ring separation (true exploded hardware diagram!)
    if (outerRingRef.current) {
      outerRingRef.current.position.z = -explode * 1.25;
      outerRingRef.current.rotation.x = t * 0.08 + explode * 0.45;
      outerRingRef.current.rotation.y = t * 0.1;
      outerRingRef.current.scale.setScalar(1 + explode * 0.14);
    }
    if (midRingRef.current) {
      midRingRef.current.position.z = explode * 0.15;
      midRingRef.current.position.y = explode * 0.28;
      midRingRef.current.rotation.x = Math.PI * 0.36 - t * 0.16;
      midRingRef.current.rotation.z = t * 0.14 + explode * 0.6;
      midRingRef.current.scale.setScalar(1 + explode * 0.1);
    }
    if (innerRingRef.current) {
      innerRingRef.current.position.z = explode * 1.15;
      innerRingRef.current.rotation.y = Math.PI * 0.25 + t * 0.28;
      innerRingRef.current.rotation.x = Math.sin(t * 0.4) * 0.25 + explode * 0.35;
    }
    if (filamentRef.current) {
      filamentRef.current.rotation.z = -t * 0.22;
      filamentRef.current.rotation.x = Math.PI * 0.46 + Math.sin(t * 0.3) * 0.1;
      filamentRef.current.scale.setScalar(1 + explode * 0.2);
    }
    if (corePearlRef.current) {
      const pulse = 1 + Math.sin(t * 2.2) * 0.04 + explode * 0.22;
      corePearlRef.current.scale.setScalar(pulse);
    }

    // Orbiting gold satellite nodes spread outward during explode
    if (satNodeARef.current) {
      const r = 1.9 + explode * 1.15;
      satNodeARef.current.position.set(
        Math.cos(t * 0.6) * r,
        Math.sin(t * 0.6) * r * 0.6,
        explode * 0.8
      );
    }
    if (satNodeBRef.current) {
      const r = 1.6 + explode * 1.3;
      satNodeBRef.current.position.set(
        Math.cos(t * 0.48 + 2.1) * r,
        Math.sin(t * 0.48 + 2.1) * r,
        -explode * 0.55
      );
    }
    if (satNodeCRef.current) {
      const r = 1.4 + explode * 1.1;
      satNodeCRef.current.position.set(
        Math.sin(t * 0.52 + 4.2) * r,
        Math.cos(t * 0.52 + 4.2) * r * 0.5,
        explode * 1.25
      );
    }

    // Lower page landmarks
    if (midSculpture.current) {
      midSculpture.current.rotation.y = t * 0.14 + postHero * 1.8;
      midSculpture.current.rotation.z = Math.sin(t * 0.2) * 0.12;
    }
    if (lowerSculpture.current) {
      lowerSculpture.current.rotation.x = t * 0.12;
      lowerSculpture.current.rotation.y = t * 0.18;
    }
    if (contactBeacon.current) {
      contactBeacon.current.rotation.y = t * 0.16;
    }

    if (gridRef.current) {
      for (let i = 0; i < gridCount; i++) {
        const c = barCoords[i];
        const wave = Math.sin(t * 1.1 + c.phase) * 0.26 + 1;
        const height = c.height * wave;
        dummy.position.set(c.x, height * 0.5 - 1.0, c.z);
        dummy.scale.set(0.54, height, 0.54);
        dummy.updateMatrix();
        gridRef.current.setMatrixAt(i, dummy.matrix);
      }
      gridRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      {/* Studio procedural softbox reflections (zero external HDR fetch) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.0}
          color="#fff4dc"
          scale={[14, 2.4, 1]}
          position={[0, 7, 4]}
          rotation={[Math.PI / 2.6, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#e5e7eb"
          scale={[10, 6, 1]}
          position={[-9, 2, 2]}
          rotation={[0, Math.PI / 2.2, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.8}
          color="#d4af6a"
          scale={8}
          position={[8, -2, -2]}
          rotation={[0, -Math.PI / 2.5, 0]}
        />
      </Environment>

      <ambientLight intensity={0.28} />
      <directionalLight position={[5, 8, 6]} intensity={1.7} color="#fff5e0" />
      <directionalLight position={[-6, -2, 4]} intensity={0.9} color="#cbd5e1" />

      {/* ================= HERO: Exploded 3D Titanium Gyroscope ================= */}
      <group ref={gyroRootRef} position={[1.55, 0.1, -2.8]}>
        {/* Outer Obsidian-Titanium Ring */}
        <mesh ref={outerRingRef}>
          <torusGeometry args={[2.35, 0.28, 48, 128]} />
          <meshPhysicalMaterial
            color="#141418"
            metalness={0.96}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.07}
          />
          {/* Machined Watchmaker Radial Bezel Tick Marks */}
          <instancedMesh ref={ticksRef} args={[undefined, undefined, tickCount]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color="#d4af6a"
              metalness={1}
              roughness={0.18}
              emissive="#5c441a"
              emissiveIntensity={0.35}
            />
          </instancedMesh>
        </mesh>

        {/* Counter-rotating ultra-fine outer champagne filament */}
        <mesh ref={filamentRef}>
          <torusGeometry args={[2.86, 0.014, 16, 128]} />
          <meshStandardMaterial
            color="#e6c98e"
            metalness={1}
            roughness={0.15}
            emissive="#6e5321"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Middle Brushed-Platinum Gimbal Ring */}
        <mesh ref={midRingRef}>
          <torusGeometry args={[1.82, 0.085, 36, 120]} />
          <meshPhysicalMaterial
            color="#a6a9b0"
            metalness={0.96}
            roughness={0.24}
            clearcoat={0.85}
          />
        </mesh>

        {/* Inner Champagne Gold Precision Ring */}
        <mesh ref={innerRingRef}>
          <torusGeometry args={[1.28, 0.042, 28, 108]} />
          <meshStandardMaterial
            color="#d4af6a"
            metalness={1}
            roughness={0.16}
            emissive="#6e5321"
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* Central Glowing Liquid-Gold & Obsidian Core Pearl */}
        <mesh ref={corePearlRef}>
          <sphereGeometry args={[0.48, 64, 64]} />
          <meshPhysicalMaterial
            color="#e6c98e"
            metalness={0.94}
            roughness={0.12}
            clearcoat={1}
            emissive="#78571e"
            emissiveIntensity={0.28}
          />
        </mesh>

        {/* 3 Satellite Gold Nodes (explode outward in Beat 02) */}
        <mesh ref={satNodeARef}>
          <sphereGeometry args={[0.14, 32, 32]} />
          <meshStandardMaterial color="#e6c98e" metalness={1} roughness={0.15} />
        </mesh>
        <mesh ref={satNodeBRef}>
          <sphereGeometry args={[0.11, 32, 32]} />
          <meshStandardMaterial color="#d4af6a" metalness={1} roughness={0.18} />
        </mesh>
        <mesh ref={satNodeCRef}>
          <sphereGeometry args={[0.09, 32, 32]} />
          <meshStandardMaterial color="#f5f5f7" metalness={0.95} roughness={0.12} />
        </mesh>

        <Sparkles
          count={32}
          scale={7.6}
          size={1.6}
          speed={0.24}
          opacity={0.4}
          color="#e6c98e"
        />
      </group>

      {/* ================= ABOUT / SKILLS: Satin Titanium Arc (y = -7.0) ================= */}
      <group ref={midSculpture} position={[-4.8, -7.0, -4.5]}>
        <mesh>
          <torusGeometry args={[2.1, 0.18, 36, 100]} />
          <meshPhysicalMaterial
            color="#1c1c22"
            metalness={0.95}
            roughness={0.25}
            clearcoat={0.85}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.6, 0.4, 0]}>
          <torusGeometry args={[2.45, 0.018, 16, 100]} />
          <meshStandardMaterial color="#d4af6a" metalness={1} roughness={0.2} />
        </mesh>
      </group>

      {/* ================= PROJECTS / SERVICES: Liquid Knot (y = -13.0) ================= */}
      <Float speed={1.0} rotationIntensity={0.22} floatIntensity={0.35}>
        <mesh ref={lowerSculpture} position={[4.6, -13.0, -4.8]}>
          <torusKnotGeometry args={[1.35, 0.34, 128, 32]} />
          <meshPhysicalMaterial
            color="#16161b"
            metalness={0.96}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
      </Float>

      {/* ================= GITHUB: Dark Titanium Plinth Grid (y = -18.2) ================= */}
      <group position={[0.4, -18.2, -5.2]} rotation={[0.42, -0.35, 0]}>
        <instancedMesh ref={gridRef} args={[undefined, undefined, gridCount]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color="#1b1b21"
            metalness={0.9}
            roughness={0.28}
            emissive="#4a3816"
            emissiveIntensity={0.18}
          />
        </instancedMesh>
      </group>

      {/* ================= CONTACT: Floating Brushed Gold Halo (y = -22.4) ================= */}
      <group ref={contactBeacon} position={[3.8, -22.4, -4.2]}>
        <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.3}>
          <mesh>
            <sphereGeometry args={[1.15, 64, 64]} />
            <meshPhysicalMaterial
              color="#141418"
              metalness={0.96}
              roughness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.05}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2.35, 0.15, 0]}>
            <torusGeometry args={[1.9, 0.024, 24, 100]} />
            <meshStandardMaterial color="#d4af6a" metalness={1} roughness={0.18} />
          </mesh>
        </Float>
        <Sparkles
          count={20}
          scale={5.5}
          size={1.4}
          speed={0.2}
          opacity={0.32}
          color="#e6c98e"
        />
      </group>
    </>
  );
}

export function PortfolioScene3D() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        <Canvas
          camera={{ position: [0, 0, 8.6], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
        >
          <SceneContent reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
