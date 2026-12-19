import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { WallClock3D } from './DioramaProps3D';
import {
  createCareCardTexture,
  createKitchenTileWallTexture,
  createMicroscopeHudTexture,
  createSpongePoreTexture,
  createToiletVsSpongePlaqueTexture,
  createVsBadgeTexture,
  createWhiteboardSponsTexture,
} from './ep07Textures';
import { ToonMesh } from './ExplainerStickman3D';
import { getBlueprintGridTexture, getPlasterWallTexture, getWoodFloorTexture } from './toonMaterials';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Hero Giant 3D Two-Tone Dish Sponge (Kuning berpori + sabut hijau kasar di atas). */
const HeroDishSponge3D: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  mode: 'clean' | 'dirty' | 'steaming';
}> = ({ position, rotation = [0, 0, 0], scale = 1, mode }) => {
  const poreTex = useMemo(() => createSpongePoreTexture(mode), [mode]);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Yellow porous foam body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.56, 0.18, 0.36]} />
        <meshToonMaterial map={poreTex} />
      </mesh>
      <mesh scale={[1.045, 1.09, 1.06]}>
        <boxGeometry args={[0.56, 0.18, 0.36]} />
        <meshBasicMaterial color={INK} side={THREE.BackSide} />
      </mesh>
      {/* Dark green scrubbing pad layer on top */}
      <ToonMesh
        geometry={<boxGeometry args={[0.57, 0.055, 0.37]} />}
        color={mode === 'dirty' ? '#2A5B2A' : '#268C44'}
        position={[0, 0.115, 0]}
        outlineScale={[1.04, 1.24, 1.06]}
      />
    </group>
  );
};

/** 3D Cartoon Bacterium Blob (spiky sphere + googly white eyes + hopping dance!). */
const CartoonBacterium3D: React.FC<{
  position: [number, number, number];
  color: string;
  scale?: number;
  frame: number;
  phase: number;
}> = ({ position, color, scale = 1, frame, phase }) => {
  const hop = Math.abs(Math.sin(frame * 0.14 + phase)) * 0.14;
  const spinY = frame * 0.045 + phase;
  const wobbleZ = Math.sin(frame * 0.16 + phase * 1.4) * 0.16;
  const spikeDirs: Array<[number, number, number, number, number, number]> = [
    [0, 0.24, 0, 0, 0, 0],
    [0.22, 0.08, 0, 0, 0, -1.2],
    [-0.22, 0.08, 0, 0, 0, 1.2],
    [0, 0.1, 0.22, 1.2, 0, 0],
    [0, 0.1, -0.22, -1.2, 0, 0],
    [0.16, -0.18, 0.12, 0.4, 0, -2.3],
    [-0.16, -0.18, -0.12, -0.4, 0, 2.3],
  ];

  return (
    <group
      position={[position[0], position[1] + hop, position[2]]}
      rotation={[0, spinY, wobbleZ]}
      scale={scale}
    >
      {/* Blobby body */}
      <ToonMesh
        geometry={<sphereGeometry args={[0.2, 18, 16]} />}
        color={color}
        outlineScale={1.09}
      />
      {/* Cute spikes / cilia */}
      {spikeDirs.map(([sx, sy, sz, rx, ry, rz], idx) => (
        <ToonMesh
          key={idx}
          geometry={<coneGeometry args={[0.045, 0.13, 8]} />}
          color={color}
          position={[sx, sy, sz]}
          rotation={[rx, ry, rz]}
          outlineScale={1.14}
        />
      ))}
      {/* Googly eyes */}
      <mesh position={[-0.07, 0.04, 0.175]}>
        <sphereGeometry args={[0.052, 12, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0.07, 0.04, 0.175]}>
        <sphereGeometry args={[0.052, 12, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[-0.068, 0.04, 0.218]}>
        <sphereGeometry args={[0.025, 10, 10]} />
        <meshBasicMaterial color={INK} />
      </mesh>
      <mesh position={[0.072, 0.04, 0.218]}>
        <sphereGeometry args={[0.025, 10, 10]} />
        <meshBasicMaterial color={INK} />
      </mesh>
    </group>
  );
};

/** Set 1 Episode 7: Wastafel Dapur Indonesia Cerah + Keran + Sabun + Spons Hero 3D (+ Helm Bapak di Act 5!). */
export const KitchenSinkSpongeSet3D: React.FC<{
  frame: number;
  clockMinutes?: number;
  spongeMode?: 'wetSink' | 'soakingBowl' | 'dryStanding' | 'boilingBowl';
  showFaucetWater?: boolean;
  showStinkFumes?: boolean;
  showSoapBubbles?: boolean;
  showBoilingSteam?: boolean;
  showHelmetTwist?: boolean;
}> = ({
  frame,
  clockMinutes = 510,
  spongeMode = 'wetSink',
  showFaucetWater = false,
  showStinkFumes = false,
  showSoapBubbles = true,
  showBoilingSteam = false,
  showHelmetTwist = false,
}) => {
  const tileWallTex = useMemo(() => createKitchenTileWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);

  const isDirty = spongeMode === 'wetSink' || spongeMode === 'soakingBowl';
  const spongeVisualMode =
    spongeMode === 'boilingBowl' ? 'steaming' : isDirty ? 'dirty' : 'clean';

  return (
    <group>
      {/* Sunlit Indonesian Kitchen Tiled Walls & Wood Floor */}
      <mesh position={[0, 2.5, -2.35]} receiveShadow>
        <planeGeometry args={[12, 5.5]} />
        <meshStandardMaterial map={tileWallTex} roughness={0.68} />
      </mesh>
      <mesh position={[-4.5, 2.5, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={tileWallTex} roughness={0.68} />
      </mesh>
      <mesh position={[4.5, 2.5, 0.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={tileWallTex} roughness={0.68} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 7.5]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>
      {/* Ceiling wood beam */}
      <ToonMesh
        geometry={<boxGeometry args={[12, 0.32, 0.42]} />}
        color={EXPLAINER_TOKENS.worlds.interior.ceilingWood}
        position={[0, 4.9, -1.6]}
        outlineScale={[1.01, 1.08, 1.08]}
      />

      {/* Wall Clock + Sunny Kitchen Window with Potted Herb */}
      <WallClock3D position={[-1.25, 3.65, -2.26]} minutes={clockMinutes} radius={0.36} />
      <group position={[0.18, 2.95, -2.28]}>
        <ToonMesh geometry={<boxGeometry args={[1.56, 1.24, 0.1]} />} color="#6B3F1E" outlineScale={1.04} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.38, 1.06]} />
          <meshBasicMaterial color="#CBEBF9" />
        </mesh>
        {/* Window muntins */}
        <mesh position={[0, 0, 0.062]}>
          <boxGeometry args={[0.06, 1.08, 0.02]} />
          <meshBasicMaterial color="#6B3F1E" />
        </mesh>
        <mesh position={[0, 0, 0.062]}>
          <boxGeometry args={[1.4, 0.06, 0.02]} />
          <meshBasicMaterial color="#6B3F1E" />
        </mesh>
        {/* Small terracotta herb pot on windowsill */}
        <ToonMesh geometry={<cylinderGeometry args={[0.11, 0.08, 0.16, 12]} />} color="#C86A3D" position={[0.42, -0.48, 0.14]} outlineScale={1.1} />
        <ToonMesh geometry={<sphereGeometry args={[0.14, 12, 12]} />} color="#4AA948" position={[0.42, -0.32, 0.14]} outlineScale={1.1} />
      </group>

      {/* Kitchen Cabinet & Countertop */}
      <group position={[0, 0, -0.35]}>
        {/* Lower cabinet */}
        <ToonMesh geometry={<boxGeometry args={[3.35, 1.08, 1.18]} />} color="#E4F0E8" position={[0, 0.54, 0]} outlineScale={1.025} />
        {/* Cabinet doors + warm wood handles */}
        {[-0.95, 0, 0.95].map((dx, i) => (
          <group key={i} position={[dx, 0.54, 0.6]}>
            <ToonMesh geometry={<boxGeometry args={[0.82, 0.86, 0.05]} />} color="#FFFFFF" outlineScale={1.04} />
            <ToonMesh geometry={<boxGeometry args={[0.2, 0.05, 0.08]} />} color="#8A562B" position={[0, 0.22, 0.04]} outlineScale={1.12} />
          </group>
        ))}
        {/* Granite / Cream Countertop Slab */}
        <ToonMesh geometry={<boxGeometry args={[3.48, 0.12, 1.28]} />} color="#DFD6C5" position={[0, 1.13, 0.02]} outlineScale={[1.02, 1.18, 1.03]} />

        {/* Stainless Steel Sink Basin (center-left) */}
        <ToonMesh geometry={<boxGeometry args={[1.28, 0.06, 0.82]} />} color="#B6C6CF" position={[-0.28, 1.2, 0.02]} outlineScale={[1.03, 1.25, 1.04]} />
        <mesh position={[-0.28, 1.234, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.12, 0.66]} />
          <meshStandardMaterial color="#7C94A3" roughness={0.35} metalness={0.5} />
        </mesh>

        {/* Curved Chrome Faucet */}
        <group position={[-0.28, 1.22, -0.44]}>
          <ToonMesh geometry={<cylinderGeometry args={[0.05, 0.065, 0.42, 14]} />} color="#D4E2EA" position={[0, 0.21, 0]} outlineScale={1.12} />
          <ToonMesh geometry={<boxGeometry args={[0.08, 0.08, 0.34]} />} color="#D4E2EA" position={[0, 0.42, 0.15]} outlineScale={1.1} />
          <ToonMesh geometry={<cylinderGeometry args={[0.038, 0.042, 0.12, 12]} />} color="#D4E2EA" position={[0, 0.35, 0.3]} outlineScale={1.12} />
          {/* Animated falling cyan water droplets */}
          {showFaucetWater &&
            [0, 1, 2, 3].map((wi) => {
              const dropT = ((frame * 0.075 + wi * 0.25) % 1);
              return (
                <mesh key={wi} position={[0, 0.28 - dropT * 0.34, 0.3]}>
                  <sphereGeometry args={[0.032, 10, 10]} />
                  <meshBasicMaterial color="#6CE3FF" />
                </mesh>
              );
            })}
        </group>

        {/* Green Dish Soap Bottle (left of sink) */}
        <group position={[-1.18, 1.19, -0.18]}>
          <ToonMesh geometry={<cylinderGeometry args={[0.11, 0.13, 0.34, 14]} />} color="#37B24D" position={[0, 0.17, 0]} outlineScale={1.08} />
          <ToonMesh geometry={<cylinderGeometry args={[0.035, 0.045, 0.12, 10]} />} color="#FFFFFF" position={[0, 0.38, 0]} outlineScale={1.12} />
          <ToonMesh geometry={<boxGeometry args={[0.14, 0.035, 0.04]} />} color="#FFFFFF" position={[0.04, 0.43, 0]} outlineScale={1.14} />
        </group>

        {/* Stacked Clean Ceramic Plates on Dish Rack (right of sink) */}
        <group position={[1.05, 1.2, -0.04]}>
          <ToonMesh geometry={<boxGeometry args={[0.66, 0.05, 0.56]} />} color="#93AEB8" position={[0, 0.025, 0]} outlineScale={1.08} />
          {[-0.2, -0.06, 0.08, 0.22].map((px, idx) => (
            <ToonMesh
              key={idx}
              geometry={<cylinderGeometry args={[0.24, 0.24, 0.038, 18]} />}
              color="#FFFFFF"
              position={[px, 0.26, 0]}
              rotation={[0, 0, Math.PI / 2]}
              outlineScale={1.08}
            />
          ))}
        </group>

        {/* HERO SPONGE AREA (center-front of sink countertop so camera sees it HUGE & unmistakable!) */}
        {spongeMode === 'soakingBowl' || spongeMode === 'boilingBowl' ? (
          <group position={[0.22, 1.22, 0.22]}>
            {/* Ceramic bowl */}
            <ToonMesh
              geometry={<cylinderGeometry args={[0.38, 0.28, 0.2, 20]} />}
              color={spongeMode === 'boilingBowl' ? '#F26B3A' : '#40A8C4'}
              position={[0, 0.1, 0]}
              outlineScale={1.07}
            />
            {/* Water surface inside bowl */}
            <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.34, 20]} />
              <meshBasicMaterial color={spongeMode === 'boilingBowl' ? '#D6F5FF' : '#85C48E'} />
            </mesh>
            <HeroDishSponge3D
              position={[0, 0.24, 0]}
              rotation={[0.08, 0.22, -0.06]}
              scale={0.86}
              mode={spongeVisualMode}
            />
          </group>
        ) : spongeMode === 'dryStanding' ? (
          <group position={[0.24, 1.22, 0.2]}>
            {/* Airy chrome wire drain stand */}
            <ToonMesh geometry={<boxGeometry args={[0.56, 0.06, 0.34]} />} color="#8FAAB8" position={[0, 0.04, 0]} outlineScale={1.08} />
            <ToonMesh geometry={<boxGeometry args={[0.04, 0.36, 0.32]} />} color="#8FAAB8" position={[-0.14, 0.22, 0]} outlineScale={1.15} />
            <ToonMesh geometry={<boxGeometry args={[0.04, 0.36, 0.32]} />} color="#8FAAB8" position={[0.14, 0.22, 0]} outlineScale={1.15} />
            {/* Standing upright dry sponge! */}
            <HeroDishSponge3D
              position={[0, 0.36, 0]}
              rotation={[0, 0.15, Math.PI / 2]}
              scale={1.05}
              mode="clean"
            />
            {/* Sparkling hygiene stars */}
            {[
              [-0.36, 0.56, 0.14],
              [0.36, 0.64, 0.12],
              [0.05, 0.78, 0.18],
            ].map(([sx, sy, sz], si) => {
              const pulse = 0.75 + Math.sin(frame * 0.18 + si * 2.1) * 0.3;
              return (
                <mesh key={si} position={[sx, sy, sz]} scale={pulse}>
                  <octahedronGeometry args={[0.065, 0]} />
                  <meshBasicMaterial color={si % 2 === 0 ? '#5CF2FF' : '#FFE44D'} />
                </mesh>
              );
            })}
          </group>
        ) : (
          /* Default wetSink: Giant yellow-green sponge lying wet right at sink rim */
          <HeroDishSponge3D
            position={[0.22, 1.31, 0.24]}
            rotation={[0, -0.25, 0]}
            scale={1.08}
            mode={spongeVisualMode}
          />
        )}

        {/* Floating Soap Bubbles (cheerful illusion of cleanliness in S01/S03) */}
        {showSoapBubbles &&
          [
            [-0.12, 1.62, 0.32, 0.075],
            [0.38, 1.72, 0.26, 0.062],
            [0.14, 1.88, 0.28, 0.088],
            [0.52, 1.56, 0.34, 0.052],
            [-0.34, 1.76, 0.22, 0.065],
          ].map(([bx, by, bz, br], bi) => {
            const floatY = Math.sin(frame * 0.08 + bi * 1.4) * 0.08;
            return (
              <mesh key={bi} position={[bx, by + floatY, bz]}>
                <sphereGeometry args={[br, 14, 14]} />
                <meshBasicMaterial color="#D6F8FF" transparent opacity={0.78} />
              </mesh>
            );
          })}

        {/* Rising Wavy Green Stink Fumes when dirty/apek */}
        {showStinkFumes &&
          [-0.14, 0.18, 0.42].map((fx, fi) => {
            const t = ((frame * 0.032 + fi * 0.33) % 1);
            const fy = 1.45 + t * 0.95;
            const sway = Math.sin(frame * 0.14 + fi * 2.2) * 0.09;
            return (
              <mesh key={fi} position={[fx + sway, fy, 0.24]} scale={0.6 + t * 0.65}>
                <torusGeometry args={[0.075, 0.024, 8, 16]} />
                <meshBasicMaterial color="#8CE62E" transparent opacity={(1 - t) * 0.85} />
              </mesh>
            );
          })}

        {/* Rising 100°C White Boiling Steam Puffs */}
        {showBoilingSteam &&
          [-0.12, 0.15, 0.36, 0.02].map((sx, si) => {
            const t = ((frame * 0.04 + si * 0.25) % 1);
            const sy = 1.48 + t * 1.05;
            const sway = Math.cos(frame * 0.12 + si * 1.8) * 0.08;
            return (
              <mesh key={si} position={[sx + sway, sy, 0.22]} scale={0.7 + t * 0.8}>
                <sphereGeometry args={[0.085, 12, 12]} />
                <meshBasicMaterial color="#FFFFFF" transparent opacity={(1 - t) * 0.82} />
              </mesh>
            );
          })}

        {/* Act 5 Comic Twist Prop: Bapak's Red-and-White Motorcycle Helmet with Soap Suds! */}
        {showHelmetTwist && (
          <group position={[-0.48, 1.44, 0.25]} rotation={[0, 0.42, 0]}>
            <ToonMesh geometry={<sphereGeometry args={[0.25, 20, 18]} />} color="#E03131" outlineScale={1.08} />
            {/* Racing white stripe */}
            <ToonMesh geometry={<boxGeometry args={[0.095, 0.46, 0.44]} />} color="#FFFFFF" position={[0, 0.04, 0]} outlineScale={1.06} />
            {/* Dark visor */}
            <ToonMesh geometry={<boxGeometry args={[0.34, 0.15, 0.17]} />} color="#1E293B" position={[0, -0.02, 0.19]} outlineScale={1.06} />
            {/* Funny soap suds stuck to the visor */}
            <mesh position={[0.08, 0.03, 0.28]}>
              <sphereGeometry args={[0.06, 10, 10]} />
              <meshBasicMaterial color="#E6FCFF" />
            </mesh>
            <mesh position={[0.14, -0.02, 0.27]}>
              <sphereGeometry args={[0.045, 10, 10]} />
              <meshBasicMaterial color="#E6FCFF" />
            </mesh>
          </group>
        )}
      </group>
    </group>
  );
};

/** Set 2 Episode 7: SHOWSTOPPER ZOOM MIKROSKOP 3D — Gua Pori Spons Emas + 10 Bakteri Kartun Berpesta! */
export const MicroscopeCitySet3D: React.FC<{
  frame: number;
  hudMode?: 'hotel5' | 'germany2017' | 'moraxella' | 'soapMyth';
  progress?: number;
}> = ({ frame, hudMode = 'hotel5', progress = 1 }) => {
  const poreTex = useMemo(() => createSpongePoreTexture('dirty'), []);
  const hudTex = useMemo(
    () => createMicroscopeHudTexture(hudMode, progress),
    [hudMode, Math.round(progress * 20)],
  );

  const bacteriaFleet: Array<{ pos: [number, number, number]; color: string; scale: number; phase: number }> = [
    { pos: [-1.15, 0.85, -0.35], color: '#7CFF3B', scale: 1.05, phase: 0.2 },
    { pos: [-0.45, 0.62, 0.22], color: '#C94BFF', scale: 1.15, phase: 1.1 },
    { pos: [0.35, 0.72, 0.18], color: '#64F4AC', scale: 1.22, phase: 2.0 },
    { pos: [1.12, 0.92, -0.28], color: '#FF5EA8', scale: 1.02, phase: 2.8 },
    { pos: [-0.88, 1.56, -0.72], color: '#A3FF33', scale: 0.95, phase: 3.5 },
    { pos: [0.05, 1.48, -0.65], color: '#FF70D9', scale: 1.08, phase: 4.2 },
    { pos: [0.88, 1.62, -0.78], color: '#58F287', scale: 0.96, phase: 5.0 },
    { pos: [-0.2, 0.42, -0.82], color: '#FFE047', scale: 0.9, phase: 5.7 },
    { pos: [0.68, 0.46, -0.68], color: '#9D6BFF', scale: 0.92, phase: 0.8 },
    { pos: [-1.25, 0.48, 0.24], color: '#45F0DF', scale: 0.85, phase: 1.9 },
  ];

  return (
    <group>
      {/* Enclosing golden porous sponge cavern walls */}
      <mesh position={[0, 2.2, -2.6]}>
        <planeGeometry args={[11, 7.5]} />
        <meshStandardMaterial map={poreTex} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 7]} />
        <meshStandardMaterial map={poreTex} roughness={0.85} />
      </mesh>

      {/* Sculpted 3D porous sponge arch mounds around the cavern */}
      {[
        [-1.85, 0.9, -1.2, 1.15],
        [1.85, 1.05, -1.15, 1.2],
        [-1.55, 2.85, -1.75, 1.1],
        [1.6, 2.9, -1.7, 1.15],
      ].map(([mx, my, mz, ms], idx) => (
        <mesh key={idx} position={[mx, my, mz]} scale={ms}>
          <dodecahedronGeometry args={[0.82, 1]} />
          <meshToonMaterial map={poreTex} />
        </mesh>
      ))}

      {/* Glowing lime-emerald microscope lens ring halo in background */}
      <mesh position={[0, 1.45, -2.35]} rotation={[0, 0, frame * 0.015]}>
        <torusGeometry args={[2.35, 0.06, 12, 48]} />
        <meshBasicMaterial color="#7DFF6B" />
      </mesh>

      {/* Floating translucent water & oil droplets */}
      {[
        [-1.35, 2.15, -0.8, 0.14],
        [1.32, 2.25, -0.9, 0.16],
        [-0.65, 2.02, -0.4, 0.11],
        [0.72, 1.95, -0.45, 0.12],
      ].map(([dx, dy, dz, dr], di) => (
        <mesh key={di} position={[dx, dy + Math.sin(frame * 0.07 + di * 1.6) * 0.12, dz]}>
          <sphereGeometry args={[dr, 14, 14]} />
          <meshBasicMaterial color="#B8FFFC" transparent opacity={0.62} />
        </mesh>
      ))}

      {/* Overhead Crisp 3D Microscope HUD Plaque */}
      <group position={[0, 3.04, -0.65]} scale={0.88}>
        <ToonMesh geometry={<boxGeometry args={[2.52, 1.06, 0.09]} />} color="#103B31" outlineScale={1.03} />
        <mesh position={[0, 0, 0.052]}>
          <planeGeometry args={[2.42, 0.98]} />
          <meshBasicMaterial map={hudTex} />
        </mesh>
      </group>

      {/* 10 Animated 3D Cartoon Bacteria Partying in the Sponge Pores! */}
      {bacteriaFleet.map((b, idx) => (
        <CartoonBacterium3D
          key={idx}
          position={b.pos}
          color={b.color}
          scale={b.scale}
          frame={frame}
          phase={b.phase}
        />
      ))}
    </group>
  );
};

/** Set 3 Episode 7: Blueprint X-Ray Perbandingan 3D Dudukan Toilet vs Spons Lembap (200.000x!). */
export const ToiletVsSpongeCompareSet3D: React.FC<{
  frame: number;
  barGrowProgress?: number;
  stampProg?: number;
}> = ({ frame, barGrowProgress = 1, stampProg = 0 }) => {
  const bpTex = useMemo(() => getBlueprintGridTexture(), []);
  const toiletPlaque = useMemo(() => createToiletVsSpongePlaqueTexture('toilet'), []);
  const spongePlaque = useMemo(() => createToiletVsSpongePlaqueTexture('sponge'), []);
  const vsTex = useMemo(() => createVsBadgeTexture(), []);

  const grow = Math.max(0.08, Math.min(1, barGrowProgress));
  const spongeBarH = 0.25 + grow * 1.48;

  return (
    <group>
      {/* Blueprint studio walls & floor */}
      <mesh position={[0, 2.3, -2.5]}>
        <planeGeometry args={[12, 7]} />
        <meshBasicMaterial map={bpTex} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 8]} />
        <meshBasicMaterial map={bpTex} />
      </mesh>

      {/* Back orbiting blueprint micro-particles (z = -1.6 so they NEVER occlude text!) */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const ang = frame * 0.03 + (i * Math.PI) / 3;
        return (
          <mesh key={i} position={[Math.cos(ang) * 2.1, 2.3 + Math.sin(ang * 1.4) * 0.65, -1.65]}>
            <octahedronGeometry args={[0.075, 0]} />
            <meshBasicMaterial color="#70E4FF" />
          </mesh>
        );
      })}

      {/* LEFT PEDESTAL (x = -0.66, scale = 0.74 — safe inside 9:16 portrait margins!): Dudukan Toilet */}
      <group position={[-0.66, 0, 0.06]} scale={0.74}>
        {/* Pedestal */}
        <ToonMesh geometry={<boxGeometry args={[1.28, 0.26, 1.05]} />} color="#245C88" position={[0, 0.13, 0]} outlineScale={1.04} />
        {/* Tiny green data bar */}
        <ToonMesh geometry={<boxGeometry args={[0.52, 0.26, 0.42]} />} color="#2ED573" position={[0, 0.39, -0.18]} outlineScale={1.06} />
        {/* Cute 3D White Ceramic Toilet */}
        <group position={[0, 0.56, 0.06]}>
          {/* Base & bowl */}
          <ToonMesh geometry={<cylinderGeometry args={[0.24, 0.18, 0.36, 16]} />} color="#F8FAFC" position={[0, 0.18, 0.05]} outlineScale={1.08} />
          {/* Toilet seat ring */}
          <ToonMesh geometry={<torusGeometry args={[0.24, 0.055, 10, 20]} />} color="#FFFFFF" position={[0, 0.38, 0.06]} rotation={[Math.PI / 2, 0, 0]} outlineScale={1.08} />
          {/* Water tank */}
          <ToonMesh geometry={<boxGeometry args={[0.48, 0.46, 0.2]} />} color="#F1F5F9" position={[0, 0.54, -0.22]} outlineScale={1.06} />
        </group>
        {/* Crisp Toilet Plaque */}
        <group position={[0, 2.42, -0.05]}>
          <ToonMesh geometry={<boxGeometry args={[1.48, 1.04, 0.08]} />} color="#1E5278" outlineScale={1.04} />
          <mesh position={[0, 0, 0.045]}>
            <planeGeometry args={[1.42, 0.98]} />
            <meshBasicMaterial map={toiletPlaque} />
          </mesh>
        </group>
      </group>

      {/* RIGHT PEDESTAL (x = +0.66, scale = 0.74): Spons Lembap + Towering Crimson Bar + 3 Bacteria! */}
      <group position={[0.66, 0, 0.06]} scale={0.74}>
        <ToonMesh geometry={<boxGeometry args={[1.28, 0.26, 1.05]} />} color="#7A2431" position={[0, 0.13, 0]} outlineScale={1.04} />
        {/* Towering animated crimson bar */}
        <ToonMesh
          geometry={<boxGeometry args={[0.58, spongeBarH, 0.46]} />}
          color="#FF4757"
          position={[0, 0.26 + spongeBarH / 2, -0.16]}
          outlineScale={1.05}
        />
        {/* Giant Sponge perched proudly on top of the towering bar! */}
        <HeroDishSponge3D
          position={[0, 0.26 + spongeBarH + 0.15, 0.04]}
          rotation={[0.08, -0.32 + Math.sin(frame * 0.06) * 0.14, 0]}
          scale={1.04}
          mode="dirty"
        />
        {/* 3 dancing bacteria on top of the sponge (well below the raised plaque!) */}
        <CartoonBacterium3D position={[-0.24, 0.26 + spongeBarH + 0.42, 0.14]} color="#7CFF3B" scale={0.5} frame={frame} phase={0.4} />
        <CartoonBacterium3D position={[0.04, 0.26 + spongeBarH + 0.48, 0.1]} color="#FF5EA8" scale={0.54} frame={frame} phase={1.8} />
        <CartoonBacterium3D position={[0.28, 0.26 + spongeBarH + 0.4, 0.16]} color="#C94BFF" scale={0.48} frame={frame} phase={3.1} />

        {/* Crisp Sponge 200.000x Plaque (raised high so bacteria never touch text!) */}
        <group position={[0, 3.38, -0.05]}>
          <ToonMesh geometry={<boxGeometry args={[1.48, 1.04, 0.08]} />} color="#7A2431" outlineScale={1.04} />
          <mesh position={[0, 0, 0.045]}>
            <planeGeometry args={[1.42, 0.98]} />
            <meshBasicMaterial map={spongePlaque} />
          </mesh>
        </group>
      </group>

      {/* Slamming "VS" center badge with bold VS artwork */}
      <group
        position={[0, 1.54, 0.35]}
        scale={stampProg > 0 ? interpolate(stampProg, [0, 1], [1.75, 1], { easing: Easing.out(Easing.back(1.8)) }) : 1}
      >
        <ToonMesh geometry={<cylinderGeometry args={[0.24, 0.24, 0.08, 22]} />} color="#FFE247" rotation={[Math.PI / 2, 0, 0]} outlineScale={1.09} />
        <mesh position={[0, 0, 0.046]}>
          <circleGeometry args={[0.23, 24]} />
          <meshBasicMaterial map={vsTex} />
        </mesh>
      </group>
    </group>
  );
};

/** Set 4 Episode 7: Studio Cerah Perbandingan 2 Kartu 3D Perawatan Spons Higienis! */
export const SpongeCareCompareSet3D: React.FC<{
  frame: number;
  mode?: 'soakVsDry' | 'boilAndSeparate';
}> = ({ frame, mode = 'soakVsDry' }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const leftTex = useMemo(
    () => createCareCardTexture(mode === 'soakVsDry' ? 'badSoak' : 'boilReplace'),
    [mode],
  );
  const rightTex = useMemo(
    () => createCareCardTexture(mode === 'soakVsDry' ? 'goodDry' : 'separate'),
    [mode],
  );

  const buntingColors = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF9CEE'];

  return (
    <group>
      <mesh position={[0, 2.4, -2.2]} receiveShadow>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial map={plasterTex} roughness={0.92} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>

      {/* Festive Overhead Bunting */}
      {[-1.5, -0.75, 0, 0.75, 1.5].map((bx, bi) => (
        <ToonMesh
          key={bi}
          geometry={<coneGeometry args={[0.2, 0.34, 3]} />}
          color={buntingColors[bi % buntingColors.length]}
          position={[bx, 3.85 - Math.abs(bx) * 0.08, -1.65]}
          rotation={[0, 0, Math.PI]}
          outlineScale={1.1}
        />
      ))}

      {/* Left 3D Card (x = -0.74, safe 9:16 margin!) */}
      <group
        position={[-0.74, 2.28 + Math.sin(frame * 0.06) * 0.04, -0.35]}
        rotation={[0, 0.08, 0]}
        scale={0.82}
      >
        <ToonMesh geometry={<boxGeometry args={[1.54, 1.88, 0.1]} />} color="#FFFFFF" outlineScale={1.03} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.48, 1.82]} />
          <meshBasicMaterial map={leftTex} />
        </mesh>
      </group>

      {/* Right 3D Card (x = +0.74, safe 9:16 margin!) */}
      <group
        position={[0.74, 2.28 + Math.sin(frame * 0.06 + 1.8) * 0.04, -0.35]}
        rotation={[0, -0.08, 0]}
        scale={0.82}
      >
        <ToonMesh geometry={<boxGeometry args={[1.54, 1.88, 0.1]} />} color="#FFFFFF" outlineScale={1.03} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.48, 1.82]} />
          <meshBasicMaterial map={rightTex} />
        </mesh>
      </group>
    </group>
  );
};

/** Set 5 Episode 7: Papan Tulis Putih Signature + Bunting + Lampu Bohlam Hangat. */
export const WhiteboardSponsSet3D: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const boardTex = useMemo(
    () => createWhiteboardSponsTexture(Math.floor(localFrame / 2) * 2),
    [Math.floor(localFrame / 2)],
  );
  const buntingCols = ['#238F6D', '#FFE066', '#4ECDC4', '#FF6B6B', '#6C5CE7'];

  return (
    <group>
      <mesh position={[0, 2.5, -2.25]} receiveShadow>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial map={plasterTex} roughness={0.94} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>

      {/* Festive Bunting */}
      {[-1.4, -0.7, 0, 0.7, 1.4].map((bx, i) => (
        <ToonMesh
          key={i}
          geometry={<coneGeometry args={[0.19, 0.32, 3]} />}
          color={buntingCols[i % buntingCols.length]}
          position={[bx, 4.02 - Math.abs(bx) * 0.08, -1.75]}
          rotation={[0, 0, Math.PI]}
          outlineScale={1.1}
        />
      ))}

      {/* Hanging Warm Bulb */}
      <group position={[0, 3.92, -1.15]}>
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.9, 8]} />
          <meshBasicMaterial color={INK} />
        </mesh>
        <ToonMesh geometry={<sphereGeometry args={[0.14, 16, 16]} />} color="#FFF2A6" outlineScale={1.1} />
      </group>

      {/* Framed Whiteboard on Tripod Stand (raised cleanly above foreground stickmen!) */}
      <group position={[0, 2.54, -0.82]}>
        <ToonMesh geometry={<boxGeometry args={[2.76, 2.08, 0.12]} />} color="#7A4B26" outlineScale={1.025} />
        <mesh position={[0, 0, 0.068]}>
          <planeGeometry args={[2.58, 1.92]} />
          <meshBasicMaterial map={boardTex} />
        </mesh>
        {/* Stand legs */}
        <ToonMesh geometry={<boxGeometry args={[0.1, 1.65, 0.1]} />} color="#5A3418" position={[-0.95, -1.78, -0.05]} outlineScale={1.1} />
        <ToonMesh geometry={<boxGeometry args={[0.1, 1.65, 0.1]} />} color="#5A3418" position={[0.95, -1.78, -0.05]} outlineScale={1.1} />
      </group>
    </group>
  );
};
