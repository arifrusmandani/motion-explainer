import React, { useMemo } from 'react';
import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { WallClock3D } from './DioramaProps3D';
import {
  createElectricHudTexture,
  createMcbMiniLabelTexture,
  createSafetyCardTexture,
  createWhiteboardSafety9Texture,
} from './ep09Textures';
import { ToonMesh } from './ExplainerStickman3D';
import { getBlueprintGridTexture, getPlasterWallTexture, getWoodFloorTexture } from './toonMaterials';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Set 1 Episode 9: Ruang Keluarga Indonesia + Stopkontak Dinding + Menara T-Steker Jenga 3D / Stopkontak SNI Aman. */
export const LivingWallOutletSet3D: React.FC<{
  frame: number;
  clockMinutes?: number;
  outletMode?: 'tplugTower' | 'meltingSmoke' | 'safeSniStrip' | 'bapakAdapterTwist';
  showSparks?: boolean;
  showSmoke?: boolean;
}> = ({
  frame,
  clockMinutes = 980,
  outletMode = 'tplugTower',
  showSparks = false,
  showSmoke = false,
}) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);

  const isTower = outletMode === 'tplugTower' || outletMode === 'meltingSmoke';
  const isMelting = outletMode === 'meltingSmoke';
  const wobbleX = isTower ? Math.sin(frame * 0.16) * (isMelting ? 0.08 : 0.045) : 0;
  const sagRotX = isMelting ? 0.24 : 0.14;

  return (
    <group>
      {/* Sunlit Warm Living Room Walls & Wood Floor */}
      <mesh position={[0, 2.5, -2.35]} receiveShadow>
        <planeGeometry args={[12, 5.5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.93} />
      </mesh>
      <mesh position={[-4.5, 2.5, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.93} />
      </mesh>
      <mesh position={[4.5, 2.5, 0.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.93} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 7.5]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>
      <ToonMesh
        geometry={<boxGeometry args={[12, 0.32, 0.42]} />}
        color={EXPLAINER_TOKENS.worlds.interior.ceilingWood}
        position={[0, 4.9, -1.6]}
        outlineScale={[1.01, 1.08, 1.08]}
      />

      {/* Wall Clock + Sunny Window */}
      <WallClock3D position={[-1.24, 3.65, -2.26]} minutes={clockMinutes} radius={0.36} />
      <group position={[0.55, 3.05, -2.28]}>
        <ToonMesh geometry={<boxGeometry args={[1.45, 1.15, 0.1]} />} color="#6B3F1E" outlineScale={1.04} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.28, 0.98]} />
          <meshBasicMaterial color="#CBEBF9" />
        </mesh>
        <mesh position={[0, 0, 0.062]}>
          <boxGeometry args={[0.06, 1.0, 0.02]} />
          <meshBasicMaterial color="#6B3F1E" />
        </mesh>
        <mesh position={[0, 0, 0.062]}>
          <boxGeometry args={[1.3, 0.06, 0.02]} />
          <meshBasicMaterial color="#6B3F1E" />
        </mesh>
      </group>

      {/* Low Wooden Credenza / Side Table in Front of Outlet Wall */}
      <group position={[0, 0, -0.55]}>
        <ToonMesh geometry={<boxGeometry args={[2.6, 0.88, 0.92]} />} color="#D4A373" position={[0, 0.44, 0]} outlineScale={1.025} />
        <ToonMesh geometry={<boxGeometry args={[2.72, 0.1, 1.0]} />} color="#A47148" position={[0, 0.92, 0]} outlineScale={[1.02, 1.18, 1.03]} />

        {/* Electric Kettle on Left of Table */}
        <group position={[-0.86, 0.97, -0.04]}>
          <ToonMesh geometry={<cylinderGeometry args={[0.16, 0.2, 0.38, 18]} />} color="#E2E8F0" position={[0, 0.19, 0]} outlineScale={1.08} />
          <ToonMesh geometry={<boxGeometry args={[0.06, 0.24, 0.16]} />} color="#1E293B" position={[-0.2, 0.22, 0]} outlineScale={1.12} />
          <ToonMesh geometry={<cylinderGeometry args={[0.16, 0.16, 0.05, 16]} />} color="#1E293B" position={[0, 0.4, 0]} outlineScale={1.1} />
        </group>

        {/* Mini Desk Fan / Charger Hub on Right of Table */}
        <group position={[0.88, 0.97, -0.02]}>
          <ToonMesh geometry={<cylinderGeometry args={[0.14, 0.18, 0.08, 16]} />} color="#4ECDC4" position={[0, 0.04, 0]} outlineScale={1.1} />
          <ToonMesh geometry={<cylinderGeometry args={[0.04, 0.05, 0.24, 12]} />} color="#E2E8F0" position={[0, 0.18, 0]} outlineScale={1.14} />
          <ToonMesh geometry={<cylinderGeometry args={[0.24, 0.24, 0.08, 20]} />} color="#4ECDC4" position={[0, 0.36, 0.04]} rotation={[Math.PI / 2, 0, 0]} outlineScale={1.08} />
        </group>

        {/* HERO ELECTRICAL DISPLAY ON BACKSPLASH / TABLETOP (center x = 0 so always center-framed!) */}
        {/* Raised Back Wall Outlet Plate */}
        <group position={[0, 1.62, -0.44]}>
          <ToonMesh geometry={<boxGeometry args={[0.56, 0.56, 0.08]} />} color="#FFFFFF" outlineScale={1.06} />
          {/* Round socket recess */}
          <ToonMesh
            geometry={<cylinderGeometry args={[0.17, 0.17, 0.06, 20]} />}
            color={isMelting ? '#4A1D12' : '#E2E8F0'}
            position={[0, 0, 0.03]}
            rotation={[Math.PI / 2, 0, 0]}
            outlineScale={1.08}
          />

          {/* MODE A/B: WOBBLING 3-TIER T-PLUG "JENGA" TOWER! */}
          {isTower && (
            <group position={[0, 0, 0.08]} rotation={[sagRotX, 0, wobbleX]}>
              {/* Glowing orange-red scorch ring at loose wall base when melting */}
              {isMelting && (
                <mesh position={[0, 0, 0.04]} scale={0.9 + Math.sin(frame * 0.35) * 0.18}>
                  <torusGeometry args={[0.21, 0.05, 10, 22]} />
                  <meshBasicMaterial color="#FF5722" />
                </mesh>
              )}
              {/* Tier 1 White T-Steker */}
              <ToonMesh
                geometry={<boxGeometry args={[0.38, 0.24, 0.26]} />}
                color={isMelting ? '#FF9F68' : '#F8FAFC'}
                position={[0, 0, 0.14]}
                outlineScale={1.06}
              />
              {/* Side plug left & right on Tier 1 */}
              <ToonMesh geometry={<boxGeometry args={[0.2, 0.15, 0.16]} />} color="#1E293B" position={[-0.28, 0.02, 0.14]} outlineScale={1.08} />
              <ToonMesh geometry={<boxGeometry args={[0.2, 0.15, 0.16]} />} color="#334155" position={[0.28, -0.02, 0.14]} outlineScale={1.08} />

              {/* Tier 2 Stacked Multi-Adapter */}
              <ToonMesh
                geometry={<boxGeometry args={[0.34, 0.22, 0.24]} />}
                color="#FFE066"
                position={[0.02, -0.03, 0.38]}
                rotation={[0.08, 0, -0.07]}
                outlineScale={1.06}
              />
              {/* Heavy Charger Bricks hanging off Tier 2 */}
              <ToonMesh geometry={<boxGeometry args={[0.22, 0.16, 0.16]} />} color="#0F172A" position={[-0.26, -0.05, 0.38]} outlineScale={1.08} />
              <ToonMesh geometry={<boxGeometry args={[0.22, 0.16, 0.16]} />} color="#E03131" position={[0.26, -0.02, 0.38]} outlineScale={1.08} />

              {/* Tier 3 Leaning Front Plug */}
              <ToonMesh
                geometry={<boxGeometry args={[0.24, 0.18, 0.22]} />}
                color="#1E293B"
                position={[0.04, -0.07, 0.6]}
                rotation={[0.14, 0, 0.09]}
                outlineScale={1.08}
              />
            </group>
          )}

          {/* MODE C/D: CLEAN FLAT SNI BRASS POWER STRIP ON TABLETOP */}
          {!isTower && (
            <group position={[0, -0.58, 0.56]}>
              {/* Heavy-duty SNI Power Strip Body */}
              <ToonMesh geometry={<boxGeometry args={[1.18, 0.13, 0.34]} />} color="#F8FAFC" outlineScale={1.04} />
              {/* Green SNI Safety Status LED */}
              <ToonMesh geometry={<boxGeometry args={[0.12, 0.06, 0.12]} />} color="#2ECC71" position={[-0.46, 0.08, 0]} outlineScale={1.14} />
              {/* 4 Individual Socket Slots + Red Switches */}
              {[-0.22, 0.02, 0.26, 0.46].map((sx, si) => (
                <group key={si} position={[sx, 0.07, 0]}>
                  <ToonMesh geometry={<cylinderGeometry args={[0.075, 0.075, 0.03, 14]} />} color="#CBD5E1" outlineScale={1.12} />
                  <ToonMesh geometry={<boxGeometry args={[0.07, 0.04, 0.05]} />} color="#E03131" position={[0, 0.02, 0.11]} outlineScale={1.14} />
                </group>
              ))}
              {/* Clean single plug on Slot 2 & 3 when safeSniStrip */}
              {outletMode === 'safeSniStrip' && (
                <>
                  <ToonMesh geometry={<boxGeometry args={[0.14, 0.18, 0.14]} />} color="#1E293B" position={[0.02, 0.16, 0]} outlineScale={1.08} />
                  <ToonMesh geometry={<boxGeometry args={[0.14, 0.18, 0.14]} />} color="#4ECDC4" position={[0.26, 0.16, 0]} outlineScale={1.08} />
                  {/* Sparkling green safety stars */}
                  {[
                    [-0.36, 0.42, 0.08],
                    [0.36, 0.48, 0.06],
                    [0.02, 0.56, 0.12],
                  ].map(([px, py, pz], pi) => (
                    <mesh key={pi} position={[px, py, pz]} scale={0.75 + Math.sin(frame * 0.18 + pi * 2) * 0.28}>
                      <octahedronGeometry args={[0.06, 0]} />
                      <meshBasicMaterial color={pi % 2 === 0 ? '#5CF2FF' : '#FFE066'} />
                    </mesh>
                  ))}
                </>
              )}
              {/* ACT 5 COMIC TWIST: Bapak stacked 3 giant adapters on Slot #1 of his brand new SNI strip! */}
              {outletMode === 'bapakAdapterTwist' && (
                <group position={[-0.22, 0.16, 0]} rotation={[0, 0, Math.sin(frame * 0.18) * 0.07]}>
                  <ToonMesh geometry={<boxGeometry args={[0.2, 0.2, 0.2]} />} color="#FFE066" position={[0, 0.04, 0]} outlineScale={1.08} />
                  <ToonMesh geometry={<boxGeometry args={[0.22, 0.2, 0.2]} />} color="#E03131" position={[0.03, 0.25, 0]} rotation={[0, 0.2, -0.06]} outlineScale={1.08} />
                  <ToonMesh geometry={<boxGeometry args={[0.18, 0.2, 0.18]} />} color="#1E293B" position={[-0.02, 0.45, 0]} rotation={[0, -0.15, 0.09]} outlineScale={1.08} />
                </group>
              )}
            </group>
          )}

          {/* Animated Golden Electric Lightning Sparks! */}
          {showSparks &&
            [0, 1, 2, 3].map((si) => {
              const t = ((frame * 0.14 + si * 0.25) % 1);
              const ang = si * 1.57 + frame * 0.12;
              return (
                <mesh key={si} position={[Math.cos(ang) * (0.18 + t * 0.36), Math.sin(ang) * (0.18 + t * 0.34), 0.26]} scale={1.1 - t * 0.7}>
                  <octahedronGeometry args={[0.075, 0]} />
                  <meshBasicMaterial color={si % 2 === 0 ? '#FFE600' : '#FF6B00'} />
                </mesh>
              );
            })}

          {/* Rising Gray-Orange Smoke Wisps when Melting! */}
          {showSmoke &&
            [-0.14, 0.06, 0.2].map((sx, si) => {
              const t = ((frame * 0.038 + si * 0.33) % 1);
              return (
                <mesh key={si} position={[sx + Math.sin(frame * 0.12 + si * 2) * 0.08, 0.18 + t * 1.05, 0.22]} scale={0.6 + t * 0.95}>
                  <sphereGeometry args={[0.09, 12, 12]} />
                  <meshBasicMaterial color={si === 1 ? '#FF8C42' : '#94A3B8'} transparent opacity={(1 - t) * 0.78} />
                </mesh>
              );
            })}
        </group>
      </group>
    </group>
  );
};

/** Set 2 Episode 9: SHOWSTOPPER X-RAY KABEL TEMBAGA MEMBARA + MCB 10A DIAM (ON)! */
export const CopperXrayHeatSet3D: React.FC<{
  frame: number;
  hudMode?: 'mcbBlindspot' | 'looseContact' | 'resistiveHeat' | 'brassVsThin';
  heatProgress?: number;
  showArcSparks?: boolean;
}> = ({
  frame,
  hudMode = 'mcbBlindspot',
  heatProgress = 0.85,
  showArcSparks = true,
}) => {
  const bpTex = useMemo(() => getBlueprintGridTexture(), []);
  const mcbTex = useMemo(() => createMcbMiniLabelTexture(), []);

  const heat = Math.max(0, Math.min(1, heatProgress));
  const tempC = 45 + heat * 295;
  const hudTex = useMemo(
    () => createElectricHudTexture(hudMode, Math.round(tempC / 10) * 10),
    [hudMode, Math.round(tempC / 10)],
  );

  const isSafeBrass = hudMode === 'brassVsThin';
  const copperColor = isSafeBrass
    ? '#F4C430'
    : heat > 0.65
      ? '#FF3B1F'
      : heat > 0.3
        ? '#FF7B29'
        : '#D97736';

  return (
    <group>
      {/* Blueprint Electrical X-Ray Studio */}
      <mesh position={[0, 2.3, -2.6]}>
        <planeGeometry args={[12, 7.5]} />
        <meshBasicMaterial map={bpTex} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 8]} />
        <meshBasicMaterial map={bpTex} />
      </mesh>

      {/* Back Orbiting Electron Particles (z = -1.65 behind HUD!) */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const ang = frame * 0.036 + (i * Math.PI) / 3;
        return (
          <mesh key={i} position={[Math.cos(ang) * 2.15, 1.95 + Math.sin(ang * 1.4) * 0.55, -1.65]}>
            <octahedronGeometry args={[0.075, 0]} />
            <meshBasicMaterial color={isSafeBrass ? '#6DF2B8' : '#FFE600'} />
          </mesh>
        );
      })}

      {/* Overhead 3D Electrical X-Ray HUD Plaque (scale 0.86 — generous 9:16 safe margins!) */}
      <group position={[0, 3.12, -0.55]} scale={0.86}>
        <ToonMesh geometry={<boxGeometry args={[2.56, 1.04, 0.09]} />} color="#171630" outlineScale={1.03} />
        <mesh position={[0, 0, 0.052]}>
          <planeGeometry args={[2.46, 0.96]} />
          <meshBasicMaterial map={hudTex} />
        </mesh>
      </group>

      {/* LEFT SIDE (x = -0.68): MINI 3D MCB BREAKER BOX STUBBORNLY STUCK IN "ON (DIAM)" */}
      <group position={[-0.78, 1.56, 0.05]} scale={0.78}>
        <ToonMesh geometry={<boxGeometry args={[0.92, 1.24, 0.24]} />} color="#E2E8F0" outlineScale={1.04} />
        <mesh position={[0, 0.22, 0.13]}>
          <planeGeometry args={[0.78, 0.58]} />
          <meshBasicMaterial map={mcbTex} />
        </mesh>
        {/* MCB Toggle Lever firmly UP (ON!) */}
        <group position={[0, -0.32, 0.14]} rotation={[-0.52, 0, 0]}>
          <ToonMesh geometry={<boxGeometry args={[0.38, 0.16, 0.18]} />} color="#238F6D" position={[0, 0.16, 0.08]} outlineScale={1.08} />
        </group>
      </group>

      {/* RIGHT/CENTER HERO (x = +0.44): CUTAWAY SOCKET TERMINAL & GLOWING COPPER CONTACT! */}
      <group position={[0.42, 1.56, 0.08]} scale={0.84}>
        {/* Cutaway socket housing */}
        <ToonMesh geometry={<boxGeometry args={[1.52, 1.24, 0.34]} />} color="#334155" outlineScale={1.03} />
        <ToonMesh geometry={<boxGeometry args={[1.34, 1.06, 0.12]} />} color="#0F172A" position={[0, 0, 0.13]} outlineScale={1.02} />

        {/* Left Incoming Copper Wall Clip */}
        <ToonMesh
          geometry={<boxGeometry args={[0.56, 0.18, 0.14]} />}
          color={copperColor}
          position={[-0.38, 0.06, 0.22]}
          outlineScale={1.08}
        />
        {/* Right Plug Prong (tilted slightly loose when dangerous, tight & flush when safeBrass!) */}
        <ToonMesh
          geometry={<boxGeometry args={[0.58, 0.16, 0.14]} />}
          color={copperColor}
          position={[isSafeBrass ? 0.16 : 0.34, isSafeBrass ? 0.06 : -0.06, 0.22]}
          rotation={[0, 0, isSafeBrass ? 0 : -0.22]}
          outlineScale={1.08}
        />

        {/* Glowing Incandescent Heat Halo + Crackling Arc Sparks across the Loose Gap! */}
        {!isSafeBrass && (
          <group position={[-0.02, 0.0, 0.28]}>
            <mesh scale={0.85 + Math.sin(frame * 0.42) * 0.24}>
              <sphereGeometry args={[0.24, 16, 16]} />
              <meshBasicMaterial color="#FF4500" transparent opacity={0.45 + heat * 0.35} />
            </mesh>
            {showArcSparks &&
              [0, 1, 2, 3].map((ai) => {
                const a = ai * 1.57 + frame * 0.24;
                const r = 0.16 + ((frame * 0.09 + ai * 0.25) % 0.28);
                return (
                  <mesh key={ai} position={[Math.cos(a) * r, Math.sin(a) * r, 0.06]}>
                    <octahedronGeometry args={[0.065, 0]} />
                    <meshBasicMaterial color="#FFF200" />
                  </mesh>
                );
              })}
          </group>
        )}

        {/* Animated Vertical Temperature Bar beside Socket */}
        <group position={[0.56, -0.02, 0.22]}>
          <ToonMesh geometry={<boxGeometry args={[0.14, 0.86, 0.08]} />} color="#1E293B" outlineScale={1.08} />
          <ToonMesh
            geometry={<boxGeometry args={[0.1, Math.max(0.12, (isSafeBrass ? 0.22 : heat) * 0.78), 0.1]} />}
            color={isSafeBrass ? '#2ECC71' : '#FF3B1F'}
            position={[0, -0.39 + Math.max(0.12, (isSafeBrass ? 0.22 : heat) * 0.78) / 2, 0.02]}
            outlineScale={1.06}
          />
        </group>
      </group>
    </group>
  );
};

/** Set 3 Episode 9: Studio Cerah Perbandingan 2 Kartu 3D Keamanan Listrik (terangkat rapi di y=2.52!). */
export const SafetyCompare9Set3D: React.FC<{
  frame: number;
  mode?: 'tplugVsStrip' | 'highWattSeparate';
}> = ({ frame, mode = 'tplugVsStrip' }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const leftTex = useMemo(
    () => createSafetyCardTexture(mode === 'tplugVsStrip' ? 'badTower' : 'highWattDirect'),
    [mode],
  );
  const rightTex = useMemo(
    () => createSafetyCardTexture(mode === 'tplugVsStrip' ? 'goodSni' : 'checkPlug'),
    [mode],
  );

  const buntingCols = ['#D9480F', '#FFD93D', '#238F6D', '#4D96FF', '#FF6B6B'];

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

/** Set 4 Episode 9: Papan Tulis Putih Signature (terangkat rapi di y=2.54 bebas halangan!). */
export const WhiteboardSafety9Set3D: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const boardTex = useMemo(
    () => createWhiteboardSafety9Texture(Math.floor(localFrame / 2) * 2),
    [Math.floor(localFrame / 2)],
  );
  const buntingCols = ['#D9480F', '#FFE066', '#238F6D', '#4D96FF', '#FF6B6B'];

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
