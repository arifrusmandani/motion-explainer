import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { GameIsoShot } from './gameIso.types';

/** Procedural isometric wooden-parquet bedroom floor (zero dark outlines!). */
const createBedroomFloorTexture = (midnight: boolean): THREE.CanvasTexture => {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const step = 32;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const even = (x / step + y / step) % 2 === 0;
      ctx.fillStyle = midnight
        ? even
          ? '#1E293B'
          : '#162032'
        : even
          ? '#FDE6C4'
          : '#F4D4A7';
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

/** Hero Wall-Mounted Split AC Unit with Animated Louver, Surge Bolts, Eco Airflow & Filter Panel! */
const VoxelSplitAc3D: React.FC<{
  position: [number, number, number];
  frame: number;
  cycling?: boolean;
  stable25?: boolean;
  freeze16?: boolean;
  filterDirty?: boolean;
  filterClean?: boolean;
}> = ({
  position,
  frame,
  cycling = false,
  stable25 = false,
  freeze16 = false,
  filterDirty = false,
  filterClean = false,
}) => {
  const stepF = Math.floor(frame / 2) * 2;
  const cycleOn = !cycling || Math.floor(frame / 14) % 2 === 0;
  const vibrateX = cycling && cycleOn ? Math.sin(frame * 1.4) * 0.035 : 0;
  const flapAngle = cycleOn ? 0.35 + Math.sin(stepF * 0.14) * 0.25 : 0.05;

  const ledColor = freeze16
    ? '#38BDF8'
    : cycling
      ? cycleOn
        ? '#EF4444'
        : '#64748B'
      : stable25
        ? '#2BD47D'
        : '#38BDF8';

  return (
    <group position={[position[0] + vibrateX, position[1], position[2]]}>
      {/* Main Sleek White Split AC Indoor Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.68, 0.52, 0.42]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.42} flatShading />
      </mesh>
      {/* Top Intake Vent Accent */}
      <mesh position={[0, 0.27, 0]}>
        <boxGeometry args={[1.48, 0.04, 0.24]} />
        <meshStandardMaterial color="#CBD5E1" flatShading />
      </mesh>
      {/* Front Status Display Strip (LED Temperature / Surge Indicator) */}
      <mesh position={[0.46, 0.04, 0.22]}>
        <boxGeometry args={[0.42, 0.16, 0.03]} />
        <meshStandardMaterial
          color={ledColor}
          emissive={ledColor}
          emissiveIntensity={cycleOn ? 0.75 : 0.1}
          flatShading
        />
      </mesh>
      {/* Subtle Brand Accent Stripe */}
      <mesh position={[-0.28, 0.04, 0.215]}>
        <boxGeometry args={[0.78, 0.05, 0.02]} />
        <meshStandardMaterial color={stable25 ? '#2BD47D' : cycling ? '#FF6B35' : '#38BDF8'} flatShading />
      </mesh>
      {/* Oscillating Bottom Louver Flap */}
      <mesh position={[0, -0.2, 0.2]} rotation={[flapAngle, 0, 0]}>
        <boxGeometry args={[1.46, 0.08, 0.12]} />
        <meshStandardMaterial color="#E2E8F0" flatShading />
      </mesh>

      {/* Removable Dust Filter Mesh Overlay (for Quest 3!) */}
      {(filterDirty || filterClean) && (
        <group position={[0, 0.02, 0.34 + Math.sin(stepF * 0.16) * 0.06]}>
          <mesh castShadow>
            <boxGeometry args={[1.38, 0.36, 0.05]} />
            <meshStandardMaterial
              color={filterDirty ? '#92400E' : '#38BDF8'}
              emissive={filterClean ? '#0EA5E9' : '#000000'}
              emissiveIntensity={filterClean ? 0.3 : 0}
              roughness={0.7}
              flatShading
            />
          </mesh>
          {/* Dust clumps when dirty, sparkles when clean */}
          {[-0.45, -0.15, 0.15, 0.45].map((fx, i) => (
            <mesh key={i} position={[fx, (i % 2 === 0 ? 0.06 : -0.06), 0.05]}>
              <boxGeometry args={[0.14, 0.1, 0.06]} />
              <meshBasicMaterial color={filterDirty ? '#57534E' : '#E0F2FE'} />
            </mesh>
          ))}
        </group>
      )}

      {/* Animated Cold Airflow Voxel Streamers! */}
      {cycleOn &&
        [-0.45, 0, 0.45].map((ax, col) =>
          [0, 1, 2].map((row) => {
            const t = (frame * 0.055 + row * 0.33 + col * 0.12) % 1;
            const streamColor = freeze16 ? '#BAE6FD' : stable25 ? '#6DF2B8' : '#7DD3FC';
            return (
              <mesh
                key={`${col}-${row}`}
                position={[ax, -0.32 - t * 1.15, 0.24 + t * 0.65]}
                scale={1 - t * 0.35}
              >
                <boxGeometry args={[0.14, 0.07, 0.22]} />
                <meshBasicMaterial color={streamColor} transparent opacity={(1 - t) * 0.85} />
              </mesh>
            );
          }),
        )}

      {/* Heavy Red-Orange Power Surge Voxel Bolts when Cycling ON/OFF! */}
      {cycling &&
        cycleOn &&
        [-0.55, 0.05, 0.65].map((bx, i) => {
          const t = (frame * 0.09 + i * 0.33) % 1;
          return (
            <mesh key={i} position={[bx, 0.42 + t * 0.55, 0.15]} rotation={[0, 0, 0.45]}>
              <boxGeometry args={[0.14, 0.28, 0.14]} />
              <meshBasicMaterial color={i % 2 === 0 ? '#FF5A5F' : '#FFD43B'} transparent opacity={1 - t * 0.6} />
            </mesh>
          );
        })}
    </group>
  );
};

/** Cozy Isometric Voxel Bedroom Bed + Thick Quilt Blanket (for Bapak's 16°C Midnight Twist!) */
const VoxelBed3D: React.FC<{
  position: [number, number, number];
  thickBlanket?: boolean;
}> = ({ position, thickBlanket = false }) => (
  <group position={position}>
    {/* Wooden Bed Frame Base */}
    <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.65, 0.36, 2.05]} />
      <meshStandardMaterial color="#B45309" roughness={0.65} flatShading />
    </mesh>
    {/* Headboard */}
    <mesh position={[0, 0.72, -0.96]} castShadow>
      <boxGeometry args={[1.7, 0.96, 0.14]} />
      <meshStandardMaterial color="#92400E" roughness={0.65} flatShading />
    </mesh>
    {/* Soft Mattress */}
    <mesh position={[0, 0.48, 0.02]} castShadow receiveShadow>
      <boxGeometry args={[1.56, 0.22, 1.9]} />
      <meshStandardMaterial color="#FFFDF7" roughness={0.8} flatShading />
    </mesh>
    {/* Fluffy Pillows */}
    <mesh position={[-0.38, 0.66, -0.62]} castShadow>
      <boxGeometry args={[0.58, 0.18, 0.42]} />
      <meshStandardMaterial color="#E0F2FE" roughness={0.85} flatShading />
    </mesh>
    <mesh position={[0.38, 0.66, -0.62]} castShadow>
      <boxGeometry args={[0.58, 0.18, 0.42]} />
      <meshStandardMaterial color="#E0F2FE" roughness={0.85} flatShading />
    </mesh>
    {/* Blanket / Extra Puffy 16°C Quilt! */}
    <mesh position={[0, thickBlanket ? 0.7 : 0.62, 0.28]} castShadow receiveShadow>
      <boxGeometry args={[1.6, thickBlanket ? 0.36 : 0.18, 1.38]} />
      <meshStandardMaterial color={thickBlanket ? '#6366F1' : '#38BDF8'} roughness={0.8} flatShading />
    </mesh>
  </group>
);

/** Wall Power Meter Box + Flying Gold Coins when Wasting Electricity! */
const VoxelPowerMeter3D: React.FC<{
  position: [number, number, number];
  frame: number;
  highLoad?: boolean;
  showCoinDrain?: boolean;
}> = ({ position, frame, highLoad = false, showCoinDrain = false }) => {
  const spin = frame * (highLoad ? 0.35 : 0.08);
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.2, 0.68, 0.56]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.5} flatShading />
      </mesh>
      <mesh position={[0.11, 0.1, 0]}>
        <boxGeometry args={[0.04, 0.22, 0.38]} />
        <meshStandardMaterial
          color={highLoad ? '#EF4444' : '#2BD47D'}
          emissive={highLoad ? '#DC2626' : '#10B981'}
          emissiveIntensity={0.65}
          flatShading
        />
      </mesh>
      {/* Spinning kWh disk indicator */}
      <mesh position={[0.12, -0.14, 0]} rotation={[spin, 0, 0]}>
        <boxGeometry args={[0.05, 0.08, 0.26]} />
        <meshStandardMaterial color="#FFD43B" flatShading />
      </mesh>

      {/* Flying Gold Coin Drain when Electricity Wastes Money */}
      {showCoinDrain &&
        [0, 1, 2, 3].map((i) => {
          const t = (frame * 0.04 + i * 0.25) % 1;
          return (
            <mesh key={i} position={[0.25 + t * 0.45, 0.25 + t * 0.95, (i - 1.5) * 0.18]} rotation={[0, frame * 0.15 + i, 0]}>
              <cylinderGeometry args={[0.12, 0.12, 0.05, 8]} />
              <meshStandardMaterial color="#FFD43B" emissive="#F59E0B" emissiveIntensity={0.35} flatShading />
            </mesh>
          );
        })}
    </group>
  );
};

/** Full Isometric 3D Bedroom AC Diorama for Episode 19 ("Rumah Sim")! */
export const IsoBedroom19Set3D: React.FC<{
  frame: number;
  midnight?: boolean;
  props?: GameIsoShot['props'];
}> = ({ frame, midnight = false, props }) => {
  const floorTex = useMemo(() => createBedroomFloorTexture(midnight), [midnight]);
  const wallColor = midnight ? '#222F4C' : '#F6F3EC';
  const trimColor = midnight ? '#334155' : '#94D2BD';
  const curtainClosed = props?.curtainClosed ?? false;

  return (
    <group>
      {/* Thick Isometric Wooden Parquet Slab */}
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <boxGeometry args={[4.8, 0.36, 4.8]} />
        <meshStandardMaterial map={floorTex} roughness={0.8} />
      </mesh>
      {/* Slab Edge Rim */}
      <mesh position={[0, -0.37, 0]}>
        <boxGeometry args={[4.92, 0.12, 4.92]} />
        <meshStandardMaterial color={midnight ? '#0F172A' : '#3B82F6'} flatShading />
      </mesh>

      {/* Back Wall (z = -2.35) */}
      <mesh position={[0, 1.38, -2.35]} receiveShadow>
        <boxGeometry args={[4.8, 2.76, 0.18]} />
        <meshStandardMaterial color={wallColor} roughness={0.85} flatShading />
      </mesh>
      {/* Left Wall (x = -2.35) */}
      <mesh position={[-2.35, 1.38, 0]} receiveShadow>
        <boxGeometry args={[0.18, 2.76, 4.8]} />
        <meshStandardMaterial color={midnight ? '#1E293B' : '#EFECE4'} roughness={0.85} flatShading />
      </mesh>
      {/* Top Wall Trim */}
      <mesh position={[0, 2.78, -2.35]}>
        <boxGeometry args={[4.9, 0.12, 0.24]} />
        <meshStandardMaterial color={trimColor} flatShading />
      </mesh>
      <mesh position={[-2.35, 2.78, 0]}>
        <boxGeometry args={[0.24, 0.12, 4.9]} />
        <meshStandardMaterial color={trimColor} flatShading />
      </mesh>

      {/* Bedroom Window on Left Wall (with Open vs Closed Curtain for Quest 2!) */}
      <group position={[-2.24, 1.55, 0.55]}>
        <mesh>
          <boxGeometry args={[0.08, 1.15, 1.35]} />
          <meshStandardMaterial color="#CBD5E1" flatShading />
        </mesh>
        <mesh position={[0.03, 0, 0]}>
          <boxGeometry args={[0.04, 0.98, 1.18]} />
          <meshStandardMaterial
            color={midnight ? '#1E3A8A' : '#7DD3FC'}
            emissive={midnight ? '#172554' : '#38BDF8'}
            emissiveIntensity={0.35}
            flatShading
          />
        </mesh>
        {/* Curtains (closed across glass vs pushed to edges!) */}
        {curtainClosed ? (
          <mesh position={[0.08, -0.05, 0]} castShadow>
            <boxGeometry args={[0.08, 1.24, 1.38]} />
            <meshStandardMaterial color="#10B981" roughness={0.75} flatShading />
          </mesh>
        ) : (
          <>
            <mesh position={[0.08, -0.05, -0.58]} castShadow>
              <boxGeometry args={[0.08, 1.24, 0.24]} />
              <meshStandardMaterial color="#F59E0B" roughness={0.75} flatShading />
            </mesh>
            <mesh position={[0.08, -0.05, 0.58]} castShadow>
              <boxGeometry args={[0.08, 1.24, 0.24]} />
              <meshStandardMaterial color="#F59E0B" roughness={0.75} flatShading />
            </mesh>
          </>
        )}
      </group>

      {/* HERO WALL-MOUNTED SPLIT AC UNIT ON BACK WALL! */}
      <VoxelSplitAc3D
        position={[0.15, 2.15, -2.05]}
        frame={frame}
        cycling={props?.acCycling}
        stable25={props?.acStable25}
        freeze16={props?.acFreeze16}
        filterDirty={props?.filterDirty}
        filterClean={props?.filterClean}
      />

      {/* HERO COZY VOXEL BED */}
      <VoxelBed3D position={[-0.72, 0, -0.78]} thickBlanket={props?.showThickBlanket} />

      {/* Nightstand + Glowing AC Remote */}
      <group position={[0.85, 0, -1.45]}>
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.68, 0.68, 0.62]} />
          <meshStandardMaterial color="#D97706" roughness={0.65} flatShading />
        </mesh>
        {/* AC Remote with Glowing Screen */}
        <mesh position={[0, 0.72, 0.05]} rotation={[0, -0.35, 0]} castShadow>
          <boxGeometry args={[0.16, 0.06, 0.36]} />
          <meshStandardMaterial color="#F8FAFC" flatShading />
        </mesh>
        <mesh position={[0, 0.76, -0.02]} rotation={[0, -0.35, 0]}>
          <boxGeometry args={[0.11, 0.02, 0.12]} />
          <meshStandardMaterial
            color={props?.acFreeze16 ? '#38BDF8' : props?.acStable25 ? '#2BD47D' : '#EF4444'}
            emissive={props?.acFreeze16 ? '#0EA5E9' : props?.acStable25 ? '#10B981' : '#DC2626'}
            emissiveIntensity={0.8}
            flatShading
          />
        </mesh>
      </group>

      {/* Wall Power Meter + Coin Drain on Left Back Corner */}
      <VoxelPowerMeter3D
        position={[-2.18, 1.48, -1.25]}
        frame={frame}
        highLoad={props?.acCycling || props?.acFreeze16 || props?.filterDirty}
        showCoinDrain={props?.showCoinDrain}
      />

      {/* Cozy Mint Bedroom Rug */}
      <mesh position={[0.75, 0.02, 0.65]} receiveShadow>
        <boxGeometry args={[1.65, 0.04, 1.35]} />
        <meshStandardMaterial color={midnight ? '#312E81' : '#94D2BD'} roughness={0.9} flatShading />
      </mesh>
    </group>
  );
};

/** Showstopper 3D Versus Bar Stage: AC Nyala-Mati (4.5 kWh RED!) vs AC Stabil 25°C (2.5 kWh GREEN!) */
export const IsoAcVersus19Set3D: React.FC<{
  frame: number;
  progress: number;
}> = ({ frame, progress }) => {
  const hLeft = Math.max(0.25, 2.7 * progress); // 4.5 kWh (Nyala-Mati Tiap Jam — TALL RED!)
  const hRight = Math.max(0.25, 1.5 * progress); // 2.5 kWh (Stabil 25°C 8 Jam — SHORT GREEN!)

  return (
    <group>
      {/* Game Arena Base Platform */}
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.4, 3.6]} />
        <meshStandardMaterial color="#1E293B" roughness={0.6} flatShading />
      </mesh>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[4.3, 0.06, 3.3]} />
        <meshStandardMaterial color="#0F172A" flatShading />
      </mesh>

      {/* LEFT TOWER (A): AC NYALA-MATI TIAP JAM — 4.5 kWh (RED!) */}
      <group position={[-1.05, 0, -0.2]}>
        <mesh position={[0, hLeft / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.15, hLeft, 1.15]} />
          <meshStandardMaterial color="#FF5A5F" emissive="#DC2626" emissiveIntensity={0.2} flatShading />
        </mesh>
        {/* Mini Pulsing Red AC on Top */}
        <group position={[0, hLeft + 0.34, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.96, 0.36, 0.44]} />
            <meshStandardMaterial color="#F8FAFC" flatShading />
          </mesh>
          <mesh position={[0, 0.02, 0.23]}>
            <boxGeometry args={[0.72, 0.1, 0.04]} />
            <meshStandardMaterial
              color="#EF4444"
              emissive="#EF4444"
              emissiveIntensity={0.6 + Math.sin(frame * 0.45) * 0.35}
              flatShading
            />
          </mesh>
        </group>
      </group>

      {/* RIGHT TOWER (B): AC STABIL 25°C 8 JAM — 2.5 kWh (EMERALD GREEN!) */}
      <group position={[1.05, 0, -0.2]}>
        <mesh position={[0, hRight / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.15, hRight, 1.15]} />
          <meshStandardMaterial color="#2BD47D" emissive="#10B981" emissiveIntensity={0.18} flatShading />
        </mesh>
        {/* Mini Calm Eco-Green AC on Top */}
        <group position={[0, hRight + 0.34, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.96, 0.36, 0.44]} />
            <meshStandardMaterial color="#F8FAFC" flatShading />
          </mesh>
          <mesh position={[0, 0.02, 0.23]}>
            <boxGeometry args={[0.72, 0.1, 0.04]} />
            <meshStandardMaterial color="#2BD47D" emissive="#10B981" emissiveIntensity={0.55} flatShading />
          </mesh>
        </group>
      </group>
    </group>
  );
};
