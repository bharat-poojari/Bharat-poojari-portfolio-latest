"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Sparkles } from "@react-three/drei";
import type { Group, Mesh } from "three";

const points: [number, number, number][] = [[-3.4, -1.1, 0.4], [0, 0, -0.4], [3.4, 1.2, 0.2]];

function Milestone({ i, active, still, onSelect }: { i: number; active: boolean; still: boolean; onSelect: (i: number) => void }) {
  const mesh = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (!mesh.current || still) return;
    mesh.current.rotation.y += dt * (active ? 0.9 : 0.25);
    const target = active ? 1.35 : 1;
    mesh.current.scale.setScalar(mesh.current.scale.x + (target - mesh.current.scale.x) * Math.min(dt * 6, 1));
  });
  const size = 0.5 + i * 0.12;
  return (
    <group position={points[i]}>
      <mesh ref={mesh} scale={still && active ? 1.35 : 1} onClick={() => onSelect(i)}
        onPointerOver={() => (document.body.style.cursor = "pointer")} onPointerOut={() => (document.body.style.cursor = "")}>
        {i === 0 ? <boxGeometry args={[size, size, size]} /> : i === 1 ? <octahedronGeometry args={[size]} /> : <icosahedronGeometry args={[size]} />}
        <meshStandardMaterial color={active ? "#6ea8ff" : "#6d5fa8"} emissive={active ? "#2a5db0" : "#17122b"} flatShading roughness={0.35} metalness={0.4} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -size - 0.25, 0]}>
        <torusGeometry args={[size + 0.15, 0.015, 8, 48]} />
        <meshBasicMaterial color={active ? "#b49bff" : "#4a4f66"} />
      </mesh>
    </group>
  );
}

function World({ active, still, onSelect }: { active: number; still: boolean; onSelect: (i: number) => void }) {
  const group = useRef<Group>(null);
  useFrame((state, dt) => {
    if (!group.current || still) return;
    const k = Math.min(dt * 3, 1);
    group.current.rotation.y += (state.pointer.x * 0.18 - group.current.rotation.y) * k;
    group.current.position.x += (-points[active][0] * 0.12 - group.current.position.x) * k;
  });
  return (
    <group ref={group}>
      <Line points={points} color="#6ea8ff" lineWidth={1.5} dashed dashSize={0.18} gapSize={0.12} />
      {points.map((_, i) => <Milestone key={i} i={i} active={active === i} still={still} onSelect={onSelect} />)}
      {!still && <Sparkles count={60} scale={[10, 5, 3]} size={2} speed={0.25} color="#b49bff" />}
    </group>
  );
}

export default function EducationScene({ active, still, onSelect }: { active: number; still: boolean; onSelect: (i: number) => void }) {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.75]} frameloop={still ? "demand" : "always"}
      onCreated={({ camera, size }) => { if (size.width < 600) { camera.position.z = 11; } }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={2} />
      <pointLight position={[-4, -2, 3]} intensity={20} color="#b49bff" />
      <World active={active} still={still} onSelect={onSelect} />
    </Canvas>
  );
}
