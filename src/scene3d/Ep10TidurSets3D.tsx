import React, { useMemo } from 'react';
import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { WallClock3D } from './DioramaProps3D';
import {
  createMelatoninLabelTexture,
  createSleepCardTexture,
  createSleepHudTexture,
  createWhiteboardSleep10Texture,
} from './ep10Textures';
import { ToonMesh } from './ExplainerStickman3D';
import { getBlueprintGridTexture, getPlasterWallTexture, getWoodFloorTexture } from './toonMaterials';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Set 1 Episode 10: Kamar Tidur Indonesia (Transisi Cool White LED 6500K -> Warm Amber Redup -> Tirai Gelap -> HP Bapak!). */
export const BedroomSleep10Set3D: React.FC<{
  frame: number;
  clockMinutes?: number;
  sleepLightMode?: 'brightCoolWhite' | 'warmAmberDim' | 'darkCurtain' | 'bapakPhoneGlow';
  showBlueRays?: boolean;
}> = ({
  frame,
  clockMinutes = 360,
  sleepLightMode = 'brightCoolWhite',
  showBlueRays = true,
}) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);

  const isCoolWhite = sleepLightMode === 'brightCoolWhite';
  const isAmber = sleepLightMode === 'warmAmberDim';
  const isDark = sleepLightMode === 'darkCurtain' || sleepLightMode === 'bapakPhoneGlow';
  const isPhoneGlow = sleepLightMode === 'bapakPhoneGlow';

  const wallTint = isCoolWhite ? '#EBF7FF' : isAmber ? '#FFE8C8' : '#7B87B0';

  return (
    <group>
      {/* Bedroom Walls & Floor */}
      <mesh position={[0, 2.5, -2.35]} receiveShadow>
        <planeGeometry args={[12, 5.5]} />
        <meshStandardMaterial map={plasterTex} color={wallTint} roughness={0.92} />
      </mesh>
      <mesh position={[-4.5, 2.5, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={plasterTex} color={wallTint} roughness={0.92} />
      </mesh>
      <mesh position={[4.5, 2.5, 0.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={plasterTex} color={wallTint} roughness={0.92} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 7.5]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>

      {/* Overhead Ceiling Beam & Harsh Cool-White LED Bulb Fixture! */}
      <ToonMesh
        geometry={<boxGeometry args={[12, 0.3, 0.42]} />}
        color={EXPLAINER_TOKENS.worlds.interior.ceilingWood}
        position={[0, 4.75, -1.35]}
        outlineScale={[1.01, 1.08, 1.08]}
      />
      <group position={[0, 3.85, -0.35]}>
        {/* Cord */}
        <mesh position={[0, 0.48, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
          <meshBasicMaterial color={INK} />
        </mesh>
        {/* Cool-White LED Ceiling Bulb */}
        <ToonMesh
          geometry={<sphereGeometry args={[0.24, 18, 18]} />}
          color={isCoolWhite ? '#E6FBFF' : '#64748B'}
          outlineScale={1.08}
        />
        {/* Harsh pale-cyan LED light cone beaming straight down onto the bed! */}
        {isCoolWhite && showBlueRays && (
          <mesh position={[0, -1.45, 0]}>
            <coneGeometry args={[1.45, 2.75, 24, 1, true]} />
            <meshBasicMaterial color="#9CEBFF" transparent opacity={0.22 + Math.sin(frame * 0.14) * 0.04} side={THREE.DoubleSide} />
          </mesh>
        )}
      </group>

      {/* Wall Clock (22:00 / 06:00) */}
      <WallClock3D position={[-1.24, 3.55, -2.26]} minutes={clockMinutes} radius={0.36} />

      {/* Bedroom Window (Starry Night Sky or Drawn Blackout Curtains!) */}
      <group position={[0.72, 2.95, -2.28]}>
        <ToonMesh geometry={<boxGeometry args={[1.42, 1.18, 0.1]} />} color="#6B3F1E" outlineScale={1.04} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.26, 1.02]} />
          <meshBasicMaterial color={isDark ? '#1B2447' : '#25396B'} />
        </mesh>
        {/* Crescent Moon in Window */}
        {!isDark && (
          <mesh position={[0.28, 0.22, 0.062]}>
            <circleGeometry args={[0.16, 18]} />
            <meshBasicMaterial color="#FFE066" />
          </mesh>
        )}
        {/* Drawn Blackout Curtains when darkCurtain or bapakPhoneGlow */}
        {isDark && (
          <>
            <ToonMesh geometry={<boxGeometry args={[0.66, 1.24, 0.08]} />} color="#3B2F63" position={[-0.34, 0, 0.09]} outlineScale={1.05} />
            <ToonMesh geometry={<boxGeometry args={[0.66, 1.24, 0.08]} />} color="#3B2F63" position={[0.34, 0, 0.09]} outlineScale={1.05} />
          </>
        )}
      </group>

      {/* Cozy Wooden Bed in Center */}
      <group position={[0, 0, -0.58]}>
        {/* Wooden Headboard */}
        <ToonMesh geometry={<boxGeometry args={[2.18, 1.22, 0.14]} />} color="#8A562B" position={[0, 0.88, -0.78]} outlineScale={1.03} />
        {/* Bed Frame & Mattress */}
        <ToonMesh geometry={<boxGeometry args={[2.16, 0.36, 1.62]} />} color="#A47148" position={[0, 0.28, 0]} outlineScale={1.025} />
        <ToonMesh geometry={<boxGeometry args={[2.04, 0.28, 1.52]} />} color="#F8FAFC" position={[0, 0.56, 0]} outlineScale={1.025} />
        {/* Cozy Duvet Blanket */}
        <ToonMesh
          geometry={<boxGeometry args={[2.08, 0.32, 1.02]} />}
          color={isAmber ? '#F4A261' : '#5C7CFA'}
          position={[0, 0.62, 0.26]}
          outlineScale={1.025}
        />
        {/* Two Soft Pillows */}
        <ToonMesh geometry={<boxGeometry args={[0.74, 0.18, 0.42]} />} color="#FFFFFF" position={[-0.48, 0.78, -0.45]} outlineScale={1.06} />
        <ToonMesh geometry={<boxGeometry args={[0.74, 0.18, 0.42]} />} color="#FFFFFF" position={[0.48, 0.78, -0.45]} outlineScale={1.06} />

        {/* Nightstand with Warm Amber Bedside Lamp & Alarm Clock on Right */}
        <group position={[1.38, 0, -0.42]}>
          <ToonMesh geometry={<boxGeometry args={[0.56, 0.68, 0.52]} />} color="#8A562B" position={[0, 0.34, 0]} outlineScale={1.05} />
          {/* Warm Amber Bedside Lamp */}
          <ToonMesh geometry={<cylinderGeometry args={[0.07, 0.1, 0.14, 14]} />} color="#64748B" position={[0, 0.75, 0]} outlineScale={1.1} />
          <ToonMesh
            geometry={<cylinderGeometry args={[0.14, 0.2, 0.26, 16]} />}
            color={isAmber ? '#FFB703' : '#CBD5E1'}
            position={[0, 0.96, 0]}
            outlineScale={1.08}
          />
          {/* Warm Golden Amber Halo when warmAmberDim! */}
          {isAmber && (
            <mesh position={[0, 0.96, 0.04]} scale={1 + Math.sin(frame * 0.12) * 0.08}>
              <sphereGeometry args={[0.44, 16, 16]} />
              <meshBasicMaterial color="#FFB703" transparent opacity={0.32} />
            </mesh>
          )}
        </group>

        {/* Alarm Clock on Left Nightstand */}
        <group position={[-1.36, 0, -0.42]}>
          <ToonMesh geometry={<boxGeometry args={[0.54, 0.68, 0.5]} />} color="#8A562B" position={[0, 0.34, 0]} outlineScale={1.05} />
          <ToonMesh geometry={<cylinderGeometry args={[0.16, 0.16, 0.1, 18]} />} color="#FF595E" position={[0, 0.84, 0]} rotation={[Math.PI / 2, 0, 0]} outlineScale={1.09} />
        </group>

        {/* ACT 5 COMIC TWIST: Blinding 100%-Brightness Smartphone Glowing Under Blanket! */}
        {isPhoneGlow && (
          <group position={[-0.22, 1.12, 0.32]} rotation={[-0.22, 0.28, 0]}>
            <ToonMesh geometry={<boxGeometry args={[0.32, 0.56, 0.04]} />} color="#0F172A" outlineScale={1.08} />
            <mesh position={[0, 0, 0.025]}>
              <planeGeometry args={[0.27, 0.5]} />
              <meshBasicMaterial color="#A5F3FC" />
            </mesh>
            {/* Blinding cyan screen beam! */}
            <mesh position={[0, 0.06, 0.38]} rotation={[Math.PI / 2, 0, 0]}>
              <coneGeometry args={[0.52, 0.78, 18, 1, true]} />
              <meshBasicMaterial color="#72EFDD" transparent opacity={0.35 + Math.sin(frame * 0.3) * 0.08} side={THREE.DoubleSide} />
            </mesh>
          </group>
        )}
      </group>

      {/* Peaceful Floating Golden Sleep Stars when warmAmberDim / darkCurtain */}
      {(isAmber || sleepLightMode === 'darkCurtain') &&
        [-0.55, 0.05, 0.58].map((sx, si) => {
          const t = ((frame * 0.03 + si * 0.33) % 1);
          return (
            <mesh key={si} position={[sx, 1.55 + t * 0.95, 0.18]} scale={0.6 + Math.sin(t * Math.PI) * 0.45}>
              <octahedronGeometry args={[0.075, 0]} />
              <meshBasicMaterial color="#FFE066" transparent opacity={(1 - t) * 0.9} />
            </mesh>
          );
        })}
    </group>
  );
};

/** Set 2 Episode 10: SHOWSTOPPER 3D MELATONIN TANK & SLEEP WAVE HYPNOGRAM LAB! */
export const SleepWave3DSet: React.FC<{
  frame: number;
  hudMode?: 'blueLightTrick' | 'melatoninDrop' | 'deepSleepCut' | 'amberRestore';
  progress?: number;
}> = ({ frame, hudMode = 'blueLightTrick', progress = 0.8 }) => {
  const bpTex = useMemo(() => getBlueprintGridTexture(), []);
  const isGood = hudMode === 'amberRestore';
  const p = Math.max(0.05, Math.min(1, progress));

  // Melatonin fill height (drops when bright LED, rises to 95% when amberRestore!)
  const melFill = isGood ? 0.25 + p * 0.7 : 0.85 - p * 0.62;
  const dropPct = Math.round(20 + p * 55);

  const hudTex = useMemo(
    () => createSleepHudTexture(hudMode, Math.round(dropPct / 5) * 5),
    [hudMode, Math.round(dropPct / 5)],
  );
  const melLabelTex = useMemo(() => createMelatoninLabelTexture(isGood), [isGood]);

  // 9 animated 3D sleep-stage wave bars
  const barIndices = [0, 1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <group>
      <mesh position={[0, 2.3, -2.6]}>
        <planeGeometry args={[12, 7.5]} />
        <meshBasicMaterial map={bpTex} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 8]} />
        <meshBasicMaterial map={bpTex} />
      </mesh>

      {/* Back Orbiting Star/Photon Particles (z = -1.65 behind HUD!) */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const ang = frame * 0.032 + (i * Math.PI) / 3;
        return (
          <mesh key={i} position={[Math.cos(ang) * 2.15, 1.95 + Math.sin(ang * 1.4) * 0.55, -1.65]}>
            <octahedronGeometry args={[0.075, 0]} />
            <meshBasicMaterial color={isGood ? '#FFE066' : '#74C0FC'} />
          </mesh>
        );
      })}

      {/* Overhead 3D Circadian HUD Plaque (scale 0.86 — generous 9:16 margins!) */}
      <group position={[0, 3.12, -0.55]} scale={0.86}>
        <ToonMesh geometry={<boxGeometry args={[2.56, 1.04, 0.09]} />} color="#101A36" outlineScale={1.03} />
        <mesh position={[0, 0, 0.052]}>
          <planeGeometry args={[2.46, 0.96]} />
          <meshBasicMaterial map={hudTex} />
        </mesh>
      </group>

      {/* LEFT SIDE (x = -0.78): CRISP 3D MELATONIN BATTERY/GAUGE BOX (Zero Z-fighting!) */}
      <group position={[-0.78, 1.56, 0.06]} scale={0.8}>
        {/* Outer metallic housing */}
        <ToonMesh geometry={<boxGeometry args={[0.84, 1.14, 0.24]} />} color="#334155" outlineScale={1.04} />
        {/* Dark inner recess */}
        <ToonMesh geometry={<boxGeometry args={[0.68, 0.98, 0.08]} />} color="#0F172A" position={[0, 0, 0.11]} outlineScale={1.02} />
        {/* Crisp forward-offset animated liquid level bar */}
        <ToonMesh
          geometry={<boxGeometry args={[0.56, Math.max(0.14, melFill * 0.88), 0.1]} />}
          color={isGood ? '#2ECC71' : melFill < 0.45 ? '#FF5252' : '#74C0FC'}
          position={[0, -0.44 + Math.max(0.14, melFill * 0.88) / 2, 0.18]}
          outlineScale={1.05}
        />
        {/* Crisp Label Plate below gauge */}
        <mesh position={[0, -0.82, 0.16]}>
          <planeGeometry args={[0.92, 0.46]} />
          <meshBasicMaterial map={melLabelTex} />
        </mesh>
      </group>

      {/* RIGHT/CENTER HERO (x = +0.42): 3D SLEEP-WAVE HYPNOGRAM BARS (Light Sleep vs Deep Sleep!) */}
      <group position={[0.42, 1.56, 0.08]} scale={0.84}>
        <ToonMesh geometry={<boxGeometry args={[1.58, 1.26, 0.24]} />} color="#1E293B" outlineScale={1.03} />
        <ToonMesh geometry={<boxGeometry args={[1.42, 1.08, 0.08]} />} color="#0F172A" position={[0, 0, 0.1]} outlineScale={1.02} />

        {/* 9 Animated 3D Wave Bars */}
        {barIndices.map((bi) => {
          const bx = -0.56 + bi * 0.14;
          const hVal = isGood
            ? 0.45 + 0.42 * (0.5 + 0.5 * Math.sin(frame * 0.08 + bi * 0.65))
            : 0.18 + 0.22 * (0.5 + 0.5 * Math.sin(frame * 0.24 + bi * 1.3));
          const barCol = isGood
            ? bi % 2 === 0
              ? '#6DF2B8'
              : '#FFE066'
            : bi % 2 === 0
              ? '#FF6B6B'
              : '#74C0FC';
          return (
            <ToonMesh
              key={bi}
              geometry={<boxGeometry args={[0.095, hVal, 0.1]} />}
              color={barCol}
              position={[bx, -0.44 + hVal / 2, 0.18]}
              outlineScale={1.08}
            />
          );
        })}
      </group>
    </group>
  );
};

/** Set 3 Episode 10: Studio Cerah Perbandingan 2 Kartu 3D Tidur Sehat (terangkat rapi di y=2.52!). */
export const SleepCompare10Set3D: React.FC<{
  frame: number;
  mode?: 'whiteVsDark' | 'curtainAndGadget';
}> = ({ frame, mode = 'whiteVsDark' }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const leftTex = useMemo(
    () => createSleepCardTexture(mode === 'whiteVsDark' ? 'badWhiteLed' : 'blackoutCurtain'),
    [mode],
  );
  const rightTex = useMemo(
    () => createSleepCardTexture(mode === 'whiteVsDark' ? 'goodAmberDark' : 'noPhone30m'),
    [mode],
  );

  const buntingCols = ['#364FC7', '#FFE066', '#238F6D', '#B197FC', '#FF85A1'];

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

      {[-1.5, -0.75, 0, 0.75, 1.5].map((bx, i) => (
        <ToonMesh
          key={i}
          geometry={<coneGeometry args={[0.2, 0.34, 3]} />}
          color={buntingCols[i % buntingCols.length]}
          position={[bx, 3.88 - Math.abs(bx) * 0.08, -1.65]}
          rotation={[0, 0, Math.PI]}
          outlineScale={1.1}
        />
      ))}

      <group
        position={[-0.72, 2.52 + Math.sin(frame * 0.06) * 0.04, -0.35]}
        rotation={[0, 0.08, 0]}
        scale={0.76}
      >
        <ToonMesh geometry={<boxGeometry args={[1.54, 1.88, 0.1]} />} color="#FFFFFF" outlineScale={1.03} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.48, 1.82]} />
          <meshBasicMaterial map={leftTex} />
        </mesh>
      </group>

      <group
        position={[0.72, 2.52 + Math.sin(frame * 0.06 + 1.8) * 0.04, -0.35]}
        rotation={[0, -0.08, 0]}
        scale={0.76}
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

/** Set 4 Episode 10: Papan Tulis Putih Signature (terangkat rapi di y=2.54 bebas halangan!). */
export const WhiteboardSleep10Set3D: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const boardTex = useMemo(
    () => createWhiteboardSleep10Texture(Math.floor(localFrame / 2) * 2),
    [Math.floor(localFrame / 2)],
  );
  const buntingCols = ['#364FC7', '#FFE066', '#238F6D', '#B197FC', '#4D96FF'];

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

      <group position={[0, 3.92, -1.15]}>
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.9, 8]} />
          <meshBasicMaterial color={INK} />
        </mesh>
        <ToonMesh geometry={<sphereGeometry args={[0.14, 16, 16]} />} color="#FFF2A6" outlineScale={1.1} />
      </group>

      <group position={[0, 2.54, -0.82]}>
        <ToonMesh geometry={<boxGeometry args={[2.76, 2.08, 0.12]} />} color="#7A4B26" outlineScale={1.025} />
        <mesh position={[0, 0, 0.068]}>
          <planeGeometry args={[2.58, 1.92]} />
          <meshBasicMaterial map={boardTex} />
        </mesh>
        <ToonMesh geometry={<boxGeometry args={[0.1, 1.65, 0.1]} />} color="#5A3418" position={[-0.95, -1.78, -0.05]} outlineScale={1.1} />
        <ToonMesh geometry={<boxGeometry args={[0.1, 1.65, 0.1]} />} color="#5A3418" position={[0.95, -1.78, -0.05]} outlineScale={1.1} />
      </group>
    </group>
  );
};
