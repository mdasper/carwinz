import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  MeshReflectorMaterial,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

function AlloyWheel({ position }) {
  const wheelRef = useRef();

  useFrame((_, delta) => {
    if (wheelRef.current) {
      wheelRef.current.rotation.x += delta * 0.45;
    }
  });

  const spokes = useMemo(() => [0, 1, 2, 3, 4], []);

  return (
    <group position={position}>
      <group ref={wheelRef}>
        {/* Tire */}
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.24, 32]} />
          <meshStandardMaterial color="#141619" roughness={0.8} metalness={0.15} />
        </mesh>
        {/* Rim Barrel */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.27, 0.27, 0.25, 24]} />
          <meshStandardMaterial color="#6B7478" roughness={0.22} metalness={0.92} />
        </mesh>
        {/* Spokes */}
        {spokes.map((idx) => (
          <mesh
            key={idx}
            rotation={[(idx * Math.PI * 2) / 5, 0, 0]}
            position={[position[0] > 0 ? 0.11 : -0.11, 0, 0]}
          >
            <boxGeometry args={[0.03, 0.48, 0.045]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.18} metalness={0.95} />
          </mesh>
        ))}
        {/* Gold Center Cap */}
        <mesh
          rotation={[0, 0, Math.PI / 2]}
          position={[position[0] > 0 ? 0.125 : -0.125, 0, 0]}
        >
          <cylinderGeometry args={[0.065, 0.065, 0.02, 16]} />
          <meshStandardMaterial
            color="#FFC629"
            emissive="#FFC629"
            emissiveIntensity={0.25}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
      </group>
      {/* Gold Brake Caliper */}
      <mesh position={[position[0] > 0 ? 0.05 : -0.05, 0.12, -0.12]}>
        <boxGeometry args={[0.07, 0.14, 0.12]} />
        <meshStandardMaterial color="#FFC629" roughness={0.25} metalness={0.8} />
      </mesh>
    </group>
  );
}

function LuxuryCarModel({ mouseRef }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetRotY = -0.58 + (mouseRef.current?.x || 0) * 0.28 + Math.sin(t * 0.35) * 0.06;
    const targetRotX = (mouseRef.current?.y || 0) * 0.08;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.06
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      0.06
    );
  });

  return (
    <Float speed={1.4} rotationIntensity={0.04} floatIntensity={0.12}>
      <group ref={groupRef} position={[0, -0.45, 0]}>
        {/* Lower Chassis / Body */}
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.95, 0.44, 4.45]} />
          <meshPhysicalMaterial
            color="#1E2428"
            metalness={0.85}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.05}
            reflectivity={1}
          />
        </mesh>

        {/* Sculpted Hood Slope */}
        <mesh position={[0, 0.65, 1.25]} rotation={[0.09, 0, 0]} castShadow>
          <boxGeometry args={[1.82, 0.14, 1.75]} />
          <meshPhysicalMaterial
            color="#1A2024"
            metalness={0.9}
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>

        {/* Cabin / Glasshouse */}
        <mesh position={[0, 0.9, -0.25]} castShadow>
          <boxGeometry args={[1.56, 0.48, 2.05]} />
          <meshPhysicalMaterial
            color="#0B0E11"
            metalness={0.3}
            roughness={0.05}
            clearcoat={1}
            transmission={0.15}
          />
        </mesh>

        {/* Roofline Accent */}
        <mesh position={[0, 1.15, -0.3]} castShadow>
          <boxGeometry args={[1.42, 0.06, 1.65]} />
          <meshPhysicalMaterial
            color="#232A2F"
            metalness={0.92}
            roughness={0.12}
            clearcoat={1}
          />
        </mesh>

        {/* Gold Side Trim Line */}
        <mesh position={[0.985, 0.42, 0]}>
          <boxGeometry args={[0.015, 0.035, 3.6]} />
          <meshStandardMaterial
            color="#FFC629"
            emissive="#FFC629"
            emissiveIntensity={0.45}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[-0.985, 0.42, 0]}>
          <boxGeometry args={[0.015, 0.035, 3.6]} />
          <meshStandardMaterial
            color="#FFC629"
            emissive="#FFC629"
            emissiveIntensity={0.45}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Front Grille */}
        <mesh position={[0, 0.41, 2.24]}>
          <boxGeometry args={[1.2, 0.2, 0.04]} />
          <meshStandardMaterial color="#0D0F12" metalness={0.8} roughness={0.3} />
        </mesh>

        {/* Front LED Headlights (Warm Gold-White) */}
        <mesh position={[0.68, 0.52, 2.23]}>
          <boxGeometry args={[0.38, 0.075, 0.05]} />
          <meshStandardMaterial
            color="#FFF7D6"
            emissive="#FFD95A"
            emissiveIntensity={2.8}
          />
        </mesh>
        <mesh position={[-0.68, 0.52, 2.23]}>
          <boxGeometry args={[0.38, 0.075, 0.05]} />
          <meshStandardMaterial
            color="#FFF7D6"
            emissive="#FFD95A"
            emissiveIntensity={2.8}
          />
        </mesh>

        {/* Rear LED Light Bar */}
        <mesh position={[0, 0.58, -2.23]}>
          <boxGeometry args={[1.76, 0.06, 0.04]} />
          <meshStandardMaterial
            color="#FF3B30"
            emissive="#FF2A1F"
            emissiveIntensity={2.2}
          />
        </mesh>

        {/* Rear Spoiler Lip */}
        <mesh position={[0, 0.7, -2.14]}>
          <boxGeometry args={[1.72, 0.05, 0.22]} />
          <meshStandardMaterial color="#14181A" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* 4 Alloy Wheels */}
        <AlloyWheel position={[0.96, 0.34, 1.38]} />
        <AlloyWheel position={[-0.96, 0.34, 1.38]} />
        <AlloyWheel position={[0.96, 0.34, -1.38]} />
        <AlloyWheel position={[-0.96, 0.34, -1.38]} />
      </group>
    </Float>
  );
}

function ShowroomFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
      <planeGeometry args={[28, 28]} />
      <MeshReflectorMaterial
        blur={[260, 80]}
        resolution={512}
        mixBlur={0.85}
        mixStrength={32}
        roughness={0.45}
        depthScale={1.1}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#111517"
        metalness={0.75}
      />
    </mesh>
  );
}

export default function HeroCar3D({ isMobile = false }) {
  const mouseRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className="relative h-full w-full select-none"
    >
      <Canvas
        shadows={!isMobile}
        dpr={isMobile ? [1, 1.25] : [1, 2]}
        camera={{ position: [4.2, 1.55, 4.6], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#14181A"]} />
        <fog attach="fog" args={["#14181A", 7, 18]} />

        {/* Golden Studio Rim Lighting */}
        <ambientLight intensity={0.45} />
        <spotLight
          position={[4, 6, 4]}
          angle={0.45}
          penumbra={0.8}
          intensity={95}
          color="#FFD95A"
          castShadow={!isMobile}
        />
        <spotLight
          position={[-5, 4, -4]}
          angle={0.5}
          penumbra={0.9}
          intensity={65}
          color="#FFC629"
        />
        <pointLight position={[0, 2.5, -3.5]} intensity={14} color="#FFC629" />
        <pointLight position={[0, 1.5, 3.8]} intensity={10} color="#E2E8F0" />

        <Suspense fallback={null}>
          <LuxuryCarModel mouseRef={mouseRef} />
          {!isMobile && <ShowroomFloor />}
          <ContactShadows
            position={[0, -0.49, 0]}
            opacity={0.75}
            scale={10}
            blur={2.2}
            far={4}
            color="#000000"
          />
          <Sparkles
            count={isMobile ? 20 : 48}
            scale={[9, 3.5, 9]}
            size={2.2}
            speed={0.35}
            color="#FFC629"
          />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
