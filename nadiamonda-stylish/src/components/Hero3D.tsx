"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, ContactShadows, RoundedBox } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group, Mesh } from "three";

function Handbag(props: any) {
  const ref = useRef<Group>(null);
  useFrame((s) => { if (ref.current) { ref.current.rotation.y = s.clock.elapsedTime * 0.35; ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.4) * 0.08; } });
  return (
    <group ref={ref} {...props}>
      <RoundedBox args={[1.5, 1.0, 0.7]} radius={0.08} smoothness={4} castShadow>
        <meshStandardMaterial color="#D4AF37" metalness={0.75} roughness={0.22} />
      </RoundedBox>
      <mesh position={[0, 0.58, 0]} castShadow>
        <boxGeometry args={[1.55, 0.14, 0.75]} />
        <meshStandardMaterial color="#B88A1E" metalness={0.85} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.95, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <torusGeometry args={[0.3, 0.055, 16, 48, Math.PI]} />
        <meshStandardMaterial color="#F3D97A" metalness={0.9} roughness={0.12} />
      </mesh>
    </group>
  );
}

function Shoe(props: any) {
  const ref = useRef<Group>(null);
  useFrame((s) => { if (ref.current) { ref.current.rotation.y = -s.clock.elapsedTime * 0.3; ref.current.position.y = props.position[1] + Math.sin(s.clock.elapsedTime * 0.9) * 0.1; } });
  return (
    <group ref={ref} {...props} rotation={[0.1, 0.4, 0.15]}>
      <RoundedBox args={[1.3, 0.35, 0.6]} radius={0.1} smoothness={4} castShadow>
        <meshStandardMaterial color="#10243F" metalness={0.4} roughness={0.35} />
      </RoundedBox>
      <mesh position={[-0.25, 0.35, 0]} castShadow>
        <boxGeometry args={[0.75, 0.45, 0.58]} />
        <meshStandardMaterial color="#122a4a" metalness={0.3} roughness={0.4} />
      </mesh>
      <mesh position={[0.15, -0.2, 0]} castShadow>
        <boxGeometry args={[1.35, 0.1, 0.65]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.7} roughness={0.25} />
      </mesh>
    </group>
  );
}

function Perfume(props: any) {
  const ref = useRef<Group>(null);
  useFrame((s) => { if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.45; });
  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.8}>
      <group ref={ref} {...props}>
        <mesh castShadow>
          <cylinderGeometry args={[0.42, 0.5, 1.1, 32]} />
          <meshPhysicalMaterial color="#0F8F8F" metalness={0.2} roughness={0.05} transparent opacity={0.85} transmission={0.15} />
        </mesh>
        <mesh position={[0, 0.72, 0]} castShadow>
          <boxGeometry args={[0.32, 0.28, 0.32]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>
    </Float>
  );
}

function Ring(props: any) {
  const ref = useRef<Mesh>(null);
  useFrame((s) => { if (ref.current) { ref.current.rotation.x = s.clock.elapsedTime * 0.6; ref.current.rotation.y = s.clock.elapsedTime * 0.3; } });
  return (
    <Float speed={2} rotationIntensity={0.7} floatIntensity={1}>
      <mesh ref={ref} {...props} castShadow>
        <torusGeometry args={[0.7, 0.16, 24, 80]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.12} />
      </mesh>
    </Float>
  );
}

function TechCube(props: any) {
  const ref = useRef<Mesh>(null);
  useFrame((s) => { if (ref.current) { ref.current.rotation.y = s.clock.elapsedTime * 0.5; ref.current.rotation.x = 0.3 + Math.sin(s.clock.elapsedTime * 0.4) * 0.15; } });
  return (
    <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.7}>
      <mesh ref={ref} {...props} castShadow>
        <boxGeometry args={[0.8, 0.5, 0.08]} />
        <meshStandardMaterial color="#1a2f4c" metalness={0.7} roughness={0.2} />
      </mesh>
    </Float>
  );
}

function Scene() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.pointer.x * 0.5;
    group.current.rotation.x = -state.pointer.y * 0.25;
  });
  return (
    <group ref={group}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 6, 5]} intensity={1.7} color="#fff6d6" />
      <pointLight position={[-4, 2, 3]} intensity={12} color="#D4AF37" />
      <pointLight position={[4, -2, 2]} intensity={8} color="#00a3a3" />
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}><Handbag position={[-2.1, 0.2, 0]} /></Float>
      <Shoe position={[2.1, -0.3, 0.3]} />
      <Perfume position={[0.1, 1.2, -0.6]} />
      <Ring position={[0.2, -1.4, 0.5]} />
      <TechCube position={[2.7, 1.3, -0.4]} />
      <ContactShadows position={[0, -2.2, 0]} opacity={0.35} scale={12} blur={2.2} far={4} />
      <Environment preset="city" />
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-[360px] sm:h-[440px] lg:h-[520px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#0B192C] to-[#12243D] border border-[#1A2F4C] shadow-luxe">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
