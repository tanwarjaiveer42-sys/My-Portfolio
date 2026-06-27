import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * CameraRig
 * Moves the camera subtly based on mouse position to create a
 * parallax depth effect, giving the impression of a real 3D space
 * rather than a static render.
 */
export default function CameraRig({ mouse }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, 5));

  useFrame(() => {
    if (!mouse) return;

    targetPos.current.x = mouse.x * 0.6;
    targetPos.current.y = mouse.y * 0.4;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetPos.current.x, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetPos.current.y, 0.04);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
