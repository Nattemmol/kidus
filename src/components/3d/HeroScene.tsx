import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Procedural Cinema Camera Rig in Three.js
 * 
 * Features:
 * - High-detail Cinema Camera Chassis with carbon/matte textures
 * - Multi-element Cine Prime Lens with geared focus ring & anamorphic coating
 * - Matte Box with barn door flags
 * - Articulated Director's Viewfinder Monitor with live REC display
 * - Top NATO Rail & Carry Handle with electric lime grip
 * - Rear V-Mount Cinema Battery Pack
 * - Pulsing Red Tally Recording Indicator & Emissive Glow
 * - Interactive 360° OrbitControls & Ambient Studio Lighting
 */
function CinemaCameraModel({ autoAnimate = true }: { autoAnimate?: boolean }) {
  const cameraGroupRef = useRef<THREE.Group>(null);
  const tallyLightRef = useRef<THREE.PointLight>(null);
  const tallyMeshRef = useRef<THREE.Mesh>(null);
  const focusRingRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Pulse red tally recording light
    if (tallyLightRef.current && tallyMeshRef.current) {
      const pulse = (Math.sin(t * 4.0) + 1) * 0.5;
      tallyLightRef.current.intensity = 0.8 + pulse * 2.0;
      const tallyMat = tallyMeshRef.current.material as THREE.MeshStandardMaterial;
      if (tallyMat) {
        tallyMat.emissiveIntensity = 0.8 + pulse * 1.5;
      }
    }

    // Subtle continuous rotation of the focus gear ring
    if (focusRingRef.current && autoAnimate) {
      focusRingRef.current.rotation.z = Math.sin(t * 0.5) * 0.4;
    }
  });

  return (
    <group ref={cameraGroupRef} position={[0, -0.15, 0]} scale={1.25}>
      {/* ─── MAIN CAMERA BODY CHASSIS ───────────────────────── */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.8, 1.4, 2.0]} />
        <meshStandardMaterial
          color="#161616"
          roughness={0.25}
          metalness={0.85}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Body Side Accents & Ribs */}
      <mesh position={[-0.91, 0, 0]}>
        <boxGeometry args={[0.04, 1.1, 1.6]} />
        <meshStandardMaterial color="#0d0d0d" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh position={[0.91, 0, 0]}>
        <boxGeometry args={[0.04, 1.1, 1.6]} />
        <meshStandardMaterial color="#0d0d0d" roughness={0.4} metalness={0.7} />
      </mesh>

      {/* Top Deck Plate */}
      <mesh position={[0, 0.71, 0]}>
        <boxGeometry args={[1.7, 0.05, 1.9]} />
        <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* ─── LENS MOUNT & CINEMA PRIME LENS ─────────────────── */}
      {/* Lens Mount Flange Collar */}
      <mesh position={[0, 0, 1.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.72, 0.78, 0.16, 36]} />
        <meshStandardMaterial color="#2e2e2e" metalness={0.95} roughness={0.15} />
      </mesh>

      {/* Lens Barrel Base */}
      <mesh position={[0, 0, 1.35]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.64, 0.68, 0.45, 36]} />
        <meshStandardMaterial color="#141414" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Geared Focus Ring with Ridges */}
      <group ref={focusRingRef} position={[0, 0, 1.65]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.66, 0.66, 0.22, 36]} />
          <meshStandardMaterial color="#1f1f1f" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Gear Teeth Marks */}
        {[...Array(20)].map((_, i) => {
          const angle = (i * Math.PI * 2) / 20;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.67, Math.sin(angle) * 0.67, 0]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[0.035, 0.07, 0.18]} />
              <meshStandardMaterial color="#3a3a3a" metalness={0.8} />
            </mesh>
          );
        })}
      </group>

      {/* Anamorphic Front Accent Ring (Electric Lime #D5FF40) */}
      <mesh position={[0, 0, 1.82]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.65, 0.04, 16, 48]} />
        <meshStandardMaterial
          color="#D5FF40"
          emissive="#D5FF40"
          emissiveIntensity={1.2}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Front Optical Glass Element */}
      <mesh position={[0, 0, 1.84]}>
        <sphereGeometry args={[0.6, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.4]} />
        <meshPhysicalMaterial
          color="#22d3ee"
          transmission={0.85}
          roughness={0.05}
          ior={1.6}
          thickness={0.8}
          transparent={true}
          opacity={0.75}
        />
      </mesh>

      {/* ─── MATTE BOX & SUN HOOD ───────────────────────────── */}
      {/* Matte Box Frame */}
      <mesh position={[0, 0, 2.05]}>
        <boxGeometry args={[1.75, 1.4, 0.24]} />
        <meshStandardMaterial color="#0f0f0f" roughness={0.35} metalness={0.6} />
      </mesh>
      {/* Cutout aperture inside matte box */}
      <mesh position={[0, 0, 2.06]}>
        <circleGeometry args={[0.64, 32]} />
        <meshBasicMaterial color="#050505" />
      </mesh>

      {/* Top Barn Door Flag */}
      <mesh position={[0, 0.8, 2.22]} rotation={[-0.45, 0, 0]}>
        <boxGeometry args={[1.8, 0.4, 0.02]} />
        <meshStandardMaterial color="#0c0c0c" roughness={0.5} />
      </mesh>
      {/* Bottom Barn Door Flag */}
      <mesh position={[0, -0.8, 2.22]} rotation={[0.45, 0, 0]}>
        <boxGeometry args={[1.8, 0.4, 0.02]} />
        <meshStandardMaterial color="#0c0c0c" roughness={0.5} />
      </mesh>
      {/* Left Barn Door Flag */}
      <mesh position={[-0.98, 0, 2.22]} rotation={[0, 0.45, 0]}>
        <boxGeometry args={[0.02, 1.4, 0.38]} />
        <meshStandardMaterial color="#0c0c0c" roughness={0.5} />
      </mesh>
      {/* Right Barn Door Flag */}
      <mesh position={[0.98, 0, 2.22]} rotation={[0, -0.45, 0]}>
        <boxGeometry args={[0.02, 1.4, 0.38]} />
        <meshStandardMaterial color="#0c0c0c" roughness={0.5} />
      </mesh>

      {/* ─── TOP HANDLE & NATO RAIL ─────────────────────────── */}
      {/* NATO Top Rail */}
      <mesh position={[0, 0.76, 0.1]}>
        <boxGeometry args={[0.42, 0.08, 1.55]} />
        <meshStandardMaterial color="#282828" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Front & Rear Handle Risers */}
      <mesh position={[0, 0.98, 0.55]}>
        <cylinderGeometry args={[0.075, 0.075, 0.4, 16]} />
        <meshStandardMaterial color="#1e1e1e" metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.98, -0.45]}>
        <cylinderGeometry args={[0.075, 0.075, 0.4, 16]} />
        <meshStandardMaterial color="#1e1e1e" metalness={0.8} />
      </mesh>
      {/* Main Top Grip Bar */}
      <mesh position={[0, 1.18, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 1.5, 16]} />
        <meshStandardMaterial color="#121212" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Handle Lime Accent Grip Stripe */}
      <mesh position={[0, 1.18, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.095, 0.095, 0.45, 16]} />
        <meshStandardMaterial color="#D5FF40" roughness={0.2} metalness={0.7} />
      </mesh>

      {/* ─── ARTICULATING SIDE VIEWFINDER / MONITOR ─────────── */}
      <group position={[-1.15, 0.35, 0.35]} rotation={[0, 0.35, 0]}>
        {/* Support Rod */}
        <mesh position={[0.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.045, 0.045, 0.28, 12]} />
          <meshStandardMaterial color="#252525" metalness={0.9} />
        </mesh>
        {/* Monitor Casing */}
        <mesh position={[-0.2, 0, 0]}>
          <boxGeometry args={[0.09, 0.95, 1.3]} />
          <meshStandardMaterial color="#141414" metalness={0.75} roughness={0.3} />
        </mesh>
        {/* Glowing LCD Screen */}
        <mesh position={[-0.255, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[1.2, 0.85]} />
          <meshBasicMaterial color="#041208" />
        </mesh>
        {/* REC Text / Grid Glow Indicator on Screen */}
        <mesh position={[-0.257, 0.26, -0.38]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[0.32, 0.12]} />
          <meshBasicMaterial color="#ef4444" />
        </mesh>
        {/* Screen Waveform Line */}
        <mesh position={[-0.257, -0.22, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[0.9, 0.07]} />
          <meshBasicMaterial color="#D5FF40" />
        </mesh>
      </group>

      {/* ─── REAR V-MOUNT CINEMA BATTERY ────────────────────── */}
      <mesh position={[0, -0.05, -1.28]}>
        <boxGeometry args={[1.35, 1.15, 0.58]} />
        <meshStandardMaterial color="#1e1e1e" roughness={0.35} metalness={0.5} />
      </mesh>
      {/* Battery Status LEDs (4 green pips) */}
      {[...Array(4)].map((_, i) => (
        <mesh key={i} position={[-0.33 + i * 0.22, 0.35, -1.58]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="#D5FF40" />
        </mesh>
      ))}

      {/* ─── TOP DIALS & CONTROLS ───────────────────────────── */}
      {/* Dial 1 */}
      <mesh position={[0.55, 0.76, 0.3]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.14, 20]} />
        <meshStandardMaterial color="#383838" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Dial 2 */}
      <mesh position={[0.55, 0.76, -0.2]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.14, 20]} />
        <meshStandardMaterial color="#383838" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* ─── RED TALLY RECORDING LIGHT ───────────────────────── */}
      <group position={[0.65, 0.55, 1.05]}>
        {/* Bezel */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.04, 16]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.9} />
        </mesh>
        {/* Glowing Tally Lens */}
        <mesh ref={tallyMeshRef} position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.03, 16]} />
          <meshStandardMaterial
            color="#ff1a1a"
            emissive="#ff0000"
            emissiveIntensity={1.2}
            roughness={0.1}
          />
        </mesh>
        <pointLight
          ref={tallyLightRef}
          color="#ff0000"
          intensity={1.5}
          distance={4}
          decay={2}
          position={[0, 0, 0.2]}
        />
      </group>

      {/* Secondary Front Tally on Matte Box */}
      <mesh position={[0.7, 0.58, 2.18]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
    </group>
  );
}

/**
 * Ambient floating anamorphic bokeh particles
 */
function CinematicParticles({ count = 28 }: { count?: number }) {
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 5,
          (Math.random() - 0.5) * 6,
        ] as [number, number, number],
        scale: Math.random() * 0.06 + 0.03,
      });
    }
    return temp;
  }, [count]);

  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.rotation.y = t * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position} scale={p.scale}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? '#D5FF40' : i % 3 === 1 ? '#22d3ee' : '#f5f3ef'}
            transparent
            opacity={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

export interface HeroSceneProps {
  className?: string;
  interactive?: boolean;
}

export function HeroScene({ className = '', interactive = true }: HeroSceneProps) {
  return (
    <div className={`relative w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] rounded-3xl overflow-hidden ${className}`}>
      <Canvas
        camera={{ position: [2.5, 1.2, 4.8], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        {/* Studio 3-Point Lighting Setup with High Visibility */}
        <ambientLight intensity={1.2} />
        {/* Crisp Key Light */}
        <directionalLight position={[6, 9, 6]} intensity={3.6} color="#ffffff" />
        {/* Soft Fill Light (cool studio cyan) */}
        <directionalLight position={[-6, 3, 4]} intensity={1.8} color="#7dd3fc" />
        {/* Punchy Electric Lime Backlight Rim Light */}
        <pointLight position={[0, 2.2, -3.2]} intensity={5.2} color="#D5FF40" distance={12} />
        {/* Front Soft Fill Light */}
        <pointLight position={[0, -0.5, 4.5]} intensity={2.2} color="#f5f3ef" distance={9} />

        {/* Lighter Studio Cyclorama Backdrop Disc to outline camera silhouette */}
        <mesh position={[0, 0, -3.0]}>
          <planeGeometry args={[12, 12]} />
          <meshBasicMaterial color="#27272a" />
        </mesh>

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.35}>
          <CinemaCameraModel autoAnimate={true} />
          <CinematicParticles />
        </Float>

        {/* User Orbit Drag Interaction */}
        {interactive && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={true}
            autoRotateSpeed={0.8}
            minPolarAngle={Math.PI / 3.5}
            maxPolarAngle={Math.PI / 1.7}
            dampingFactor={0.06}
          />
        )}
      </Canvas>
    </div>
  );
}

export default HeroScene;
