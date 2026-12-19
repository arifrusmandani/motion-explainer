import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { GameIsoShot } from './gameIso.types';

/** Procedural isometric bathroom aqua-cream checker floor tiles (zero dark outlines!). */
const createBathTileTexture = (concert: boolean): THREE.CanvasTexture => {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const step = 32;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const even = (x / step + y / step) % 2 === 0;
      ctx.fillStyle = concert
        ? even
          ? '#24244B'
          : '#1B1B3A'
        : even
          ? '#E6FCF5'
          : '#C3FAE8';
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

/** Hero Voxel Indonesian Bak Mandi Keramik Biru + Floating Coral Gayung + Water Splashes! */
const VoxelBakMandi3D: React.FC<{
  position: [number, number, number];
  frame: number;
  scooping?: boolean;
  tapRunning?: boolean;
}> = ({ position, frame, scooping = true, tapRunning = false }) => {
  const stepF = Math.floor(frame / 2) * 2;
  const scoopBob = scooping ? Math.sin(stepF * 0.22) * 0.14 : 0;
  const scoopTilt = scooping ? Math.sin(stepF * 0.22) * 0.35 : 0;

  return (
    <group position={position}>
      {/* Blue Ceramic Tiled Tub Walls */}
      <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.48, 1.04, 1.32]} />
        <meshStandardMaterial color="#38BDF8" roughness={0.45} flatShading />
      </mesh>
      {/* Crisp White Ceramic Top Rim */}
      <mesh position={[0, 1.06, 0]} castShadow>
        <boxGeometry args={[1.56, 0.08, 1.4]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.4} flatShading />
      </mesh>
      {/* Shimmering Aqua Water Surface Inside Bak (selalu di atas bibir bak agar bebas flicker!) */}
      <mesh position={[0, 1.11 + Math.sin(stepF * 0.15) * 0.014, 0]}>
        <boxGeometry args={[1.28, 0.06, 1.12]} />
        <meshStandardMaterial color="#0EA5E9" emissive="#0284C7" emissiveIntensity={0.22} roughness={0.25} flatShading />
      </mesh>

      {/* Wall Tap above Bak */}
      <group position={[-0.35, 1.48, -0.58]}>
        <mesh castShadow>
          <boxGeometry args={[0.14, 0.14, 0.26]} />
          <meshStandardMaterial color="#CBD5E1" flatShading />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[0.2, 0.06, 0.06]} />
          <meshStandardMaterial color={tapRunning ? '#EF4444' : '#2BD47D'} flatShading />
        </mesh>
        {tapRunning && (
          <mesh position={[0, -0.22, 0.08]}>
            <boxGeometry args={[0.07, 0.44, 0.07]} />
            <meshBasicMaterial color="#7DD3FC" />
          </mesh>
        )}
      </group>

      {/* Iconic Coral-Red Indonesian Voxel Gayung Scooping Water! */}
      <group position={[0.15, 1.24 + scoopBob, 0.08]} rotation={[0, 0.3, scoopTilt]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.24, 0.2, 0.28, 8]} />
          <meshStandardMaterial color="#FF5A5F" roughness={0.5} flatShading />
        </mesh>
        <mesh position={[0.32, 0.06, 0]} castShadow>
          <boxGeometry args={[0.38, 0.07, 0.08]} />
          <meshStandardMaterial color="#E03131" roughness={0.5} flatShading />
        </mesh>
      </group>

      {/* Flying Voxel Water Splash Cubes when Scooping! */}
      {scooping &&
        [0, 1, 2, 3].map((i) => {
          const t = (frame * 0.045 + i * 0.25) % 1;
          return (
            <mesh
              key={i}
              position={[
                -0.2 + i * 0.22,
                1.35 + Math.sin(t * Math.PI) * 0.65,
                0.2 + (i % 2) * 0.18,
              ]}
              scale={1 - t * 0.5}
            >
              <boxGeometry args={[0.1, 0.1, 0.1]} />
              <meshBasicMaterial color="#7DD3FC" transparent opacity={(1 - t) * 0.9} />
            </mesh>
          );
        })}
    </group>
  );
};

/** Hero Voxel Shower Mounted on Wall + Eco Aerator Mode + Falling Water Cube Stream! */
const VoxelShower3D: React.FC<{
  position: [number, number, number];
  frame: number;
  running?: boolean;
  ecoAerator?: boolean;
}> = ({ position, frame, running = true, ecoAerator = false }) => {
  return (
    <group position={position}>
      {/* Chrome Pipe Riser */}
      <mesh position={[0, 1.25, -0.18]} castShadow>
        <boxGeometry args={[0.08, 2.2, 0.08]} />
        <meshStandardMaterial color="#CBD5E1" flatShading />
      </mesh>
      {/* Curved Top Arm */}
      <mesh position={[0, 2.32, 0.12]} castShadow>
        <boxGeometry args={[0.08, 0.08, 0.62]} />
        <meshStandardMaterial color="#CBD5E1" flatShading />
      </mesh>
      {/* Shower Head Plate (Gold-Green Eco Aerator Glow when Trick 1!) */}
      <mesh position={[0, 2.24, 0.42]} rotation={[0.25, 0, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.28, 0.09, 8]} />
        <meshStandardMaterial
          color={ecoAerator ? '#2BD47D' : '#F8FAFC'}
          emissive={ecoAerator ? '#10B981' : '#000000'}
          emissiveIntensity={ecoAerator ? 0.35 : 0}
          flatShading
        />
      </mesh>
      {/* Valve Knob */}
      <mesh position={[0.14, 1.15, -0.14]} castShadow>
        <boxGeometry args={[0.16, 0.16, 0.14]} />
        <meshStandardMaterial color={running ? '#38BDF8' : '#2BD47D'} flatShading />
      </mesh>

      {/* Falling Voxel Water Droplet Streams when running! */}
      {running &&
        [-0.14, 0, 0.14].map((dx, col) =>
          [0, 1, 2, 3].map((row) => {
            const t = (frame * 0.065 + row * 0.25 + col * 0.11) % 1;
            return (
              <mesh key={`${col}-${row}`} position={[dx, 2.15 - t * 2.0, 0.44 + (col - 1) * 0.06]}>
                <boxGeometry args={[0.055, 0.14, 0.055]} />
                <meshBasicMaterial color={ecoAerator ? '#6DF2B8' : '#7DD3FC'} transparent opacity={0.85} />
              </mesh>
            );
          }),
        )}
    </group>
  );
};

/** Isometric Cutaway Indonesian Bathroom Diorama (Episode 16: Shower vs Gayung!). */
export const IsoBathroom16Set3D: React.FC<{
  frame: number;
  concertMode: boolean;
  props?: GameIsoShot['props'];
}> = ({ frame, concertMode, props }) => {
  const tileTex = useMemo(() => createBathTileTexture(concertMode), [concertMode]);
  const wallCol = concertMode ? '#1E1B4B' : '#F0F9FF';
  const tileBand = concertMode ? '#6D28D9' : '#7DD3FC';

  return (
    <group>
      {/* Thick Isometric Bathroom Floor Slab */}
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.36, 4.6]} />
        <meshStandardMaterial color={concertMode ? '#0F172A' : '#94A3B8'} flatShading />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4.52, 4.52]} />
        <meshStandardMaterial map={tileTex} roughness={0.78} />
      </mesh>

      {/* Back-Left Wall */}
      <mesh position={[0, 1.38, -2.36]} receiveShadow>
        <boxGeometry args={[4.72, 2.76, 0.16]} />
        <meshStandardMaterial color={wallCol} roughness={0.85} flatShading />
      </mesh>
      <mesh position={[0, 0.72, -2.27]}>
        <boxGeometry args={[4.54, 0.16, 0.04]} />
        <meshStandardMaterial color={tileBand} flatShading />
      </mesh>

      {/* Back-Right Wall */}
      <mesh position={[-2.36, 1.38, 0]} receiveShadow>
        <boxGeometry args={[0.16, 2.76, 4.72]} />
        <meshStandardMaterial color={concertMode ? '#17153B' : '#E0F2FE'} roughness={0.85} flatShading />
      </mesh>
      <mesh position={[-2.27, 0.72, 0]}>
        <boxGeometry args={[0.04, 0.16, 4.54]} />
        <meshStandardMaterial color={tileBand} flatShading />
      </mesh>

      {/* Frosted Bathroom Ventilation Window */}
      <group position={[-0.1, 2.02, -2.26]}>
        <mesh>
          <boxGeometry args={[1.18, 0.56, 0.08]} />
          <meshStandardMaterial color="#64748B" flatShading />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[1.04, 0.42]} />
          <meshBasicMaterial color={concertMode ? '#312E81' : '#BAE6FD'} />
        </mesh>
      </group>

      {/* LEFT SIDE: HERO BAK MANDI KERAMIK + GAYUNG! */}
      <VoxelBakMandi3D
        position={[-1.32, 0, -1.25]}
        frame={frame}
        scooping={props?.gayungScooping ?? true}
        tapRunning={props?.tapRunning ?? false}
      />

      {/* RIGHT SIDE: HERO SHOWER WALL UNIT! */}
      <VoxelShower3D
        position={[1.15, 0, -1.96]}
        frame={frame}
        running={props?.showerRunning ?? true}
        ecoAerator={props?.ecoAerator ?? false}
      />

      {/* TRICK 2: FLOATING SOAP BUBBLES (Tap OFF while soaping!) */}
      {props?.showSoapBubbles &&
        [
          [0.35, 1.25, 0.15, 0.14],
          [0.75, 1.65, -0.1, 0.11],
          [-0.05, 1.55, 0.3, 0.12],
          [0.55, 1.95, 0.2, 0.09],
        ].map(([bx, by, bz, r], bi) => (
          <mesh key={bi} position={[bx, by + Math.sin(frame * 0.14 + bi * 1.8) * 0.1, bz]}>
            <boxGeometry args={[r * 1.7, r * 1.7, r * 1.7]} />
            <meshStandardMaterial color="#E0F2FE" emissive="#BAE6FD" emissiveIntensity={0.35} transparent opacity={0.82} flatShading />
          </mesh>
        ))}

      {/* TRICK 3: 20-LITER MEASURING BUCKET (Ember Takaran Hemat!) */}
      {props?.showMeasureBucket && (
        <group position={[-0.2, 0, 0.85]}>
          <mesh position={[0, 0.38, 0]} castShadow>
            <cylinderGeometry args={[0.38, 0.3, 0.72, 8]} />
            <meshStandardMaterial color="#2BD47D" flatShading />
          </mesh>
          <mesh position={[0, 0.68, 0]}>
            <cylinderGeometry args={[0.34, 0.34, 0.08, 8]} />
            <meshStandardMaterial color="#38BDF8" flatShading />
          </mesh>
        </group>
      )}

      {/* SPINNING GOLD COINS DRAINING UPWARD WHEN BILL INCREASES! */}
      {props?.showCoinDrain &&
        [0, 1, 2, 3].map((ci) => {
          const t = (frame * 0.034 + ci * 0.25) % 1;
          return (
            <mesh
              key={ci}
              position={[-1.25 + Math.sin(ci * 2 + frame * 0.1) * 0.22, 1.65 + t * 1.35, -1.15]}
              rotation={[0, frame * 0.18 + ci, 0]}
            >
              <cylinderGeometry args={[0.16, 0.16, 0.05, 8]} />
              <meshStandardMaterial color="#FFD43B" emissive="#F59E0B" emissiveIntensity={0.35} flatShading />
            </mesh>
          );
        })}

      {/* COMIC TWIST: FLOATING MUSICAL NOTES FOR BAPAK'S 25-MIN SHOWER CONCERT! */}
      {concertMode &&
        [
          [0.65, 2.05, -0.75, '#FFE066'],
          [1.35, 2.35, -0.95, '#FF5A5F'],
          [0.95, 2.65, -0.5, '#38BDF8'],
        ].map(([nx, ny, nz, col], ni) => (
          <mesh
            key={ni}
            position={[nx as number, (ny as number) + Math.sin(frame * 0.2 + ni * 2) * 0.16, nz as number]}
            rotation={[0, frame * 0.08 + ni, 0]}
          >
            <boxGeometry args={[0.18, 0.18, 0.18]} />
            <meshBasicMaterial color={col as string} />
          </mesh>
        ))}
    </group>
  );
};

/** Isometric Water VERSUS Arena — Shower 5 Menit (~40L) vs Gayung 1 Bak (~90L = 2× Lipat!) */
export const IsoWaterVersus16Set3D: React.FC<{
  frame: number;
  progress: number;
}> = ({ frame, progress }) => {
  const p = Math.max(0.08, Math.min(1, progress));
  const showerH = 0.22 + p * 0.9; // ~40 Liter
  const gayungH = 0.22 + p * 2.15; // ~90–100 Liter (2.2× taller!)

  return (
    <group>
      {/* Floating Arena Base */}
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.36, 4.4]} />
        <meshStandardMaterial color="#1E293B" flatShading />
      </mesh>
      <mesh position={[0, 0.01, 0]} receiveShadow>
        <boxGeometry args={[4.2, 0.04, 4.2]} />
        <meshStandardMaterial color="#334155" flatShading />
      </mesh>

      {/* LEFT PEDESTAL: SHOWER 5 MENIT (Short Emerald-Aqua Column!) */}
      <group position={[-0.95, 0, -0.35]}>
        <mesh position={[0, 0.14, 0]} receiveShadow>
          <boxGeometry args={[1.45, 0.28, 1.45]} />
          <meshStandardMaterial color="#2BD47D" flatShading />
        </mesh>
        <mesh position={[0, 0.28 + showerH / 2, 0]} castShadow>
          <boxGeometry args={[0.92, showerH, 0.92]} />
          <meshStandardMaterial color="#38BDF8" flatShading />
        </mesh>
        {/* Mini Shower Head on top */}
        <mesh position={[0, 0.44 + showerH, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.34, 0.12, 8]} />
          <meshStandardMaterial color="#F8FAFC" flatShading />
        </mesh>
      </group>

      {/* RIGHT PEDESTAL: GAYUNG 1 BAK (Towering Coral-Red Water Column!) */}
      <group position={[1.0, 0, 0.45]}>
        <mesh position={[0, 0.14, 0]} receiveShadow>
          <boxGeometry args={[1.45, 0.28, 1.45]} />
          <meshStandardMaterial color="#FF5A5F" flatShading />
        </mesh>
        <mesh position={[0, 0.28 + gayungH / 2, 0]} castShadow>
          <boxGeometry args={[0.92, gayungH, 0.92]} />
          <meshStandardMaterial color="#0284C7" emissive="#0369A1" emissiveIntensity={0.25} flatShading />
        </mesh>
        {/* Giant Coral Gayung sitting atop the tall water tower! */}
        <group position={[0, 0.46 + gayungH + Math.sin(frame * 0.16) * 0.06, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.34, 0.28, 0.36, 8]} />
            <meshStandardMaterial color="#FF5A5F" flatShading />
          </mesh>
          <mesh position={[0.42, 0.08, 0]} castShadow>
            <boxGeometry args={[0.45, 0.09, 0.1]} />
            <meshStandardMaterial color="#E03131" flatShading />
          </mesh>
        </group>
      </group>
    </group>
  );
};
