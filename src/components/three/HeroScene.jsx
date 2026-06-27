import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import HeroCore from './HeroCore';
import ParticleField from './ParticleField';
import FloatingShapes from './FloatingShapes';
import CameraRig from './CameraRig';
import SceneLights from './SceneLights';

/**
 * HeroScene
 * The full 3D canvas rendered behind the hero section: the signature
 * shader core, ambient particles, floating geometric primitives,
 * animated lights, and a bloom post-processing pass for that
 * premium cinematic glow.
 */
export default function HeroScene({ mouse }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Suspense fallback={null}>
        <SceneLights />
        <HeroCore mouse={mouse} />
        <FloatingShapes />
        <ParticleField count={1500} radius={8} color="#6E5AFF" />
        <CameraRig mouse={mouse} />
        <EffectComposer>
          <Bloom
            intensity={0.65}
            luminanceThreshold={0.15}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.15} darkness={0.7} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
