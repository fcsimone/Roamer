import type { ThreeElements } from '@react-three/fiber';
import { ROOM } from './layout';

type BoxProps = ThreeElements['mesh'] & {
  color: string;
  size: [number, number, number];
};

function Box({ color, size, ...props }: BoxProps) {
  return (
    <mesh {...props}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.82} />
    </mesh>
  );
}

function Room() {
  return (
    <group>
      <Box color="#222741" size={[13, 0.12, 10]} position={[0, -0.06, 0]} />
      <Box color="#151a31" size={[13, 0.12, 10]} position={[0, ROOM.height + 0.06, 0]} />
      <Box color="#313552" size={[0.12, ROOM.height, 10]} position={[-6.56, 1.7, 0]} />
      <Box color="#313552" size={[0.12, ROOM.height, 10]} position={[6.56, 1.7, 0]} />
      <Box color="#2a2e4b" size={[13, ROOM.height, 0.12]} position={[0, 1.7, -5.06]} />
      <Box color="#383b55" size={[13, ROOM.height, 0.12]} position={[0, 1.7, 5.06]} />

      <group position={[-2.7, 2, -4.98]}>
        <Box color="#11162f" size={[3.1, 1.85, 0.08]} />
        <Box color="#7184aa" size={[3.32, 0.1, 0.14]} position={[0, 0.98, 0.02]} />
        <Box color="#7184aa" size={[3.32, 0.1, 0.14]} position={[0, -0.98, 0.02]} />
        <Box color="#7184aa" size={[0.1, 1.85, 0.14]} position={[-1.61, 0, 0.02]} />
        <Box color="#7184aa" size={[0.1, 1.85, 0.14]} position={[1.61, 0, 0.02]} />
        {[-1.2, -0.5, 0.25, 1].map((x, index) => (
          <Box
            key={x}
            color={index % 2 === 0 ? '#151b3b' : '#24274d'}
            size={[0.52, 0.55 + index * 0.18, 0.12]}
            position={[x, -0.64 + index * 0.09, 0.08]}
          />
        ))}
        <group position={[0.74, 0.03, 0.08]}>
          <mesh>
            <boxGeometry args={[0.58, 1.26, 0.05]} />
            <meshStandardMaterial
              color="#ff6a2a"
              emissive="#ff2600"
              emissiveIntensity={3.3}
              roughness={0.5}
            />
          </mesh>
          <mesh position={[0, 0, 0.035]}>
            <boxGeometry args={[0.4, 0.98, 0.03]} />
            <meshStandardMaterial
              color="#ffd1a5"
              emissive="#ff5a1f"
              emissiveIntensity={5}
              roughness={0.35}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function DeskAndComputer() {
  return (
    <group>
      <Box color="#794c42" size={[4.2, 0.18, 1.2]} position={[2.6, 0.86, -3.95]} />
      {([[0.75, -4.3], [4.45, -4.3], [0.75, -3.6], [4.45, -3.6]] as const).map(([x, z]) => (
        <Box key={`${x}-${z}`} color="#493342" size={[0.18, 0.82, 0.18]} position={[x, 0.41, z]} />
      ))}
      <Box color="#34384a" size={[1.3, 0.95, 0.5]} position={[2.7, 1.55, -4.02]} />
      <Box color="#65a6ae" size={[1.05, 0.68, 0.04]} position={[2.7, 1.57, -3.75]} />
      <Box color="#303447" size={[0.18, 0.3, 0.18]} position={[2.7, 1.03, -4.02]} />
      <Box color="#25283a" size={[1.15, 0.09, 0.42]} position={[2.7, 0.99, -3.45]} />
      <Box color="#9b7764" size={[0.35, 0.08, 0.48]} position={[3.6, 0.99, -3.45]} />
    </group>
  );
}

function OfficeChair() {
  return (
    <group position={[2, 0, -2.75]}>
      <Box color="#31524e" size={[1, 0.18, 0.9]} position={[0, 0.65, 0]} />
      <Box color="#294642" size={[1, 1.15, 0.18]} position={[0, 1.25, 0.38]} rotation={[-0.12, 0, 0]} />
      <Box color="#1e2933" size={[0.12, 0.62, 0.12]} position={[0, 0.3, 0]} />
      <Box color="#1e2933" size={[1.1, 0.08, 0.12]} position={[0, 0.08, 0]} />
      <Box color="#1e2933" size={[0.12, 0.08, 1.05]} position={[0, 0.08, 0]} />
    </group>
  );
}

function Sofa() {
  return (
    <group position={[-3.85, 0, 1.25]} rotation={[0, 0.08, 0]}>
      <Box color="#a44e58" size={[3.5, 0.5, 1.75]} position={[0, 0.48, 0]} />
      <Box color="#873f50" size={[3.5, 1.05, 0.32]} position={[0, 1.13, 0.7]} rotation={[-0.12, 0, 0]} />
      <Box color="#733748" size={[0.35, 0.85, 1.72]} position={[-1.58, 0.72, 0]} />
      <Box color="#733748" size={[0.35, 0.85, 1.72]} position={[1.58, 0.72, 0]} />
      <Box color="#cc735d" size={[1.22, 0.2, 1.28]} position={[-0.7, 0.79, -0.08]} />
      <Box color="#bd675a" size={[1.22, 0.2, 1.28]} position={[0.7, 0.79, -0.08]} />
    </group>
  );
}

function TvAndRack() {
  return (
    <group>
      <Box color="#5b3f42" size={[3.2, 0.72, 0.8]} position={[-3.85, 0.36, -3.55]} />
      <Box color="#25283b" size={[2.1, 1.25, 0.5]} position={[-3.85, 1.32, -3.62]} />
      <Box color="#415d71" size={[1.75, 0.92, 0.04]} position={[-3.85, 1.33, -3.34]} />
      <Box color="#212434" size={[0.55, 0.16, 0.4]} position={[-3.85, 0.73, -3.58]} />
      <Box color="#bf7857" size={[0.42, 0.18, 0.55]} position={[-2.7, 0.82, -3.46]} />
    </group>
  );
}

function Bookcase() {
  const shelfHeights = [0.12, 0.72, 1.32, 1.92, 2.52];
  return (
    <group position={[5.35, 0, 0.2]}>
      <Box color="#57403f" size={[1, 2.8, 4.05]} position={[0, 1.4, 0]} />
      <Box color="#1d2434" size={[0.76, 2.5, 3.72]} position={[-0.14, 1.38, 0]} />
      {shelfHeights.map((height) => (
        <Box key={height} color="#745048" size={[0.84, 0.1, 3.78]} position={[-0.1, height, 0]} />
      ))}
      {[-1.45, -0.9, -0.25, 0.45, 1.1, 1.55].map((z, index) => (
        <Box
          key={z}
          color={index % 3 === 0 ? '#d07056' : index % 3 === 1 ? '#63877d' : '#b1935c'}
          size={[0.52, 0.38 + (index % 2) * 0.16, 0.18]}
          position={[-0.52, 1 + (index % 3) * 0.6, z]}
        />
      ))}
    </group>
  );
}

function Decor() {
  return (
    <group>
      <Box color="#d06b59" size={[1.2, 1.55, 0.08]} position={[5.98, 2.15, 3.35]} rotation={[0, -Math.PI / 2, 0]} />
      <Box color="#d0a55b" size={[1.35, 0.85, 0.08]} position={[0, 2.25, 4.98]} />
      <Box color="#4d7282" size={[1.05, 1.35, 0.08]} position={[1.8, 2.1, 4.98]} />
      <Box color="#d19560" size={[0.34, 0.75, 0.34]} position={[-0.9, 0.38, -4.45]} />
      <mesh position={[-0.9, 0.94, -4.45]}>
        <coneGeometry args={[0.58, 0.7, 12]} />
        <meshStandardMaterial color="#d98658" roughness={0.9} />
      </mesh>
    </group>
  );
}

export function Environment() {
  return (
    <>
      <color attach="background" args={['#090c1d']} />
      <fog attach="fog" args={['#090c1d', 13, 22]} />
      <ambientLight color="#7a83bc" intensity={1} />
      <directionalLight color="#90b8e2" intensity={1.5} position={[-4, 5, -3]} />
      <pointLight color="#ff4b1f" intensity={52} distance={11} position={[-2, 2.2, -4.65]} />
      <pointLight color="#5cced8" intensity={16} distance={8} position={[-3.8, 2.1, -4.7]} />
      <pointLight color="#ff9b61" intensity={18} distance={7} position={[-0.9, 1.45, -4.2]} />
      <pointLight color="#ff795d" intensity={10} distance={5} position={[-4.2, 1.8, 1]} />
      <Room />
      <DeskAndComputer />
      <OfficeChair />
      <Sofa />
      <TvAndRack />
      <Bookcase />
      <Decor />
    </>
  );
}
