import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SHAPE_CONFIGS = [
  { geometry: 'octahedron', position: [-3.2, 1.4, -2], scale: 0.4, color: '#3DD2FF', speed: 0.6 },
  { geometry: 'torus', position: [3.4, -0.8, -1.5], scale: 0.35, color: '#A78BFA', speed: 0.4 },
  { geometry: 'tetrahedron', position: [-2.6, -1.6, -1], scale: 0.32, color: '#6E5AFF', speed: 0.8 },
  { geometry: 'box', position: [2.8, 1.8, -2.5], scale: 0.28, color: '#3DD2FF', speed: 0.5 },
  { geometry: 'octahedron', position: [0, -2.4, -3], scale: 0.3, color: '#A78BFA', speed: 0.7 },
  { geometry: 'torus', position: [-3.8, -0.4, -3], scale: 0.22, color: '#6E5AFF', speed: 0.55 },
];

function FloatingShape({ geometry, position, scale, color, speed }) {
  const ref = useRef();
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t * speed + offset) * 0.35;
      ref.current.rotation.x = t * speed * 0.3;
      ref.current.rotation.y = t * speed * 0.4;
    }
  });

  const geo = useMemo(() => {
    switch (geometry) {
      case 'octahedron':
        return <octahedronGeometry args={[1, 0]} />;
      case 'torus':
        return <torusGeometry args={[1, 0.35, 16, 32]} />;
      case 'tetrahedron':
        return <tetrahedronGeometry args={[1, 0]} />;
      case 'box':
        return <boxGeometry args={[1, 1, 1]} />;
      default:
        return <icosahedronGeometry args={[1, 0]} />;
    }
  }, [geometry]);

  return (
    <mesh ref={ref} position={position} scale={scale}>
      {geo}
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        roughness={0.3}
        metalness={0.6}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

/**
 * FloatingShapes
 * A scattered constellation of low-poly geometric primitives that
 * float and rotate gently, adding depth and a "physics-inspired"
 * sense of motion to the hero scene.
 */
export default function FloatingShapes() {
  return (
    <group>
      {SHAPE_CONFIGS.map((config, i) => (
        <FloatingShape key={i} {...config} />
      ))}
    </group>
  );
}
