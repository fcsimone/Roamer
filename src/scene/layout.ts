import type { Collider } from '../controls/collision';

export const ROOM = {
  halfWidth: 6.5,
  halfDepth: 5,
  height: 3.4,
} as const;

export const PLAYER = {
  height: 1.65,
  radius: 0.28,
  speed: 3.2,
  start: { x: 0.4, z: 3.3 },
} as const;

export const COLLIDERS: readonly Collider[] = [
  { id: 'desk', minX: 0.5, maxX: 4.7, minZ: -4.55, maxZ: -3.35 },
  { id: 'chair', minX: 1.4, maxX: 2.6, minZ: -3.35, maxZ: -2.2 },
  { id: 'sofa', minX: -5.6, maxX: -2.1, minZ: 0.35, maxZ: 2.15 },
  { id: 'rack', minX: -5.45, maxX: -2.25, minZ: -3.95, maxZ: -3.15 },
  { id: 'bookcase', minX: 4.85, maxX: 5.85, minZ: -1.8, maxZ: 2.25 },
] as const;
