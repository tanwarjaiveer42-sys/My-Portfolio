import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import ParticleField from './ParticleField';

/**
 * AmbientBackground
 * A lightweight, low-cost 3D canvas used as ambient texture in
 * sections other than the hero — keeps the "everything feels alive"
 * sensation going without the GPU cost of the full hero scene.
 */
export default function AmbientBackground({ color = '#6E5AFF', count = 600 }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <Suspense fallback={null}>
        <ParticleField count={count} radius={7} color={color} />
      </Suspense>
    </Canvas>
  );
}
