import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

/**
 * SceneLights
 * A set of colored point lights that drift slowly, casting moving
 * violet/cyan glow across the 3D scene to reinforce the brand palette.
 */
export default function SceneLights() {
  const light1 = useRef();
  const light2 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (light1.current) {
      light1.current.position.x = Math.sin(t * 0.3) * 4;
      light1.current.position.y = Math.cos(t * 0.2) * 2;
    }
    if (light2.current) {
      light2.current.position.x = Math.cos(t * 0.25) * -4;
      light2.current.position.y = Math.sin(t * 0.3) * -2;
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight ref={light1} position={[4, 2, 3]} intensity={12} color="#6E5AFF" distance={12} />
      <pointLight ref={light2} position={[-4, -2, 3]} intensity={10} color="#3DD2FF" distance={12} />
      <pointLight position={[0, 0, 5]} intensity={4} color="#A78BFA" distance={10} />
    </>
  );
}
