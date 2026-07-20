/* eslint-disable react-hooks/immutability -- Three.js cameras and vectors use intentional mutation. */
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { Vector3 } from 'three';
import { resolveMovement } from './collision';
import { COLLIDERS, PLAYER, ROOM } from '../scene/layout';

interface PlayerControlsProps {
  active: boolean;
  resetSignal: number;
  onLockChange: (locked: boolean) => void;
}

const movementKeys = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD']);
const mouseSensitivity = 0.002;

export function PlayerControls({ active, resetSignal, onLockChange }: PlayerControlsProps) {
  const { camera, gl } = useThree();
  const pressed = useRef(new Set<string>());
  const yaw = useRef(0);
  const pitch = useRef(0);
  const reportedLock = useRef(false);
  const forward = useMemo(() => new Vector3(), []);
  const right = useMemo(() => new Vector3(), []);
  const movement = useMemo(() => new Vector3(), []);

  useEffect(() => {
    yaw.current = 0;
    pitch.current = 0;
    camera.position.set(PLAYER.start.x, PLAYER.height, PLAYER.start.z);
    camera.rotation.set(0, 0, 0, 'YXZ');
  }, [camera, resetSignal]);

  useEffect(() => {
    const reportLock = () => {
      const locked = document.pointerLockElement === gl.domElement;
      if (!locked) pressed.current.clear();
      reportedLock.current = locked;
      onLockChange(locked);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (movementKeys.has(event.code)) {
        event.preventDefault();
        pressed.current.add(event.code);
      }
    };
    const handleKeyUp = (event: KeyboardEvent) => pressed.current.delete(event.code);
    const handleBlur = () => pressed.current.clear();
    const handleMouseMove = (event: MouseEvent) => {
      if (document.pointerLockElement !== gl.domElement) return;
      yaw.current -= event.movementX * mouseSensitivity;
      pitch.current = Math.max(
        -Math.PI / 2,
        Math.min(Math.PI / 2, pitch.current - event.movementY * mouseSensitivity),
      );
    };
    const handleCanvasClick = () => {
      if (active && document.pointerLockElement !== gl.domElement) {
        reportedLock.current = true;
        onLockChange(true);
        void gl.domElement.requestPointerLock().catch(reportLock);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('pointerlockchange', reportLock);
    document.addEventListener('pointerlockerror', reportLock);
    gl.domElement.addEventListener('click', handleCanvasClick);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('pointerlockchange', reportLock);
      document.removeEventListener('pointerlockerror', reportLock);
      gl.domElement.removeEventListener('click', handleCanvasClick);
    };
  }, [active, gl.domElement, onLockChange]);

  useFrame((_, delta) => {
    const locked = document.pointerLockElement === gl.domElement;
    if (locked !== reportedLock.current) {
      reportedLock.current = locked;
      onLockChange(locked);
    }
    if (!active || !locked) return;

    camera.rotation.set(pitch.current, yaw.current, 0, 'YXZ');

    const horizontal = Number(pressed.current.has('KeyD')) - Number(pressed.current.has('KeyA'));
    const vertical = Number(pressed.current.has('KeyW')) - Number(pressed.current.has('KeyS'));
    if (horizontal === 0 && vertical === 0) return;

    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    right.crossVectors(forward, camera.up).normalize();
    movement
      .set(0, 0, 0)
      .addScaledVector(forward, vertical)
      .addScaledVector(right, horizontal)
      .normalize()
      .multiplyScalar(PLAYER.speed * Math.min(delta, 0.05));

    const next = resolveMovement({
      position: { x: camera.position.x, z: camera.position.z },
      movement: { x: movement.x, z: movement.z },
      radius: PLAYER.radius,
      room: ROOM,
      colliders: COLLIDERS,
    });

    camera.position.set(next.x, PLAYER.height, next.z);
  });

  return null;
}
