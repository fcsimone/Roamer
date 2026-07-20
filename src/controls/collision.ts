export interface Position2D {
  x: number;
  z: number;
}
export interface Collider {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface RoomBounds {
  halfWidth: number;
  halfDepth: number;
}

interface MovementOptions {
  position: Position2D;
  movement: Position2D;
  radius: number;
  room: RoomBounds;
  colliders: readonly Collider[];
}

export function isPositionFree(
  position: Position2D,
  radius: number,
  room: RoomBounds,
  colliders: readonly Collider[],
): boolean {
  if (
    position.x - radius < -room.halfWidth ||
    position.x + radius > room.halfWidth ||
    position.z - radius < -room.halfDepth ||
    position.z + radius > room.halfDepth
  ) {
    return false;
  }

  return !colliders.some(
    (collider) =>
      position.x + radius > collider.minX &&
      position.x - radius < collider.maxX &&
      position.z + radius > collider.minZ &&
      position.z - radius < collider.maxZ,
  );
}

export function resolveMovement({
  position,
  movement,
  radius,
  room,
  colliders,
}: MovementOptions): Position2D {
  const next = { ...position };
  const nextX = { x: position.x + movement.x, z: position.z };

  if (isPositionFree(nextX, radius, room, colliders)) {
    next.x = nextX.x;
  }

  const nextZ = { x: next.x, z: position.z + movement.z };
  if (isPositionFree(nextZ, radius, room, colliders)) {
    next.z = nextZ.z;
  }

  return next;
}
