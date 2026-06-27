import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import vertexShader from './shaders/core.vertex.glsl';
import fragmentShader from './shaders/core.fragment.glsl';

/**
 * HeroCore
 * The signature visual element of the portfolio: a shader-distorted
 * icosahedron that breathes and ripples, wrapped in a thin wireframe shell.
 * It reacts subtly to mouse position to feel alive and responsive.
 */
export default function HeroCore({ mouse }) {
  const meshRef = useRef();
  const wireRef = useRef();
  const groupRef = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 0.22 },
      uColorA: { value: new THREE.Color('#6E5AFF') },
      uColorB: { value: new THREE.Color('#3DD2FF') },
    }),
    []
  );

  useFrame((state, delta) => {
    uniforms.uTime.value += delta;

    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.08;
      meshRef.current.rotation.x += delta * 0.03;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.05;
      wireRef.current.rotation.z += delta * 0.02;
    }
    if (groupRef.current && mouse) {
      // Subtle parallax tilt toward the mouse position
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.x * 0.25,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouse.y * 0.2,
        0.04
      );
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.4, 64]} />
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh ref={wireRef} scale={1.65}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshBasicMaterial
          color="#A78BFA"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>
    </group>
  );
}
