import React, { useMemo } from 'react';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { WallClock3D } from './DioramaProps3D';
import {
  createDopamineHudTexture,
  createDopamineMeterLabelTexture,
  createGadgetCardTexture,
  createPhoneScreenTexture,
  createWhiteboardGadget12Texture,
} from './ep12Textures';
import { ToonMesh } from './ExplainerStickman3D';
import { getBlueprintGridTexture, getPlasterWallTexture, getWoodFloorTexture } from './toonMaterials';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Set 1 Episode 12: Ruang Keluarga Indonesia Siang Cerah — Sofa Toska, Meja Kopi, Tablet/HP, Balok Kayu, & Twist Wi-Fi! */
export const LivingRoomGadget12Set3D: React.FC<{
  frame: number;
  clockMinutes?: number;
  gadgetRoomMode?: 'glowing' | 'snatchedOff' | 'countdown5' | 'blocksPlay' | 'bapakWifiTwist';
  showTantrumSparks?: boolean;
}> = ({
  frame,
  clockMinutes = 945,
  gadgetRoomMode = 'snatchedOff',
  showTantrumSparks = false,
}) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);

  const screenMode =
    gadgetRoomMode === 'glowing'
      ? 'shortVideo'
      : gadgetRoomMode === 'countdown5'
        ? 'countdown5'
        : gadgetRoomMode === 'bapakWifiTwist'
          ? 'wifiLost'
          : 'blackOff';
  const screenTex = useMemo(() => createPhoneScreenTexture(screenMode), [screenMode]);

  const isBlocks = gadgetRoomMode === 'blocksPlay';
  const isGlowing = gadgetRoomMode === 'glowing';
  const isWifiTwist = gadgetRoomMode === 'bapakWifiTwist';

  return (
    <group>
      {/* Sunlit Warm Family Living Room Walls & Oak Wood Floor */}
      <mesh position={[0, 2.5, -2.35]} receiveShadow>
        <planeGeometry args={[12, 5.5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.92} />
      </mesh>
      <mesh position={[-4.5, 2.5, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.92} />
      </mesh>
      <mesh position={[4.5, 2.5, 0.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.92} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 7.5]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>
      {/* Soft Pastel Mint Rug */}
      <mesh position={[0, 0.015, 0.45]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.95, 28]} />
        <meshStandardMaterial color="#D3F9D8" roughness={0.95} />
      </mesh>
      <ToonMesh
        geometry={<boxGeometry args={[12, 0.32, 0.42]} />}
        color={EXPLAINER_TOKENS.worlds.interior.ceilingWood}
        position={[0, 4.9, -1.6]}
        outlineScale={[1.01, 1.08, 1.08]}
      />

      {/* Wall Clock + Sunny Living Room Window */}
      <WallClock3D position={[-1.24, 3.65, -2.26]} minutes={clockMinutes} radius={0.36} />
      <group position={[0.28, 3.05, -2.28]}>
        <ToonMesh geometry={<boxGeometry args={[1.56, 1.18, 0.1]} />} color="#7A4B26" outlineScale={1.04} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.4, 1.02]} />
          <meshBasicMaterial color="#CBEBF9" />
        </mesh>
        <mesh position={[0, 0, 0.062]}>
          <boxGeometry args={[0.06, 1.04, 0.02]} />
          <meshBasicMaterial color="#7A4B26" />
        </mesh>
        <mesh position={[0, 0, 0.062]}>
          <boxGeometry args={[1.42, 0.06, 0.02]} />
          <meshBasicMaterial color="#7A4B26" />
        </mesh>
      </group>

      {/* Cozy Teal Family Sofa behind actors */}
      <group position={[0, 0, -1.35]}>
        {/* Sofa Base */}
        <ToonMesh geometry={<boxGeometry args={[2.9, 0.56, 1.05]} />} color="#20A39E" position={[0, 0.28, 0]} outlineScale={1.025} />
        {/* Sofa Backrest */}
        <ToonMesh geometry={<boxGeometry args={[2.9, 0.84, 0.26]} />} color="#178B87" position={[0, 0.84, -0.4]} outlineScale={1.03} />
        {/* Left & Right Armrests */}
        <ToonMesh geometry={<boxGeometry args={[0.26, 0.68, 1.05]} />} color="#178B87" position={[-1.42, 0.54, 0]} outlineScale={1.04} />
        <ToonMesh geometry={<boxGeometry args={[0.26, 0.68, 1.05]} />} color="#178B87" position={[1.42, 0.54, 0]} outlineScale={1.04} />
        {/* Mustard & Coral Throw Pillows */}
        <ToonMesh geometry={<boxGeometry args={[0.42, 0.36, 0.16]} />} color="#FFD43B" position={[-0.95, 0.74, -0.14]} rotation={[0, 0.18, 0.14]} outlineScale={1.06} />
        <ToonMesh geometry={<boxGeometry args={[0.42, 0.36, 0.16]} />} color="#FF8787" position={[0.96, 0.74, -0.14]} rotation={[0, -0.2, -0.12]} outlineScale={1.06} />
      </group>

      {/* HERO CENTER COFFEE TABLE WITH GIANT READABLE SMARTPHONE / BLOCKS / WI-FI ROUTER! */}
      <group position={[0, 0, -0.12]}>
        {/* Wooden Coffee Table */}
        <ToonMesh geometry={<boxGeometry args={[1.64, 0.1, 0.76]} />} color="#D99B5E" position={[0, 0.58, 0]} outlineScale={1.03} />
        <ToonMesh geometry={<boxGeometry args={[0.09, 0.56, 0.09]} />} color="#A66D38" position={[-0.68, 0.28, -0.26]} outlineScale={1.08} />
        <ToonMesh geometry={<boxGeometry args={[0.09, 0.56, 0.09]} />} color="#A66D38" position={[0.68, 0.28, -0.26]} outlineScale={1.08} />
        <ToonMesh geometry={<boxGeometry args={[0.09, 0.56, 0.09]} />} color="#A66D38" position={[-0.68, 0.28, 0.26]} outlineScale={1.08} />
        <ToonMesh geometry={<boxGeometry args={[0.09, 0.56, 0.09]} />} color="#A66D38" position={[0.68, 0.28, 0.26]} outlineScale={1.08} />

        {/* MODE A/B/C/E: HERO SMARTPHONE / MINI TABLET ON TABLE STAND (Super clear focal prop!) */}
        {!isBlocks && (
          <group
            position={[0, 1.02 + (isGlowing ? Math.sin(frame * 0.12) * 0.03 : 0), 0.02]}
            rotation={[-0.12, Math.sin(frame * 0.05) * 0.08, 0]}
          >
            <ToonMesh geometry={<boxGeometry args={[0.56, 0.84, 0.07]} />} color="#1E293B" outlineScale={1.05} />
            <mesh position={[0, 0, 0.04]}>
              <planeGeometry args={[0.48, 0.72]} />
              <meshBasicMaterial map={screenTex} />
            </mesh>
            {/* Floating neon short-video sparkle stars when glowing! */}
            {isGlowing &&
              [
                [-0.4, 0.32, 0.08, '#FF6B9D'],
                [0.42, 0.26, 0.1, '#FFE066'],
                [0.02, 0.56, 0.06, '#74C0FC'],
              ].map(([sx, sy, sz, col], si) => (
                <mesh
                  key={si}
                  position={[sx as number, (sy as number) + Math.sin(frame * 0.2 + si * 2) * 0.06, sz as number]}
                  scale={0.78 + Math.sin(frame * 0.24 + si) * 0.25}
                >
                  <octahedronGeometry args={[0.065, 0]} />
                  <meshBasicMaterial color={col as string} />
                </mesh>
              ))}
          </group>
        )}

        {/* MODE D: COLORFUL WOODEN TOY BLOCKS TOWER + ART PAPER (Physical Bridge!) */}
        {isBlocks && (
          <group position={[0, 0.64, 0.04]}>
            <ToonMesh geometry={<boxGeometry args={[0.3, 0.22, 0.28]} />} color="#FF6B6B" position={[-0.22, 0.11, 0]} outlineScale={1.06} />
            <ToonMesh geometry={<boxGeometry args={[0.3, 0.22, 0.28]} />} color="#339AF0" position={[0.16, 0.11, 0.02]} outlineScale={1.06} />
            <ToonMesh geometry={<boxGeometry args={[0.28, 0.22, 0.26]} />} color="#FFD43B" position={[-0.02, 0.33, 0]} rotation={[0, 0.16, 0]} outlineScale={1.06} />
            <ToonMesh
              geometry={<coneGeometry args={[0.2, 0.28, 4]} />}
              color="#51CF66"
              position={[-0.02, 0.58 + Math.abs(Math.sin(frame * 0.12)) * 0.05, 0]}
              rotation={[0, Math.PI / 4, 0]}
              outlineScale={1.08}
            />
            {/* Happy green/gold sparkles around toy tower */}
            {[
              [-0.44, 0.45, 0.1],
              [0.44, 0.52, 0.1],
              [0.0, 0.85, 0.1],
            ].map(([sx, sy, sz], si) => (
              <mesh key={si} position={[sx, sy, sz]} scale={0.75 + Math.sin(frame * 0.18 + si * 2) * 0.25}>
                <octahedronGeometry args={[0.055, 0]} />
                <meshBasicMaterial color={si % 2 === 0 ? '#6DF2B8' : '#FFE066'} />
              </mesh>
            ))}
          </group>
        )}

        {/* WI-FI ROUTER WITH BLINKING RED LIGHT ON RIGHT SIDE OF TABLE FOR BAPAK TWIST! */}
        {isWifiTwist && (
          <group position={[0.56, 0.68, 0.06]}>
            <ToonMesh geometry={<boxGeometry args={[0.32, 0.1, 0.22]} />} color="#F1F5F9" outlineScale={1.08} />
            <ToonMesh geometry={<cylinderGeometry args={[0.018, 0.018, 0.26, 8]} />} color="#334155" position={[-0.1, 0.16, -0.04]} rotation={[0, 0, 0.16]} outlineScale={1.15} />
            <ToonMesh geometry={<cylinderGeometry args={[0.018, 0.018, 0.26, 8]} />} color="#334155" position={[0.1, 0.16, -0.04]} rotation={[0, 0, -0.16]} outlineScale={1.15} />
            <mesh position={[0, 0.01, 0.116]}>
              <sphereGeometry args={[0.032, 10, 10]} />
              <meshBasicMaterial color={Math.floor(frame / 6) % 2 === 0 ? '#FF2E2E' : '#7F1D1D'} />
            </mesh>
          </group>
        )}

        {/* Comic Red Tantrum Zig-Zag Sparks Floating Above Table When Snatched Off! */}
        {showTantrumSparks &&
          [-0.48, 0.0, 0.48].map((tx, ti) => (
            <mesh
              key={ti}
              position={[tx, 1.72 + Math.sin(frame * 0.35 + ti * 2.1) * 0.08, 0.14]}
              rotation={[0, 0, Math.sin(frame * 0.4 + ti) * 0.35]}
            >
              <octahedronGeometry args={[0.08, 0]} />
              <meshBasicMaterial color={ti === 1 ? '#FF3B30' : '#FF922B'} />
            </mesh>
          ))}
      </group>
    </group>
  );
};

/** Set 2 Episode 12: SHOWSTOPPER X-RAY DOPAMINE ROLLERCOASTER vs SMOOTH LANDING RUNWAY! */
export const DopamineXray12Set3D: React.FC<{
  frame: number;
  hudMode?: 'dopamineSpike' | 'dopamineCrash' | 'childBrainShock' | 'smoothRunway';
  progress?: number;
}> = ({ frame, hudMode = 'dopamineCrash', progress = 0.85 }) => {
  const bpTex = useMemo(() => getBlueprintGridTexture(), []);
  const hudTex = useMemo(() => createDopamineHudTexture(hudMode), [hudMode]);

  const isSmooth = hudMode === 'smoothRunway';
  const isSpike = hudMode === 'dopamineSpike';
  const gaugeState: 'spike' | 'crash' | 'smooth' = isSmooth ? 'smooth' : isSpike ? 'spike' : 'crash';
  const meterLabelTex = useMemo(() => createDopamineMeterLabelTexture(gaugeState), [gaugeState]);

  const p = Math.max(0.05, Math.min(1, progress));
  const meterFill = isSpike
    ? 0.55 + p * 0.42
    : isSmooth
      ? 0.72 - p * 0.24
      : Math.max(0.14, 0.92 - p * 0.78);
  const meterColor = isSpike ? '#DA77F2' : isSmooth ? '#45E0A8' : '#FF4D4F';

  // Track pillars (6 columns across the right X-Ray box!)
  // Rollercoaster climbs steeply then CRASHES vertically! Smooth Runway glides gently downward!
  const trackHeights = isSmooth
    ? [0.68, 0.58, 0.48, 0.38, 0.28, 0.18]
    : [0.36, 0.62, 0.84, 0.88, 0.16, 0.12];

  // Animated glowing cart sliding along the 6 track nodes
  const cartT = isSpike ? 0.15 + p * 0.45 : isSmooth ? p : 0.45 + p * 0.52;
  const idxF = Math.min(4.99, Math.max(0, cartT * 5));
  const i0 = Math.floor(idxF);
  const frac = idxF - i0;
  const xs = [-0.52, -0.31, -0.1, 0.11, 0.32, 0.53];
  const cartX = xs[i0] + (xs[i0 + 1] - xs[i0]) * frac;
  const cartH = trackHeights[i0] + (trackHeights[i0 + 1] - trackHeights[i0]) * frac;
  const cartY = -0.46 + cartH + 0.11;
  const cartTilt = Math.atan2(trackHeights[i0 + 1] - trackHeights[i0], 0.21) * 0.75;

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

      {/* Back Orbiting Neural / Dopamine Sparkle Particles (z = -1.65 behind HUD!) */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const ang = frame * 0.036 + (i * Math.PI) / 3;
        return (
          <mesh key={i} position={[Math.cos(ang) * 2.15, 1.95 + Math.sin(ang * 1.4) * 0.55, -1.65]}>
            <octahedronGeometry args={[0.075, 0]} />
            <meshBasicMaterial color={isSmooth ? '#6DF2B8' : isSpike ? '#F3D9FA' : '#FF8787'} />
          </mesh>
        );
      })}

      {/* Overhead 3D Dopamine X-Ray HUD Plaque (scale 0.86) */}
      <group position={[0, 3.12, -0.55]} scale={0.86}>
        <ToonMesh geometry={<boxGeometry args={[2.56, 1.04, 0.09]} />} color="#14182B" outlineScale={1.03} />
        <mesh position={[0, 0, 0.052]}>
          <planeGeometry args={[2.46, 0.96]} />
          <meshBasicMaterial map={hudTex} />
        </mesh>
      </group>

      {/* LEFT SIDE (x = -0.78): CRISP RECESSED 3D DOPAMINE LEVEL BOX (Zero Z-fighting!) */}
      <group position={[-0.78, 1.56, 0.06]} scale={0.8}>
        <ToonMesh geometry={<boxGeometry args={[0.84, 1.14, 0.24]} />} color="#334155" outlineScale={1.04} />
        <ToonMesh geometry={<boxGeometry args={[0.68, 0.98, 0.08]} />} color="#0F172A" position={[0, 0, 0.11]} outlineScale={1.02} />
        <ToonMesh
          geometry={<boxGeometry args={[0.56, Math.max(0.14, meterFill * 0.88), 0.1]} />}
          color={meterColor}
          position={[0, -0.44 + Math.max(0.14, meterFill * 0.88) / 2, 0.18]}
          outlineScale={1.05}
        />
        <mesh position={[0, -0.82, 0.16]}>
          <planeGeometry args={[0.92, 0.46]} />
          <meshBasicMaterial map={meterLabelTex} />
        </mesh>
      </group>

      {/* RIGHT/CENTER HERO (x = +0.42): 3D DOPAMINE ROLLERCOASTER DROP vs SMOOTH LANDING RUNWAY! */}
      <group position={[0.42, 1.56, 0.08]} scale={0.84}>
        <ToonMesh geometry={<boxGeometry args={[1.58, 1.26, 0.24]} />} color="#1E293B" outlineScale={1.03} />
        <ToonMesh geometry={<boxGeometry args={[1.42, 1.08, 0.08]} />} color="#0F172A" position={[0, 0, 0.1]} outlineScale={1.02} />

        {/* 6 Track Pillars forming Steep Rollercoaster Crash OR Gentle Green Landing Runway! */}
        {xs.map((px, pi) => {
          const h = trackHeights[pi];
          const col = isSmooth
            ? '#45E0A8'
            : pi <= 3
              ? '#DA77F2'
              : '#FF4D4F';
          return (
            <group key={pi}>
              <ToonMesh
                geometry={<boxGeometry args={[0.14, h, 0.12]} />}
                color={col}
                position={[px, -0.46 + h / 2, 0.18]}
                outlineScale={1.06}
              />
              {/* Runway approach blinking lights or rollercoaster peak spark! */}
              <mesh position={[px, -0.46 + h + 0.04, 0.25]}>
                <sphereGeometry args={[0.036, 10, 10]} />
                <meshBasicMaterial
                  color={
                    isSmooth
                      ? Math.floor(frame / 5 + pi) % 2 === 0
                        ? '#A5F3FC'
                        : '#6DF2B8'
                      : pi === 3
                        ? '#FFE066'
                        : pi >= 4
                          ? '#FF3B30'
                          : '#F3D9FA'
                  }
                />
              </mesh>
            </group>
          );
        })}

        {/* Animated 3D Dopamine Cart / Plane Glider riding the curve! */}
        <group position={[cartX, cartY, 0.24]} rotation={[0, 0, cartTilt]}>
          <ToonMesh
            geometry={<boxGeometry args={[0.24, 0.14, 0.14]} />}
            color={isSmooth ? '#FFE066' : isSpike ? '#FFE066' : '#FF595E'}
            outlineScale={1.1}
          />
          <mesh position={[0, 0.1, 0.02]}>
            <sphereGeometry args={[0.06, 10, 10]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/** Set 3 Episode 12: Studio Cerah Perbandingan 2 Kartu 3D (terangkat rapi di y=2.52!). */
export const GadgetCompare12Set3D: React.FC<{
  frame: number;
  mode?: 'abruptVsRunway' | 'countdownAndBridge';
}> = ({ frame, mode = 'abruptVsRunway' }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const leftTex = useMemo(
    () => createGadgetCardTexture(mode === 'abruptVsRunway' ? 'abruptOff' : 'countdownControl'),
    [mode],
  );
  const rightTex = useMemo(
    () => createGadgetCardTexture(mode === 'abruptVsRunway' ? 'smoothRunway' : 'physicalBridge'),
    [mode],
  );

  const buntingCols = ['#12B886', '#FFD43B', '#339AF0', '#FF6B6B', '#AE3EC9'];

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

/** Set 4 Episode 12: Papan Tulis Putih Signature (terangkat rapi di y=2.54 bebas halangan!). */
export const WhiteboardGadget12Set3D: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const boardTex = useMemo(
    () => createWhiteboardGadget12Texture(Math.floor(localFrame / 2) * 2),
    [Math.floor(localFrame / 2)],
  );
  const buntingCols = ['#12B886', '#FFD43B', '#339AF0', '#FF922B', '#AE3EC9'];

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
