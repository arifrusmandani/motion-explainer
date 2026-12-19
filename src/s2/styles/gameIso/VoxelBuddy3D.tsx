import React from 'react';
import type { VoxelAction, VoxelRole } from './gameIso.types';

const PALETTES: Record<
  VoxelRole,
  { skin: string; shirt: string; pants: string; accent: string; headExtra: 'hijab' | 'peci' | 'hair' | 'antenna' }
> = {
  ibu: { skin: '#F4C29F', shirt: '#7C3AED', pants: '#3B1D6E', accent: '#F5EFE0', headExtra: 'hijab' },
  bapak: { skin: '#E9B18A', shirt: '#F59E0B', pants: '#1F2937', accent: '#18181B', headExtra: 'peci' },
  anak: { skin: '#F4C29F', shirt: '#14B8A6', pants: '#1E3A5F', accent: '#1F2937', headExtra: 'hair' },
  bot: { skin: '#22D3EE', shirt: '#0EA5E9', pants: '#0369A1', accent: '#FFE066', headExtra: 'antenna' },
};

/**
 * Karakter Voxel Buddy khusus Season 2 Gaya B ("Rumah Sim"):
 * Flat-shaded kotak-kotak TANPA outline tinta hitam — kontras total dengan stickman Season 1.
 */
export const VoxelBuddy3D: React.FC<{
  role: VoxelRole;
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  action?: VoxelAction;
  frame: number;
}> = ({ role, position, rotationY = 0, scale = 1, action = 'idle', frame }) => {
  const pal = PALETTES[role];
  const isBot = role === 'bot';

  // Gerak patah-patah ringan (15fps stepped feel) khas game simulasi retro!
  const stepF = Math.floor(frame / 2) * 2;
  const bobY =
    action === 'celebrate'
      ? Math.abs(Math.sin(stepF * 0.22)) * 0.18
      : action === 'shock'
        ? Math.sin(stepF * 0.6) * 0.04
        : isBot
          ? 0.14 + Math.sin(stepF * 0.12) * 0.08
          : Math.sin(stepF * 0.12) * 0.025;

  const sneakTilt = action === 'sneak' ? 0.24 : 0;
  const leftArmX =
    action === 'celebrate'
      ? -2.5
      : action === 'shock'
        ? -2.2
        : action === 'sneak'
          ? -0.7 + Math.sin(stepF * 0.2) * 0.25
          : Math.sin(stepF * 0.12) * 0.12;
  const rightArmX =
    action === 'point'
      ? -1.45
      : action === 'celebrate'
        ? -2.5
        : action === 'shock'
          ? -2.2
          : action === 'think'
            ? -1.8
            : -Math.sin(stepF * 0.12) * 0.12;

  const legSwing = action === 'sneak' ? Math.sin(stepF * 0.25) * 0.35 : 0;

  return (
    <group position={[position[0], position[1] + bobY, position[2]]} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Legs (atau jet hover untuk SIM-BOT) */}
      {isBot ? (
        <mesh position={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[0.26, 0.14, 0.26]} />
          <meshStandardMaterial color="#FFE066" emissive="#FF922B" emissiveIntensity={0.45} roughness={0.4} />
        </mesh>
      ) : (
        <>
          <group position={[-0.13, 0.42, 0]} rotation={[legSwing, 0, 0]}>
            <mesh position={[0, -0.2, 0]} castShadow>
              <boxGeometry args={[0.16, 0.4, 0.18]} />
              <meshStandardMaterial color={pal.pants} roughness={0.85} flatShading />
            </mesh>
            <mesh position={[0, -0.39, 0.04]} castShadow>
              <boxGeometry args={[0.17, 0.08, 0.24]} />
              <meshStandardMaterial color="#5C3A21" roughness={0.9} flatShading />
            </mesh>
          </group>
          <group position={[0.13, 0.42, 0]} rotation={[-legSwing, 0, 0]}>
            <mesh position={[0, -0.2, 0]} castShadow>
              <boxGeometry args={[0.16, 0.4, 0.18]} />
              <meshStandardMaterial color={pal.pants} roughness={0.85} flatShading />
            </mesh>
            <mesh position={[0, -0.39, 0.04]} castShadow>
              <boxGeometry args={[0.17, 0.08, 0.24]} />
              <meshStandardMaterial color="#5C3A21" roughness={0.9} flatShading />
            </mesh>
          </group>
        </>
      )}

      {/* Upper Body Group (tilts forward when sneaking) */}
      <group position={[0, 0.44, 0]} rotation={[sneakTilt, 0, 0]}>
        {/* Torso Block */}
        <mesh position={[0, 0.3, 0]} castShadow>
          <boxGeometry args={[0.48, 0.54, 0.3]} />
          <meshStandardMaterial color={pal.shirt} roughness={0.78} flatShading />
        </mesh>
        {/* Chest Pixel Emblem */}
        <mesh position={[0, 0.34, 0.16]}>
          <boxGeometry args={[0.18, 0.14, 0.02]} />
          <meshStandardMaterial color={pal.accent} roughness={0.6} />
        </mesh>

        {/* Left Arm */}
        <group position={[-0.31, 0.5, 0]} rotation={[leftArmX, 0, 0.1]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <boxGeometry args={[0.14, 0.4, 0.14]} />
            <meshStandardMaterial color={pal.shirt} roughness={0.8} flatShading />
          </mesh>
          <mesh position={[0, -0.39, 0]} castShadow>
            <boxGeometry args={[0.13, 0.12, 0.13]} />
            <meshStandardMaterial color={pal.skin} roughness={0.75} flatShading />
          </mesh>
        </group>

        {/* Right Arm */}
        <group position={[0.31, 0.5, 0]} rotation={[rightArmX, 0, -0.1]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <boxGeometry args={[0.14, 0.4, 0.14]} />
            <meshStandardMaterial color={pal.shirt} roughness={0.8} flatShading />
          </mesh>
          <mesh position={[0, -0.39, 0]} castShadow>
            <boxGeometry args={[0.13, 0.12, 0.13]} />
            <meshStandardMaterial color={pal.skin} roughness={0.75} flatShading />
          </mesh>
        </group>

        {/* Voxel Head Block */}
        <group position={[0, 0.84, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.56, 0.52, 0.52]} />
            <meshStandardMaterial color={isBot ? '#0F172A' : pal.skin} roughness={0.72} flatShading />
          </mesh>

          {/* SIM-BOT glowing screen face */}
          {isBot ? (
            <>
              <mesh position={[0, 0, 0.265]}>
                <boxGeometry args={[0.46, 0.38, 0.02]} />
                <meshBasicMaterial color="#022C3A" />
              </mesh>
              <mesh position={[-0.1, 0.04, 0.28]}>
                <boxGeometry args={[0.09, 0.09, 0.02]} />
                <meshBasicMaterial color="#45E0A8" />
              </mesh>
              <mesh position={[0.1, 0.04, 0.28]}>
                <boxGeometry args={[0.09, 0.09, 0.02]} />
                <meshBasicMaterial color="#45E0A8" />
              </mesh>
              <mesh position={[0, -0.09, 0.28]}>
                <boxGeometry args={[0.18, 0.05, 0.02]} />
                <meshBasicMaterial color="#FFE066" />
              </mesh>
            </>
          ) : (
            <>
              {/* Pixel Eyes */}
              <mesh position={[-0.12, 0.04, 0.268]}>
                <boxGeometry args={[0.075, action === 'shock' ? 0.11 : 0.075, 0.02]} />
                <meshBasicMaterial color="#18181B" />
              </mesh>
              <mesh position={[0.12, 0.04, 0.268]}>
                <boxGeometry args={[0.075, action === 'shock' ? 0.11 : 0.075, 0.02]} />
                <meshBasicMaterial color="#18181B" />
              </mesh>
              {/* Rosy Pixel Cheeks */}
              <mesh position={[-0.19, -0.04, 0.266]}>
                <boxGeometry args={[0.07, 0.045, 0.015]} />
                <meshBasicMaterial color="#FDA4AF" />
              </mesh>
              <mesh position={[0.19, -0.04, 0.266]}>
                <boxGeometry args={[0.07, 0.045, 0.015]} />
                <meshBasicMaterial color="#FDA4AF" />
              </mesh>
              {/* Pixel Mouth */}
              <mesh position={[0, -0.1, 0.268]}>
                <boxGeometry args={[action === 'shock' ? 0.1 : 0.14, action === 'shock' ? 0.1 : 0.045, 0.02]} />
                <meshBasicMaterial color={action === 'shock' ? '#B91C1C' : '#522A1B'} />
              </mesh>
            </>
          )}

          {/* Role Headgear (Hijab / Peci / Hair / Antenna) */}
          {pal.headExtra === 'hijab' && (
            <group>
              <mesh position={[0, 0.06, -0.05]} castShadow>
                <boxGeometry args={[0.64, 0.6, 0.56]} />
                <meshStandardMaterial color={pal.accent} roughness={0.85} flatShading />
              </mesh>
              <mesh position={[0, -0.25, 0.06]} castShadow>
                <boxGeometry args={[0.56, 0.16, 0.42]} />
                <meshStandardMaterial color={pal.accent} roughness={0.85} flatShading />
              </mesh>
            </group>
          )}
          {pal.headExtra === 'peci' && (
            <mesh position={[0, 0.34, 0]} castShadow>
              <boxGeometry args={[0.58, 0.22, 0.54]} />
              <meshStandardMaterial color="#18181B" roughness={0.9} flatShading />
            </mesh>
          )}
          {pal.headExtra === 'hair' && (
            <mesh position={[0, 0.24, -0.04]} castShadow>
              <boxGeometry args={[0.6, 0.2, 0.56]} />
              <meshStandardMaterial color="#1E293B" roughness={0.88} flatShading />
            </mesh>
          )}
          {pal.headExtra === 'antenna' && (
            <group position={[0, 0.36, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.06, 0.22, 0.06]} />
                <meshStandardMaterial color="#94A3B8" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.15, 0]}>
                <boxGeometry args={[0.13, 0.13, 0.13]} />
                <meshBasicMaterial color={Math.floor(frame / 8) % 2 === 0 ? '#FFE066' : '#38BDF8'} />
              </mesh>
            </group>
          )}
        </group>
      </group>
    </group>
  );
};
