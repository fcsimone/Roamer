import { describe, expect, it } from 'vitest';
import { isPositionFree, resolveMovement, type Collider } from './collision';

const room = { halfWidth: 5, halfDepth: 4 };
const colliders: readonly Collider[] = [
  { id: 'sofa', minX: 1, maxX: 3, minZ: -1, maxZ: 1 },
];

describe('isPositionFree', () => {
  it('mantém todo o volume do jogador dentro da sala', () => {
    expect(isPositionFree({ x: 4.7, z: 0 }, 0.3, room, colliders)).toBe(true);
    expect(isPositionFree({ x: 4.71, z: 0 }, 0.3, room, colliders)).toBe(false);
  });

  it('bloqueia o volume expandido de um móvel', () => {
    expect(isPositionFree({ x: 0.69, z: 0 }, 0.3, room, colliders)).toBe(true);
    expect(isPositionFree({ x: 0.71, z: 0 }, 0.3, room, colliders)).toBe(false);
  });
});

describe('resolveMovement', () => {
  it('aplica o movimento quando o caminho está livre', () => {
    expect(
      resolveMovement({
        position: { x: -2, z: 2 },
        movement: { x: 0.5, z: -0.25 },
        radius: 0.3,
        room,
        colliders,
      }),
    ).toEqual({ x: -1.5, z: 1.75 });
  });

  it('desliza no eixo livre quando uma diagonal encontra um móvel', () => {
    expect(
      resolveMovement({
        position: { x: 0.6, z: 1.2 },
        movement: { x: 0.2, z: 0.2 },
        radius: 0.3,
        room,
        colliders,
      }),
    ).toEqual({ x: 0.6, z: 1.4 });
  });
});
