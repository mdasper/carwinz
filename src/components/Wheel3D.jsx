import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Sparkles } from "@react-three/drei";

function PrecisionWheelMesh({ scrollProgress = 0 }) {
  const wheelGroupRef = useRef();
  const spokes = useMemo(() => Array.from({ length: 10 }, (_, i) => i), []);

  useFrame((_, delta) => {
    if (!wheelGroupRef.current) return;
    // Combine subtle idle spin with scroll-driven rotation
    const targetRotZ = -scrollProgress * Math.PI * 3;
    wheelGroupRef.current.rotation.z +=
      (targetRotZ - wheelGroupRef.current.rotation.z) * 0.08 + delta * 0.25;
  });

  return (
    <group rotation={[0.18, -0.42, 0]}>
      <group ref={wheelGroupRef}>
        {/* Outer Tire */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.38, 0.36, 28, 64]} />
          <meshStandardMaterial color="#16191D" roughness={0.85} metalness={0.12} />
        </mesh>

        {/* Alloy Outer Lip */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.15, 1.15, 0.72, 48, 1, true]} />
          <meshStandardMaterial
            color="#94A3B8"
            metalness={0.95}
            roughness={0.15}
            side={2}
          />
        </mesh>

        {/* Gold Pin-Stripe Ring */}
        <mesh position={[0, 0, 0.34]}>
          <torusGeometry args={[1.12, 0.025, 16, 64]} />
          <meshStandardMaterial
            color="#FFC629"
            emissive="#FFC629"
            emissiveIntensity={0.4}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* 10 Machined Alloy Spokes */}
        {spokes.map((idx) => (
          <mesh
            key={idx}
            rotation={[0, 0, (idx * Math.PI * 2) / 10]}
            position={[0, 0, 0.22]}
          >
            <boxGeometry args={[0.11, 2.05, 0.14]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.95} roughness={0.18} />
          </mesh>
        ))}

        {/* Vented Brake Rotor */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.05]}>
          <cylinderGeometry args={[0.85, 0.85, 0.08, 36]} />
          <meshStandardMaterial color="#475569" metalness={0.88} roughness={0.35} />
        </mesh>

        {/* Gold Center Hub */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.28]}>
          <cylinderGeometry args={[0.28, 0.28, 0.12, 24]} />
          <meshStandardMaterial
            color="#FFC629"
            emissive="#FFC629"
            emissiveIntensity={0.3}
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>
      </group>

      {/* Fixed Gold Performance Brake Caliper */}
      <mesh position={[0.72, 0.42, 0.04]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.32, 0.62, 0.28]} />
        <meshStandardMaterial
          color="#FFC629"
          metalness={0.75}
          roughness={0.22}
        />
      </mesh>

      {/* Laser Alignment Calibration Ring */}
      <mesh position={[0, 0, 0.48]}>
        <ringGeometry args={[1.55, 1.58, 64]} />
        <meshBasicMaterial color="#FFC629" transparent opacity={0.45} side={2} />
      </mesh>
    </group>
  );
}

export default function Wheel3D({ scrollProgress = 0 }) {
  return (
    <div className="h-[340px] w-full sm:h-[420px]">
      <Canvas camera={{ position: [0, 0, 4.7], fov: 40 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[4, 5, 5]} intensity={80} color="#FFD95A" angle={0.45} penumbra={0.8} />
        <spotLight position={[-4, -3, 3]} intensity={35} color="#38BDF8" />
        <Suspense fallback={null}>
          <PrecisionWheelMesh scrollProgress={scrollProgress} />
          <Sparkles count={24} scale={4.2} size={1.8} color="#FFC629" />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
