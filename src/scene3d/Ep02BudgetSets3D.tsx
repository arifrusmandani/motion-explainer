import React, { useMemo } from 'react';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { ToonMesh } from './ExplainerStickman3D';
import { WallClock3D } from './DioramaProps3D';
import {
  getBatikGoldTexture,
  getBlueprintGridTexture,
  getPlasterWallTexture,
  getWoodFloorTexture,
} from './toonMaterials';
import {
  createBlueprintFinanceTexture,
  createBudgetLedgerTexture,
  createJarLabelTexture,
  createPhoneFinanceTexture,
  createReceiptStripTexture,
  createSalaryEnvelopeTexture,
  createWhiteboardBudgetTexture,
} from './ep02Textures';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Hero Prop Amplop Gaji Berdiri (Anchor Loop S01 & S20!). */
export const HeroSalaryEnvelope3D: React.FC<{
  position: [number, number, number];
  subtitle?: string;
  amount?: string;
  alertRed?: boolean;
  scale?: number;
}> = ({ position, subtitle = 'GAJI BULANAN', amount = 'Rp 5.000.000', alertRed = false, scale = 1 }) => {
  const tex = useMemo(
    () => createSalaryEnvelopeTexture(subtitle, amount, alertRed),
    [subtitle, amount, alertRed],
  );
  return (
    <group position={position} rotation={[-0.05, 0.24, 0]} scale={[scale, scale, scale]}>
      <ToonMesh geometry={<boxGeometry args={[0.92, 1.42, 0.16]} />} color="#E6D2A2" outlineScale={[1.05, 1.03, 1.12]} />
      <mesh position={[0, 0, 0.085]}>
        <planeGeometry args={[0.88, 1.38]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** 3 Toples Pos Keuangan 3D (Solusi Act 5: WAJIB 50% / TABUNGAN 20% / JAJAN 30%). */
export const ThreeBudgetJars3D: React.FC<{
  position: [number, number, number];
  frame: number;
  dropCoins?: boolean;
}> = ({ position, frame, dropCoins = false }) => {
  const jars = [
    { x: -0.78, title: 'WAJIB', pct: '50%', color: '#1C4E94', bg: '#1C4E94' },
    { x: 0.0, title: 'TABUNG', pct: '20%', color: '#2FA36B', bg: '#217D50' },
    { x: 0.78, title: 'JAJAN', pct: '30%', color: '#C6A53A', bg: '#B28416' },
  ];

  return (
    <group position={position} scale={[0.82, 0.82, 0.82]}>
      {jars.map((j, idx) => {
        const lblTex = useMemo(() => createJarLabelTexture(j.title, j.pct, j.bg), [j.title, j.pct, j.bg]);
        const coinY = 0.95 - (((frame * 0.05 + idx * 0.33) % 1) * 0.65);
        return (
          <group key={j.title} position={[j.x, 0, 0]}>
            {/* Jar body */}
            <ToonMesh
              geometry={<cylinderGeometry args={[0.30, 0.30, 0.72, 20]} />}
              color={j.color}
              position={[0, 0.36, 0]}
              outlineScale={1.07}
            />
            {/* Metal lid */}
            <ToonMesh
              geometry={<cylinderGeometry args={[0.32, 0.32, 0.10, 20]} />}
              color="#DDD4C4"
              position={[0, 0.76, 0]}
              outlineScale={1.08}
            />
            {/* Front diegetic label */}
            <mesh position={[0, 0.36, 0.31]}>
              <planeGeometry args={[0.52, 0.40]} />
              <meshBasicMaterial map={lblTex} />
            </mesh>
            {/* Optional animated falling gold coin */}
            {dropCoins && (
              <ToonMesh
                geometry={<cylinderGeometry args={[0.10, 0.10, 0.03, 16]} />}
                color="#F4C430"
                position={[0, coinY, 0.05]}
                rotation={[Math.PI / 2, frame * 0.18 + idx, 0]}
                outlineScale={1.15}
              />
            )}
          </group>
        );
      })}
    </group>
  );
};

/** Set 1 Episode 2: Ruang Makan & Meja Anggaran Rumah Tangga. */
export const BudgetTableSet3D: React.FC<{
  frame: number;
  clockMinutes?: number;
  showHeroEnvelope?: boolean;
  envelopeAlert?: boolean;
  envelopeAmount?: string;
  receiptStackCount?: number;
  showThreeJars?: boolean;
  dropCoins?: boolean;
  showWaterDrips?: boolean;
  showTablePhoneMode?: 'none' | 'notif' | 'midnightPromo';
}> = ({
  frame,
  clockMinutes = 540,
  showHeroEnvelope = true,
  envelopeAlert = false,
  envelopeAmount = 'Rp 5.000.000',
  receiptStackCount = 0,
  showThreeJars = false,
  dropCoins = false,
  showWaterDrips = false,
  showTablePhoneMode = 'none',
}) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const batikTex = useMemo(() => getBatikGoldTexture(), []);
  const receiptTex1 = useMemo(
    () =>
      createReceiptStripTexture('STRUK RECEH', [
        'ES KOPI    22.000',
        'ONGKIR     15.000',
        'GORENGAN   12.000',
        'MINIMARKET 35.000',
        'FLASH SALE 29.000',
        'TOTAL: BOCOR!!',
      ]),
    [],
  );
  const tablePhoneTex = useMemo(
    () =>
      showTablePhoneMode !== 'none'
        ? createPhoneFinanceTexture(
            showTablePhoneMode,
            185000,
            0,
            Math.floor(frame / 8) % 2 === 0,
          )
        : null,
    [showTablePhoneMode, Math.floor(frame / 8) % 2 === 0],
  );

  return (
    <group>
      {/* Back & Side Walls */}
      <mesh position={[0, 2.5, -2.4]} receiveShadow>
        <planeGeometry args={[11, 5.4]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      <mesh position={[-4.5, 2.5, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.4]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[11, 7]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>
      <ToonMesh
        geometry={<boxGeometry args={[11, 0.32, 0.4]} />}
        color={EXPLAINER_TOKENS.worlds.interior.ceilingWood}
        position={[0, 4.9, -1.6]}
        outlineScale={[1.01, 1.08, 1.08]}
      />

      {/* Analog Wall Clock & Framed Landscape */}
      <WallClock3D position={[-0.95, 3.65, -2.32]} minutes={clockMinutes} radius={0.41} />
      <group position={[0.85, 3.35, -2.34]}>
        <ToonMesh geometry={<boxGeometry args={[1.25, 0.82, 0.06]} />} color="#6B3F1E" outlineScale={1.06} />
        <mesh position={[0, 0.14, 0.036]}>
          <planeGeometry args={[1.1, 0.38]} />
          <meshBasicMaterial color="#B7CFE6" />
        </mesh>
        <mesh position={[0, -0.18, 0.036]}>
          <planeGeometry args={[1.1, 0.26]} />
          <meshBasicMaterial color="#46964B" />
        </mesh>
        <mesh position={[-0.22, -0.02, 0.04]}>
          <planeGeometry args={[0.16, 0.16]} />
          <meshBasicMaterial color="#B42423" />
        </mesh>
      </group>

      {/* Main Dining / Budget Table with Gold Batik Cloth */}
      <group position={[0, 0, 0.38]}>
        <ToonMesh
          geometry={<boxGeometry args={[2.85, 0.92, 1.08]} />}
          color="#744928"
          position={[0, 0.46, 0]}
          outlineScale={[1.03, 1.05, 1.05]}
        />
        <mesh position={[0, 0.52, 0.546]}>
          <planeGeometry args={[2.82, 0.78]} />
          <meshStandardMaterial map={batikTex} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.926, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.82, 1.04]} />
          <meshStandardMaterial map={batikTex} roughness={0.85} />
        </mesh>

        {/* Hero Salary Envelope standing on left of table */}
        {showHeroEnvelope && (
          <HeroSalaryEnvelope3D
            position={[-0.92, 1.62, 0.12]}
            subtitle={envelopeAlert ? 'SISA GAJI' : 'GAJI BULANAN'}
            amount={envelopeAmount}
            alertRed={envelopeAlert}
          />
        )}

        {/* Stacked Micro-Spending Receipts */}
        {receiptStackCount > 0 &&
          Array.from({ length: Math.min(receiptStackCount, 5) }).map((_, i) => (
            <group
              key={i}
              position={[0.22 + (i - 2) * 0.24, 1.24 + (i % 2) * 0.08, 0.15 - i * 0.05]}
              rotation={[-0.12, -0.15 + i * 0.08, (i - 2) * 0.07]}
            >
              <mesh>
                <planeGeometry args={[0.42, 0.68]} />
                <meshBasicMaterial map={receiptTex1} />
              </mesh>
            </group>
          ))}

        {/* Animated Water Leak Drops ("bocor lewat lubang-lubang kecil") */}
        {showWaterDrips &&
          [-0.45, 0.05, 0.55].map((dx, i) => {
            const cyc = (frame * 0.06 + i * 0.33) % 1;
            const py = 1.9 - cyc * 1.1;
            return (
              <ToonMesh
                key={i}
                geometry={<sphereGeometry args={[0.075, 12, 12]} />}
                color="#4AC5E0"
                scale={[0.8, 1.35, 0.8]}
                position={[dx, py, 0.35]}
                outlineScale={1.15}
              />
            );
          })}

        {/* 3 Budget Jars (Act 5 Solution!) */}
        {showThreeJars && <ThreeBudgetJars3D position={[0.12, 0.93, 0.05]} frame={frame} dropCoins={dropCoins} />}

        {/* Optional Vibrating Smartphone on Table */}
        {tablePhoneTex && (
          <group
            position={[
              0.52 + (showTablePhoneMode === 'midnightPromo' ? Math.sin(frame * 1.8) * 0.025 : 0),
              1.48,
              0.22,
            ]}
            rotation={[-0.1, -0.22, 0]}
          >
            <ToonMesh geometry={<boxGeometry args={[0.56, 0.98, 0.08]} />} color="#1F1B24" outlineScale={1.08} />
            <mesh position={[0, 0, 0.044]}>
              <planeGeometry args={[0.52, 0.94]} />
              <meshBasicMaterial map={tablePhoneTex} />
            </mesh>
          </group>
        )}
      </group>

      {/* Signature Red & Blue Chairs in Foreground Corners */}
      <group position={[-1.25, 0, 1.92]} rotation={[0, 0.28, 0]}>
        <ToonMesh geometry={<boxGeometry args={[0.62, 0.52, 0.08]} />} color={EXPLAINER_TOKENS.worlds.interior.chairRed} position={[0, 0.95, -0.24]} outlineScale={1.08} />
        <ToonMesh geometry={<boxGeometry args={[0.62, 0.08, 0.56]} />} color={EXPLAINER_TOKENS.worlds.interior.chairRed} position={[0, 0.55, 0]} outlineScale={1.08} />
      </group>
      <group position={[1.22, 0, 1.92]} rotation={[0, -0.28, 0]}>
        <ToonMesh geometry={<boxGeometry args={[0.62, 0.52, 0.08]} />} color={EXPLAINER_TOKENS.worlds.interior.chairBlue} position={[0, 0.95, -0.24]} outlineScale={1.08} />
        <ToonMesh geometry={<boxGeometry args={[0.62, 0.08, 0.56]} />} color={EXPLAINER_TOKENS.worlds.interior.chairBlue} position={[0, 0.55, 0]} outlineScale={1.08} />
      </group>
    </group>
  );
};

/** Set 2 Episode 2: Close-Up Buku Kas Rumah Tangga (S02b). */
export const BudgetLedgerCloseSet3D: React.FC<{ progress: number }> = ({ progress }) => {
  const plaster = useMemo(() => getPlasterWallTexture(), []);
  const ledgerTex = useMemo(() => createBudgetLedgerTexture(progress), [Math.round(progress * 25)]);
  return (
    <group>
      <mesh position={[0, 2.2, -2.0]}>
        <planeGeometry args={[9, 6]} />
        <meshStandardMaterial map={plaster} roughness={0.95} />
      </mesh>
      <group position={[0, 2.2, -0.75]} rotation={[-0.04, 0, 0]}>
        <ToonMesh geometry={<boxGeometry args={[1.65, 1.96, 0.1]} />} color="#F2EBD9" outlineScale={1.04} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.6, 1.92]} />
          <meshBasicMaterial map={ledgerTex} />
        </mesh>
      </group>
    </group>
  );
};

/** Set 3 Episode 2: Close-Up Smartphone Belanja / M-Banking Saldo Kering + Stempel BOCOR HALUS! */
export const PhoneFinanceCloseSet3D: React.FC<{
  mode: 'notif' | 'coffee' | 'flashsale' | 'mbanking' | 'safeBalance' | 'midnightPromo';
  balanceRupiah: number;
  stampProgress: number;
  frame: number;
}> = ({ mode, balanceRupiah, stampProgress, frame }) => {
  const plaster = useMemo(() => getPlasterWallTexture(), []);
  const blinkOn = Math.floor(frame / 8) % 2 === 0;
  const phoneTex = useMemo(
    () => createPhoneFinanceTexture(mode, balanceRupiah, stampProgress, blinkOn),
    [mode, Math.round(balanceRupiah / 25000), Math.round(stampProgress * 20), blinkOn],
  );
  const shakeX = mode === 'notif' || mode === 'midnightPromo' ? Math.sin(frame * 2.2) * 0.02 : 0;

  return (
    <group>
      <mesh position={[0, 2.2, -2.0]}>
        <planeGeometry args={[9, 6]} />
        <meshStandardMaterial map={plaster} roughness={0.95} />
      </mesh>
      <group position={[shakeX, 2.2, -0.65]} rotation={[0, Math.sin(frame * 0.04) * 0.08, 0]}>
        <ToonMesh geometry={<boxGeometry args={[1.22, 2.15, 0.14]} />} color="#1F1B24" outlineScale={1.04} />
        <mesh position={[0, 0, 0.075]}>
          <planeGeometry args={[1.18, 2.1]} />
          <meshBasicMaterial map={phoneTex} />
        </mesh>
      </group>
    </group>
  );
};

/** Set 4 Episode 2: Mode Blueprint X-Ray Keuangan (Act 4: S11–S14). */
export const BlueprintFinanceSet3D: React.FC<{
  mode: 'intro' | 'psychology' | 'math' | 'compare';
  progress: number;
  frame: number;
}> = ({ mode, progress, frame }) => {
  const bgTex = useMemo(() => getBlueprintGridTexture(), []);
  const diagTex = useMemo(
    () => createBlueprintFinanceTexture(mode, progress),
    [mode, Math.round(progress * 40)],
  );

  return (
    <group>
      <mesh position={[0, 2.2, -2.6]}>
        <planeGeometry args={[12, 8]} />
        <meshBasicMaterial map={bgTex} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 8]} />
        <meshBasicMaterial color="#153257" />
      </mesh>
      <group position={[0, 2.55, -1.65]}>
        <ToonMesh geometry={<boxGeometry args={[2.55, 2.95, 0.1]} />} color="#E8F2FF" outlineScale={1.03} />
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[2.46, 2.86]} />
          <meshBasicMaterial map={diagTex} />
        </mesh>
      </group>
      {/* Floating spinning gold coin prop on bottom-right */}
      <ToonMesh
        geometry={<cylinderGeometry args={[0.32, 0.32, 0.08, 22]} />}
        color="#E8AD4E"
        position={[1.12, 0.62, -0.35]}
        rotation={[Math.PI / 2, frame * 0.06, 0]}
        outlineScale={1.08}
      />
    </group>
  );
};

/** Set 5 Episode 2: Signature Papan Tulis Trik 3 Pos Anti Bocor Halus (Shot 17). */
export const WhiteboardBudgetSet3D: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const wbTex = useMemo(() => createWhiteboardBudgetTexture(localFrame), [localFrame]);

  return (
    <group>
      <mesh position={[0, 2.5, -2.2]} receiveShadow>
        <planeGeometry args={[10, 5.6]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0, 0.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>
      <mesh position={[0, 4.15, -1.7]}>
        <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
        <meshBasicMaterial color={INK} />
      </mesh>
      <ToonMesh geometry={<sphereGeometry args={[0.13, 16, 16]} />} color="#FFF8D8" position={[0, 3.68, -1.7]} outlineScale={1.12} />
      {[-1.5, -1.1, -0.7, 0.7, 1.1, 1.5].map((fx, i) => {
        const colors = ['#B42423', '#E8C52E', '#229CAC', '#1C4E94'];
        return (
          <mesh key={i} position={[fx, 3.92, -2.14]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.15, 0.28, 3]} />
            <meshBasicMaterial color={colors[i % colors.length]} />
          </mesh>
        );
      })}
      <group position={[0, 2.38, -2.08]}>
        <ToonMesh geometry={<boxGeometry args={[2.9, 2.06, 0.1]} />} color="#582D1E" outlineScale={1.03} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[2.84, 2.0]} />
          <meshBasicMaterial map={wbTex} />
        </mesh>
      </group>
    </group>
  );
};
