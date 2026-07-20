import { Canvas } from '@react-three/fiber';
import { useCallback } from 'react';
import { PlayerControls } from '../controls/usePlayerControls';
import { Environment } from './Environment';
import { PLAYER } from './layout';

interface ExperienceProps {
  active: boolean;
  resetSignal: number;
  onLockChange: (locked: boolean) => void;
}

export function Experience({ active, resetSignal, onLockChange }: ExperienceProps) {
  const handleCreated = useCallback(({ gl }: { gl: { domElement: HTMLCanvasElement } }) => {
    gl.domElement.setAttribute('aria-label', 'Escritório virtual 3D do Roamer');
  }, []);

  return (
    <Canvas
      camera={{ position: [PLAYER.start.x, PLAYER.height, PLAYER.start.z], fov: 58, near: 0.1, far: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={handleCreated}
      role="img"
    >
      <Environment />
      <PlayerControls active={active} resetSignal={resetSignal} onLockChange={onLockChange} />
    </Canvas>
  );
}
