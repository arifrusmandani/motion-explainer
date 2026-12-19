import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { GameIsoShot } from './gameIso.types';

/** Procedural isometric checker floor tile texture (clean pastel cream/beige, zero outlines!). */
const createIsoTileTexture = (midnight: boolean): THREE.CanvasTexture => {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const step = 32;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const even = ((x / step) + (y / step)) % 2 === 0;
      ctx.fillStyle = midnight
        ? even
          ? '#24344D'
          : '#1D2B40'
        : even
          ? '#FFF6E5'
          : '#F2E5CC';
      ctx.fillRect(x, y, step, step);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.needsUpdate = true;
  return tex;
};

/** Voxel Magic Com (Hero Rice Cooker) with glowing Warm LED, power plug, optional open yellowed rice & steam! */
const VoxelMagicCom3D: React.FC<{
  position: [number, number, number];
  frame: number;
  plugged?: boolean;
  warmGlow?: boolean;
  spoiledOpen?: boolean;
  smallPortion?: boolean;
}> = ({
  position,
  frame,
  plugged = true,
  warmGlow = true,
  spoiledOpen = false,
  smallPortion = false,
}) => {
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.25);

  return (
    <group position={position}>
      {/* Main Cylindrical-Voxel Body (octagon prism = crisp low-poly game feel!) */}
      <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.4, 0.62, 8]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.55} flatShading />
      </mesh>
      {/* Mint Pastel Band */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[0.395, 0.405, 0.22, 8]} />
        <meshStandardMaterial color="#38BDF8" roughness={0.55} flatShading />
      </mesh>
      {/* Control Panel Face with Glowing WARM Orange LED vs OFF */}
      <mesh position={[0, 0.26, 0.37]} castShadow>
        <boxGeometry args={[0.3, 0.22, 0.08]} />
        <meshStandardMaterial color="#1E293B" roughness={0.6} flatShading />
      </mesh>
      {/* WARM LED Indicator */}
      <mesh position={[-0.06, 0.29, 0.42]}>
        <boxGeometry args={[0.08, 0.08, 0.04]} />
        <meshBasicMaterial color={warmGlow && plugged ? '#FF7B00' : '#475569'} />
      </mesh>
      {/* Switch Lever */}
      <mesh position={[0.07, 0.24, 0.42]}>
        <boxGeometry args={[0.07, 0.1, 0.05]} />
        <meshStandardMaterial color={warmGlow && plugged ? '#FFD43B' : '#94A3B8'} flatShading />
      </mesh>

      {/* Lid (Closed or Hinged Open showing dried yellow rice / fresh small rice!) */}
      <group
        position={[0, 0.65, -0.34]}
        rotation={[spoiledOpen || smallPortion ? -1.18 : 0, 0, 0]}
      >
        <mesh position={[0, 0.06, 0.34]} castShadow>
          <cylinderGeometry args={[0.36, 0.38, 0.12, 8]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.5} flatShading />
        </mesh>
        <mesh position={[0, 0.14, 0.34]} castShadow>
          <boxGeometry args={[0.26, 0.06, 0.1]} />
          <meshStandardMaterial color="#0EA5E9" roughness={0.5} flatShading />
        </mesh>
      </group>

      {/* Inside Rice Pot (visible when lid open!) */}
      {(spoiledOpen || smallPortion) && (
        <group position={[0, 0.62, 0]}>
          <mesh>
            <cylinderGeometry args={[0.31, 0.31, 0.08, 8]} />
            <meshStandardMaterial color="#334155" flatShading />
          </mesh>
          <mesh position={[0, 0.04, 0]} scale={smallPortion ? [0.68, 0.7, 0.68] : [0.95, 1, 0.95]}>
            <cylinderGeometry args={[0.27, 0.27, 0.09, 8]} />
            <meshStandardMaterial color={spoiledOpen ? '#D4A72C' : '#FFFFFF'} roughness={0.9} flatShading />
          </mesh>
        </group>
      )}

      {/* Glowing Warm Heat Aura Ring when plugged & warm */}
      {warmGlow && plugged && (
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={0.95 + pulse * 0.14}>
          <ringGeometry args={[0.45, 0.58, 12]} />
          <meshBasicMaterial color="#FF6B35" transparent opacity={0.45 * pulse} />
        </mesh>
      )}

      {/* Rising Steam Voxel Cubes (orange-gray if warm/spoiled, crisp green stink fumes if spoiled) */}
      {(warmGlow && plugged) || spoiledOpen ? (
        <>
          {[0, 1, 2].map((i) => {
            const t = (frame * 0.03 + i * 0.33) % 1;
            return (
              <mesh
                key={i}
                position={[
                  Math.sin(frame * 0.1 + i * 2) * 0.12,
                  0.84 + t * 0.65,
                  Math.cos(frame * 0.1 + i) * 0.08,
                ]}
                scale={0.7 + t * 0.5}
              >
                <boxGeometry args={[0.11, 0.11, 0.11]} />
                <meshBasicMaterial
                  color={spoiledOpen ? '#A3E635' : '#FFF3BF'}
                  transparent
                  opacity={(1 - t) * 0.75}
                />
              </mesh>
            );
          })}
        </>
      ) : null}

      {/* Power Plug Cable (Plugged into back wall vs Unplugged floating green checkmark vibe!) */}
      <group position={[0.42, 0.18, -0.22]}>
        <mesh position={[0, 0, plugged ? -0.14 : 0.08]} castShadow>
          <boxGeometry args={[0.12, 0.12, 0.16]} />
          <meshStandardMaterial color={plugged ? '#EF4444' : '#2BD47D'} flatShading />
        </mesh>
        {/* Plug prongs visible when unplugged! */}
        {!plugged && (
          <>
            <mesh position={[-0.03, 0, -0.04]}>
              <boxGeometry args={[0.025, 0.025, 0.1]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.5} />
            </mesh>
            <mesh position={[0.03, 0, -0.04]}>
              <boxGeometry args={[0.025, 0.025, 0.1]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.5} />
            </mesh>
          </>
        )}
      </group>
    </group>
  );
};

/** Voxel Setrika (Iron + Ironing Board) on the right side of the Isometric Dollhouse! */
const VoxelIronBoard3D: React.FC<{
  position: [number, number, number];
  frame: number;
  active?: boolean;
}> = ({ position, frame, active = false }) => {
  const slideX = active ? Math.sin(frame * 0.16) * 0.34 : 0;

  return (
    <group position={position}>
      {/* Folding X-Legs */}
      <mesh position={[-0.36, 0.44, 0]} rotation={[0, 0, 0.25]} castShadow>
        <boxGeometry args={[0.07, 0.92, 0.07]} />
        <meshStandardMaterial color="#64748B" flatShading />
      </mesh>
      <mesh position={[0.36, 0.44, 0]} rotation={[0, 0, -0.25]} castShadow>
        <boxGeometry args={[0.07, 0.92, 0.07]} />
        <meshStandardMaterial color="#64748B" flatShading />
      </mesh>
      {/* Pastel Sky Ironing Board Top */}
      <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.38, 0.09, 0.52]} />
        <meshStandardMaterial color="#BAE6FD" roughness={0.85} flatShading />
      </mesh>
      {/* Shirt being ironed */}
      <mesh position={[-0.05, 0.96, 0]} receiveShadow>
        <boxGeometry args={[0.82, 0.04, 0.42]} />
        <meshStandardMaterial color="#FDE68A" roughness={0.9} flatShading />
      </mesh>

      {/* Voxel Electric Iron */}
      <group position={[slideX, 1.02, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.42, 0.08, 0.24]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.35} flatShading />
        </mesh>
        <mesh position={[0.03, 0.12, 0]} castShadow>
          <boxGeometry args={[0.34, 0.16, 0.22]} />
          <meshStandardMaterial color="#2563EB" roughness={0.5} flatShading />
        </mesh>
        <mesh position={[0.05, 0.25, 0]} castShadow>
          <boxGeometry args={[0.28, 0.07, 0.08]} />
          <meshStandardMaterial color="#1E40AF" roughness={0.5} flatShading />
        </mesh>
        {/* Active Steam Puffs */}
        {active &&
          [0, 1].map((i) => {
            const t = (frame * 0.045 + i * 0.5) % 1;
            return (
              <mesh key={i} position={[-0.22 - t * 0.25, 0.15 + t * 0.45, 0]} scale={0.7 + t * 0.5}>
                <boxGeometry args={[0.1, 0.1, 0.1]} />
                <meshBasicMaterial color="#FFFFFF" transparent opacity={(1 - t) * 0.85} />
              </mesh>
            );
          })}
      </group>
    </group>
  );
};

/** Isometric Cutaway Kitchen & Living Diorama (2 Back Walls, No Ceiling, Tactile Game Toy Look). */
export const IsoKitchenRoom3D: React.FC<{
  frame: number;
  midnight: boolean;
  props?: GameIsoShot['props'];
}> = ({ frame, midnight, props }) => {
  const tileTex = useMemo(() => createIsoTileTexture(midnight), [midnight]);
  const wallCol = midnight ? '#1B2A41' : '#FFFBF0';
  const wallTrim = midnight ? '#334E68' : '#7DD3FC';

  return (
    <group>
      {/* Thick Isometric Floor Slab (Floating Game Diorama Tile!) */}
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.36, 4.6]} />
        <meshStandardMaterial color={midnight ? '#0F172A' : '#CBD5E1'} flatShading />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4.52, 4.52]} />
        <meshStandardMaterial map={tileTex} roughness={0.85} />
      </mesh>

      {/* Back-Left Cutaway Wall (z = -2.3) */}
      <mesh position={[0, 1.35, -2.36]} receiveShadow>
        <boxGeometry args={[4.72, 2.7, 0.16]} />
        <meshStandardMaterial color={wallCol} roughness={0.9} flatShading />
      </mesh>
      <mesh position={[0, 0.55, -2.27]}>
        <boxGeometry args={[4.54, 0.12, 0.04]} />
        <meshStandardMaterial color={wallTrim} flatShading />
      </mesh>

      {/* Back-Right Cutaway Wall (x = -2.3) */}
      <mesh position={[-2.36, 1.35, 0]} receiveShadow>
        <boxGeometry args={[0.16, 2.7, 4.72]} />
        <meshStandardMaterial color={midnight ? '#162235' : '#F4EFE4'} roughness={0.9} flatShading />
      </mesh>
      <mesh position={[-2.27, 0.55, 0]}>
        <boxGeometry args={[0.04, 0.12, 4.54]} />
        <meshStandardMaterial color={wallTrim} flatShading />
      </mesh>

      {/* Voxel Window on Back Wall (Sunny Sky vs Starry Night Moon!) */}
      <group position={[0.45, 1.85, -2.26]}>
        <mesh>
          <boxGeometry args={[1.35, 0.96, 0.08]} />
          <meshStandardMaterial color="#8B5A2B" flatShading />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[1.18, 0.8]} />
          <meshBasicMaterial color={midnight ? '#0B132B' : '#7DD3FC'} />
        </mesh>
        {midnight && (
          <mesh position={[0.3, 0.16, 0.06]}>
            <boxGeometry args={[0.2, 0.2, 0.02]} />
            <meshBasicMaterial color="#FFE066" />
          </mesh>
        )}
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[0.06, 0.82, 0.02]} />
          <meshBasicMaterial color="#8B5A2B" />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[1.2, 0.06, 0.02]} />
          <meshBasicMaterial color="#8B5A2B" />
        </mesh>
      </group>

      {/* Kitchen Countertop along Back-Left Wall (holds Hero Magic Com!) */}
      <group position={[-0.72, 0, -1.52]}>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.9, 1.0]} />
          <meshStandardMaterial color={midnight ? '#2B3E5A' : '#FEF3C7'} roughness={0.85} flatShading />
        </mesh>
        <mesh position={[0, 0.94, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 0.1, 1.08]} />
          <meshStandardMaterial color={midnight ? '#475569' : '#FFFFFF'} roughness={0.5} flatShading />
        </mesh>

        {/* HERO VOXEL MAGIC COM! */}
        <VoxelMagicCom3D
          position={[-0.18, 0.99, 0.04]}
          frame={frame}
          plugged={props?.ricePlugged ?? true}
          warmGlow={props?.riceWarmGlow ?? true}
          spoiledOpen={props?.riceSpoiledOpen ?? false}
          smallPortion={props?.ricePortionSmall ?? false}
        />

        {/* Instant Noodle Bowl next to Magic Com for Midnight Twist! */}
        {props?.showInstantNoodle && (
          <group position={[0.62, 1.02, 0.14]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.24, 0.14, 0.18, 8]} />
              <meshStandardMaterial color="#EF4444" flatShading />
            </mesh>
            <mesh position={[0, 0.09, 0]}>
              <cylinderGeometry args={[0.21, 0.21, 0.04, 8]} />
              <meshStandardMaterial color="#FDE047" flatShading />
            </mesh>
          </group>
        )}
      </group>

      {/* Voxel Fridge on Left Wall (opens with Meal-Prep Tupperware in Trick 3!) */}
      <group position={[-1.72, 0, 0.45]}>
        <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.88, 2.0, 0.92]} />
          <meshStandardMaterial color={midnight ? '#3B5578' : '#A7F3D0'} roughness={0.5} flatShading />
        </mesh>
        <mesh position={[0.45, 1.25, 0.28]}>
          <boxGeometry args={[0.05, 0.34, 0.06]} />
          <meshStandardMaterial color="#0F766E" flatShading />
        </mesh>
        {props?.showFridgeTupperware && (
          <group position={[0.82, 0.98 + Math.sin(frame * 0.14) * 0.05, 0.1]}>
            {/* Glowing Meal-Prep Rice Box */}
            <mesh castShadow>
              <boxGeometry args={[0.42, 0.2, 0.34]} />
              <meshStandardMaterial color="#E0F2FE" roughness={0.35} flatShading />
            </mesh>
            <mesh position={[0, 0.12, 0]} castShadow>
              <boxGeometry args={[0.45, 0.06, 0.37]} />
              <meshStandardMaterial color="#2BD47D" flatShading />
            </mesh>
          </group>
        )}
      </group>

      {/* HERO VOXEL SETRIKA + IRONING BOARD (Front-Right Zone!) */}
      <VoxelIronBoard3D
        position={[1.05, 0, 0.45]}
        frame={frame}
        active={props?.ironActive ?? false}
      />

      {/* Spinning 3D Gold Coins Draining upward from Magic Com when showCoinDrain! */}
      {props?.showCoinDrain &&
        [0, 1, 2, 3].map((ci) => {
          const t = (frame * 0.032 + ci * 0.25) % 1;
          return (
            <mesh
              key={ci}
              position={[
                -0.88 + Math.sin(ci * 2.1 + frame * 0.1) * 0.25,
                1.75 + t * 1.4,
                -1.45,
              ]}
              rotation={[0, frame * 0.18 + ci, 0]}
            >
              <cylinderGeometry args={[0.16, 0.16, 0.05, 8]} />
              <meshStandardMaterial
                color="#FFD43B"
                emissive="#F59E0B"
                emissiveIntensity={0.35}
                flatShading
              />
            </mesh>
          );
        })}
    </group>
  );
};

/** Isometric VERSUS Arena Stage — Towering 3D Voxel Bar Chart (Magic Com ~1.0 kWh vs Setrika 0.3 kWh)! */
export const IsoVersusStage3D: React.FC<{
  frame: number;
  progress: number;
}> = ({ frame, progress }) => {
  const p = Math.max(0.08, Math.min(1, progress));
  const riceH = 0.2 + p * 2.1; // ~0.9–1.0 kWh (3x taller!)
  const ironH = 0.2 + p * 0.7; // 0.3 kWh

  return (
    <group>
      {/* Floating Game Arena Base */}
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.36, 4.4]} />
        <meshStandardMaterial color="#1E293B" flatShading />
      </mesh>
      <mesh position={[0, 0.01, 0]} receiveShadow>
        <boxGeometry args={[4.2, 0.04, 4.2]} />
        <meshStandardMaterial color="#334155" flatShading />
      </mesh>

      {/* LEFT PEDESTAL: MAGIC COM (Red-Orange Towering kWh Column!) */}
      <group position={[-0.95, 0, -0.35]}>
        <mesh position={[0, 0.14, 0]} receiveShadow>
          <boxGeometry args={[1.45, 0.28, 1.45]} />
          <meshStandardMaterial color="#FF5A5F" flatShading />
        </mesh>
        {/* Towering Animated Voxel Bar */}
        <mesh position={[0, 0.28 + riceH / 2, 0]} castShadow>
          <boxGeometry args={[0.92, riceH, 0.92]} />
          <meshStandardMaterial color="#FF6B35" emissive="#EA580C" emissiveIntensity={0.22} flatShading />
        </mesh>
        {/* Mini Magic Com sitting triumphantly atop the tall bar! */}
        <group position={[0, 0.28 + riceH, 0]} scale={0.78}>
          <VoxelMagicCom3D position={[0, 0, 0]} frame={frame} plugged warmGlow />
        </group>
      </group>

      {/* RIGHT PEDESTAL: SETRIKA (Short Cool-Blue kWh Column!) */}
      <group position={[1.0, 0, 0.45]}>
        <mesh position={[0, 0.14, 0]} receiveShadow>
          <boxGeometry args={[1.45, 0.28, 1.45]} />
          <meshStandardMaterial color="#38BDF8" flatShading />
        </mesh>
        {/* Short Animated Voxel Bar */}
        <mesh position={[0, 0.28 + ironH / 2, 0]} castShadow>
          <boxGeometry args={[0.92, ironH, 0.92]} />
          <meshStandardMaterial color="#2BD47D" flatShading />
        </mesh>
        {/* Mini Voxel Iron atop the short bar */}
        <group position={[0, 0.34 + ironH, 0]} scale={1.15}>
          <mesh castShadow>
            <boxGeometry args={[0.52, 0.1, 0.3]} />
            <meshStandardMaterial color="#CBD5E1" flatShading />
          </mesh>
          <mesh position={[0.04, 0.15, 0]} castShadow>
            <boxGeometry args={[0.4, 0.18, 0.26]} />
            <meshStandardMaterial color="#2563EB" flatShading />
          </mesh>
        </group>
      </group>
    </group>
  );
};
