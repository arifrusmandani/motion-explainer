import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { WallClock3D } from './DioramaProps3D';
import {
  createCheckoutPhoneTexture,
  createCourierBoxLabelTexture,
  createReceiptPedestalTexture,
  createScalePanTagTexture,
  createWhiteboardOngkirTexture,
  createZeroPriceHaloTexture,
} from './ep06Textures';
import { ToonMesh } from './ExplainerStickman3D';
import { getBatikGoldTexture, getBlueprintGridTexture, getPlasterWallTexture, getWoodFloorTexture } from './toonMaterials';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Set 1 Episode 6: Ruang Tamu Belanja Online (Meja Penuh Paket Kardus + Smartphone Checkout 3D Melayang!). */
export const LivingSofaShopSet3D: React.FC<{
  frame: number;
  clockMinutes?: number;
  parcelCount?: number;
  phoneMode?: 'none' | 'needMore' | 'unlockedFree' | 'overnight24h' | 'bapakTools';
  phoneCentered?: boolean;
  progress?: number;
}> = ({
  frame,
  clockMinutes = 1140,
  parcelCount = 4,
  phoneMode = 'needMore',
  phoneCentered = false,
  progress = 0.6,
}) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const batikTex = useMemo(() => getBatikGoldTexture(), []);

  const phoneTex = useMemo(
    () => (phoneMode !== 'none' ? createCheckoutPhoneTexture(phoneMode, progress) : null),
    [phoneMode, Math.round(progress * 16)],
  );

  const boxLabels = useMemo(
    () => [
      createCourierBoxLabelTexture('SABUN MUKA'),
      createCourierBoxLabelTexture('GELAS LUCU'),
      createCourierBoxLabelTexture('CASING HP'),
      createCourierBoxLabelTexture('SNACK ACAK'),
      createCourierBoxLabelTexture('OBENG BAPAK'),
    ],
    [],
  );

  const parcelPositions: Array<[number, number, number, number, number]> = [
    [-0.44, 0.94, 0.08, 0.08, 0],
    [0.42, 0.94, 0.08, -0.1, 1],
    [-0.02, 0.94, 0.22, 0.04, 2],
    [-0.22, 1.38, 0.12, -0.06, 3],
    [0.24, 1.38, 0.12, 0.12, 4],
  ];

  return (
    <group>
      {/* Warm Daylight Living Room */}
      <mesh position={[0, 2.5, -2.4]} receiveShadow>
        <planeGeometry args={[12, 5.5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      <mesh position={[-4.6, 2.5, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      <mesh position={[4.6, 2.5, 0.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 7.5]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>
      <ToonMesh
        geometry={<boxGeometry args={[12, 0.32, 0.4]} />}
        color={EXPLAINER_TOKENS.worlds.interior.ceilingWood}
        position={[0, 4.9, -1.6]}
        outlineScale={[1.01, 1.08, 1.08]}
      />

      {/* Wall Clock + Window */}
      <WallClock3D position={[-1.15, 3.65, -2.32]} minutes={clockMinutes} radius={0.38} />
      <group position={[1.2, 2.75, -2.32]}>
        <ToonMesh geometry={<boxGeometry args={[1.22, 1.38, 0.1]} />} color="#6B3F1E" outlineScale={1.05} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.06, 1.22]} />
          <meshBasicMaterial color="#CBE7F8" />
        </mesh>
      </group>

      {/* Cozy Teal Sofa in Back */}
      <group position={[0, 0, -1.55]}>
        <ToonMesh geometry={<boxGeometry args={[2.65, 0.54, 0.92]} />} color="#2E8B78" position={[0, 0.35, 0]} outlineScale={1.04} />
        <ToonMesh geometry={<boxGeometry args={[2.65, 0.72, 0.28]} />} color="#267766" position={[0, 0.88, -0.34]} outlineScale={1.04} />
        <ToonMesh geometry={<boxGeometry args={[0.26, 0.65, 0.92]} />} color="#267766" position={[-1.24, 0.55, 0]} outlineScale={1.05} />
        <ToonMesh geometry={<boxGeometry args={[0.26, 0.65, 0.92]} />} color="#267766" position={[1.24, 0.55, 0]} outlineScale={1.05} />
      </group>

      {/* Coffee Table with Batik Runner */}
      <group position={[0, 0, 0.12]}>
        <ToonMesh geometry={<boxGeometry args={[1.76, 0.12, 0.96]} />} color="#6F4121" position={[0, 0.66, 0]} outlineScale={[1.03, 1.15, 1.04]} />
        <mesh position={[0, 0.728, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.6, 0.82]} />
          <meshStandardMaterial map={batikTex} roughness={0.85} />
        </mesh>
        {[
          [-0.76, 0.33, -0.36],
          [0.76, 0.33, -0.36],
          [-0.76, 0.33, 0.36],
          [0.76, 0.33, 0.36],
        ].map(([lx, ly, lz], i) => (
          <ToonMesh key={i} geometry={<boxGeometry args={[0.1, 0.66, 0.1]} />} color="#583017" position={[lx, ly, lz]} outlineScale={[1.2, 1.03, 1.2]} />
        ))}
      </group>

      {/* Stacked Brown E-Commerce Courier Boxes on Coffee Table! */}
      {parcelPositions.slice(0, parcelCount).map(([bx, by, bz, rotY, lIdx], i) => {
        const dropOffset =
          parcelCount >= 4 && i >= 3
            ? interpolate(frame, [(i - 3) * 10, (i - 3) * 10 + 14], [1.4, 0], {
                easing: Easing.bounce,
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : 0;
        return (
          <group key={i} position={[bx, by + dropOffset, bz]} rotation={[0, rotY, 0]}>
            <ToonMesh geometry={<boxGeometry args={[0.56, 0.42, 0.48]} />} color="#C99B63" outlineScale={1.06} />
            <mesh position={[0, 0, 0.246]}>
              <planeGeometry args={[0.5, 0.34]} />
              <meshBasicMaterial map={boxLabels[lIdx]} />
            </mesh>
          </group>
        );
      })}

      {/* Giant Floating 3D Smartphone Checkout Screen! */}
      {phoneTex && (
        <group
          position={phoneCentered ? [0, 2.08, 0.55] : [0.0, 2.38, -0.25]}
          rotation={[0, phoneCentered ? Math.sin(frame * 0.05) * 0.07 : 0, 0]}
          scale={phoneCentered ? [1.12, 1.12, 1.12] : [0.85, 0.85, 0.85]}
        >
          <ToonMesh geometry={<boxGeometry args={[1.22, 2.08, 0.12]} />} color="#242731" outlineScale={1.04} />
          <mesh position={[0, 0, 0.068]}>
            <planeGeometry args={[1.1, 1.94]} />
            <meshBasicMaterial map={phoneTex} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/** Set 2 Episode 6: Giant 3D Tilting Brass Balance Scale (Rp 12k Coin vs +Rp 45k Extra Boxes SLAM!). */
export const GiantScaleBalanceSet3D: React.FC<{
  frame: number;
  tipAtFrame?: number;
}> = ({ frame, tipAtFrame = 42 }) => {
  const gridTex = useMemo(() => getBlueprintGridTexture(), []);
  const tagLeft = useMemo(() => createScalePanTagTexture('coin12k'), []);
  const tagRight = useMemo(() => createScalePanTagTexture('extra45k'), []);

  // Underdamped heavy tilt when the 3 extra boxes slam onto the right pan!
  let beamAngle = 0.08;
  if (frame >= tipAtFrame) {
    const dt = (frame - tipAtFrame) / 30;
    const settle = -0.34;
    beamAngle = settle + Math.exp(-dt * 3.4) * Math.cos(dt * 14) * 0.36;
  }

  const box1Y = interpolate(frame, [tipAtFrame - 20, tipAtFrame - 6], [2.4, 0.22], {
    easing: Easing.bounce,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const box2Y = interpolate(frame, [tipAtFrame - 10, tipAtFrame + 4], [2.6, 0.58], {
    easing: Easing.bounce,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const box3Y = interpolate(frame, [tipAtFrame, tipAtFrame + 14], [2.8, 0.94], {
    easing: Easing.bounce,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <group>
      <mesh position={[0, 2.2, -2.8]}>
        <planeGeometry args={[14, 14]} />
        <meshBasicMaterial map={gridTex} />
      </mesh>

      <group position={[0, 0.25, -0.35]}>
        {/* Brass Pedestal Base & Pillar */}
        <ToonMesh geometry={<cylinderGeometry args={[0.55, 0.72, 0.24, 24]} />} color="#D4A438" position={[0, 0.12, 0]} outlineScale={1.05} />
        <ToonMesh geometry={<cylinderGeometry args={[0.1, 0.14, 2.35, 16]} />} color="#E8AD4E" position={[0, 1.32, 0]} outlineScale={1.08} />
        <ToonMesh geometry={<sphereGeometry args={[0.19, 18, 16]} />} color="#F4C95D" position={[0, 2.52, 0]} outlineScale={1.1} />

        {/* Pivoting Balance Beam! */}
        <group position={[0, 2.48, 0]} rotation={[0, 0, beamAngle]}>
          <ToonMesh geometry={<boxGeometry args={[2.05, 0.12, 0.14]} />} color="#E8AD4E" outlineScale={1.05} />

          {/* LEFT PAN (Tiny Shiny Rp 12k Coin — rises HIGH!) */}
          <group position={[-0.92, -0.1, 0]} rotation={[0, 0, -beamAngle]}>
            <mesh position={[0, -0.45, 0]}>
              <cylinderGeometry args={[0.025, 0.025, 0.9, 8]} />
              <meshBasicMaterial color="#F4C95D" />
            </mesh>
            <ToonMesh geometry={<cylinderGeometry args={[0.42, 0.34, 0.1, 20]} />} color="#D4A438" position={[0, -0.92, 0]} outlineScale={1.08} />
            {/* Tiny Spinning Gold Coin */}
            <ToonMesh
              geometry={<cylinderGeometry args={[0.17, 0.17, 0.05, 20]} />}
              color="#FFE84A"
              position={[0, -0.7, 0]}
              rotation={[Math.PI / 2, frame * 0.12, 0]}
              outlineScale={1.14}
            />
            {/* Label Tag Below Left Pan */}
            <group position={[0, -1.32, 0.18]}>
              <mesh>
                <planeGeometry args={[1.05, 0.42]} />
                <meshBasicMaterial map={tagLeft} />
              </mesh>
              <mesh position={[0, 0, -0.01]}>
                <boxGeometry args={[1.08, 0.45, 0.01]} />
                <meshBasicMaterial color={INK} />
              </mesh>
            </group>
          </group>

          {/* RIGHT PAN (3 Heavy Extra Boxes +Rp 45k — SLAMS DOWN!) */}
          <group position={[0.92, -0.1, 0]} rotation={[0, 0, -beamAngle]}>
            <mesh position={[0, -0.45, 0]}>
              <cylinderGeometry args={[0.025, 0.025, 0.9, 8]} />
              <meshBasicMaterial color="#F4C95D" />
            </mesh>
            <ToonMesh geometry={<cylinderGeometry args={[0.48, 0.38, 0.1, 20]} />} color="#D4A438" position={[0, -0.92, 0]} outlineScale={1.08} />

            {/* 3 Tumbling Impulsive Extra Boxes */}
            <ToonMesh geometry={<boxGeometry args={[0.46, 0.34, 0.42]} />} color="#E0433E" position={[0, -0.92 + box1Y, 0]} outlineScale={1.08} />
            <ToonMesh geometry={<boxGeometry args={[0.42, 0.34, 0.4]} />} color="#EB7A28" position={[0.03, -0.92 + box2Y, 0]} rotation={[0, 0.15, 0]} outlineScale={1.08} />
            <ToonMesh geometry={<boxGeometry args={[0.38, 0.32, 0.38]} />} color="#D43A6A" position={[-0.03, -0.92 + box3Y, 0]} rotation={[0, -0.2, 0]} outlineScale={1.08} />

            {/* Label Tag Below Right Pan */}
            <group position={[0, -1.32, 0.18]}>
              <mesh>
                <planeGeometry args={[1.05, 0.42]} />
                <meshBasicMaterial map={tagRight} />
              </mesh>
              <mesh position={[0, 0, -0.01]}>
                <boxGeometry args={[1.08, 0.45, 0.01]} />
                <meshBasicMaterial color={INK} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};

/** Set 3 Episode 6: Giant 3D Rolling Shopping Cart Catching Falling Impulsive Items Under "Rp 0 GRATIS!" Halo! */
export const CartTunnelSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gridTex = useMemo(() => getBlueprintGridTexture(), []);
  const haloTex = useMemo(() => createZeroPriceHaloTexture(), []);

  const cartBob = Math.sin(frame * 0.22) * 0.04;
  const wheelSpin = frame * 0.28;

  return (
    <group>
      <mesh position={[0, 2.2, -2.8]}>
        <planeGeometry args={[14, 14]} />
        <meshBasicMaterial map={gridTex} />
      </mesh>

      {/* Glowing Gold "Rp 0 GRATIS! — ZERO-PRICE EFFECT" Floating Banner Overhead */}
      <group
        position={[0, 3.12 + Math.sin(frame * 0.12) * 0.06, -0.25]}
        rotation={[0, Math.sin(frame * 0.06) * 0.08, 0]}
      >
        <mesh>
          <planeGeometry args={[2.1, 0.8]} />
          <meshBasicMaterial map={haloTex} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, -0.01]}>
          <boxGeometry args={[2.14, 0.84, 0.01]} />
          <meshBasicMaterial color={INK} />
        </mesh>
      </group>

      {/* Giant 3D Metallic Shopping Cart on Tracks! */}
      <group position={[0, 0.55 + cartBob, -0.25]} rotation={[0, 0.18, 0]}>
        {/* Cart Basket */}
        <ToonMesh geometry={<boxGeometry args={[1.45, 0.85, 0.92]} />} color="#DCE7F0" position={[0, 0.82, 0]} outlineScale={1.04} />
        {/* Red Plastic Handle Bar */}
        <ToonMesh geometry={<cylinderGeometry args={[0.055, 0.055, 0.96, 12]} />} color="#CA2C26" position={[-0.86, 1.32, 0]} rotation={[Math.PI / 2, 0, 0]} outlineScale={1.15} />
        {/* Lower Chassis & 4 Spinning Wheels */}
        <ToonMesh geometry={<boxGeometry args={[1.38, 0.1, 0.84]} />} color="#7A8C9E" position={[0, 0.28, 0]} outlineScale={1.06} />
        {[
          [-0.52, 0.12, 0.36],
          [0.52, 0.12, 0.36],
          [-0.52, 0.12, -0.36],
          [0.52, 0.12, -0.36],
        ].map(([wx, wy, wz], i) => (
          <ToonMesh
            key={i}
            geometry={<cylinderGeometry args={[0.14, 0.14, 0.08, 16]} />}
            color="#222026"
            position={[wx, wy, wz]}
            rotation={[Math.PI / 2, 0, wheelSpin]}
            outlineScale={1.14}
          />
        ))}

        {/* Impulsive Items Already Piled Inside Cart */}
        <ToonMesh geometry={<boxGeometry args={[0.38, 0.42, 0.38]} />} color="#E8AD4E" position={[-0.36, 1.28, 0.05]} rotation={[0, 0.25, 0.1]} outlineScale={1.08} />
        <ToonMesh geometry={<cylinderGeometry args={[0.16, 0.14, 0.36, 14]} />} color="#3CC6D6" position={[0.1, 1.32, -0.1]} outlineScale={1.1} />
        <ToonMesh geometry={<boxGeometry args={[0.34, 0.38, 0.32]} />} color="#E66482" position={[0.42, 1.25, 0.12]} rotation={[0, -0.3, -0.08]} outlineScale={1.08} />
      </group>

      {/* 3 Colorful Impulsive Items Arcing Through 3D Space into the Cart! */}
      {[
        { color: '#FF6B35', startX: -1.35, phase: 0.0 },
        { color: '#6CE6F5', startX: 1.35, phase: 0.33 },
        { color: '#F4C95D', startX: -0.95, phase: 0.66 },
      ].map((item, i) => {
        const t = (frame * 0.024 + item.phase) % 1;
        const ix = item.startX * (1 - t);
        const iy = 2.65 - t * 1.1 + Math.sin(t * Math.PI) * 0.52;
        return (
          <ToonMesh
            key={i}
            geometry={i === 1 ? <cylinderGeometry args={[0.15, 0.15, 0.32, 14]} /> : <boxGeometry args={[0.3, 0.3, 0.3]} />}
            color={item.color}
            position={[ix, iy, -0.18]}
            rotation={[frame * 0.08, frame * 0.11, i]}
            outlineScale={1.12}
          />
        );
      })}
    </group>
  );
};

/** Set 4 Episode 6: 3D Side-by-Side Receipt Pedestal Math Comparison (Rp 40rb HEMAT vs Rp 73rb TEKOR!). */
export const MathCompareSet3D: React.FC<{
  frame: number;
  stampProg: number;
}> = ({ frame, stampProg }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const leftTex = useMemo(() => createReceiptPedestalTexture('payShipping', stampProg), [Math.round(stampProg * 15)]);
  const rightTex = useMemo(() => createReceiptPedestalTexture('chaseFree', stampProg), [Math.round(stampProg * 15)]);

  return (
    <group>
      <mesh position={[0, 2.5, -2.6]} receiveShadow>
        <planeGeometry args={[12, 5.5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 7.5]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>
      {[-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].map((fx, i) => (
        <ToonMesh
          key={i}
          geometry={<coneGeometry args={[0.2, 0.32, 3]} />}
          color={EXPLAINER_TOKENS.diegeticUI.bubbles[i % 5]}
          position={[fx, 4.2, -1.9]}
          rotation={[0, 0, Math.PI]}
          outlineScale={1.1}
        />
      ))}

      {/* LEFT RECEIPT: BAYAR ONGKIR (Rp 40rb — HEMAT!) */}
      <group
        position={[-0.7, 2.25 + Math.sin(frame * 0.1) * 0.04, -0.3]}
        rotation={[0, 0.14, 0]}
      >
        <ToonMesh geometry={<boxGeometry args={[1.22, 1.74, 0.12]} />} color="#EFFBF3" outlineScale={1.04} />
        <mesh position={[0, 0, 0.068]}>
          <planeGeometry args={[1.14, 1.66]} />
          <meshBasicMaterial map={leftTex} />
        </mesh>
      </group>

      {/* RIGHT RECEIPT: KEJAR GRATIS (Rp 73rb — TEKOR!) */}
      <group
        position={[0.7, 2.25 - Math.sin(frame * 0.1) * 0.04, -0.3]}
        rotation={[0, -0.14, 0]}
      >
        <ToonMesh geometry={<boxGeometry args={[1.22, 1.74, 0.12]} />} color="#FFF1F0" outlineScale={1.04} />
        <mesh position={[0, 0, 0.068]}>
          <planeGeometry args={[1.14, 1.66]} />
          <meshBasicMaterial map={rightTex} />
        </mesh>
      </group>
    </group>
  );
};

/** Set 5 Episode 6: Signature Whiteboard Penutup ("TRIK ANTI JEBAKAN ONGKIR") + Checkmark + 10 Pop Bubbles! */
export const WhiteboardOngkirSet3D: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const boardTex = useMemo(() => createWhiteboardOngkirTexture(localFrame), [localFrame]);

  return (
    <group>
      <mesh position={[0, 2.5, -2.5]} receiveShadow>
        <planeGeometry args={[12, 5.5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 7.5]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>
      {[-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].map((fx, i) => (
        <ToonMesh
          key={i}
          geometry={<coneGeometry args={[0.2, 0.32, 3]} />}
          color={EXPLAINER_TOKENS.diegeticUI.bubbles[i % 5]}
          position={[fx, 4.25, -2.15]}
          rotation={[0, 0, Math.PI]}
          outlineScale={1.1}
        />
      ))}
      <group position={[0, 4.18, -1.25]}>
        <mesh position={[0, 0.38, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.76, 8]} />
          <meshBasicMaterial color={INK} />
        </mesh>
        <ToonMesh geometry={<sphereGeometry args={[0.14, 16, 14]} />} color="#FFE99A" outlineScale={1.12} />
      </group>
      <group position={[0, 2.52, -2.35]}>
        <ToonMesh
          geometry={<boxGeometry args={[2.54, 1.92, 0.14]} />}
          color={EXPLAINER_TOKENS.worlds.interior.whiteboardFrame}
          outlineScale={[1.03, 1.04, 1.1]}
        />
        <mesh position={[0, 0, 0.078]}>
          <planeGeometry args={[2.36, 1.76]} />
          <meshBasicMaterial map={boardTex} />
        </mesh>
        <ToonMesh
          geometry={<boxGeometry args={[1.6, 0.08, 0.16]} />}
          color="#582D1E"
          position={[0, -0.98, 0.08]}
          outlineScale={1.08}
        />
        <ToonMesh
          geometry={<cylinderGeometry args={[0.032, 0.032, 0.24, 10]} />}
          color="#2F8A5B"
          position={[-0.3, -0.91, 0.11]}
          rotation={[0, 0, Math.PI / 2]}
          outlineScale={1.16}
        />
      </group>
    </group>
  );
};
