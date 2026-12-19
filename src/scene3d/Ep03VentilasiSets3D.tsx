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
  createBlueprintVentTexture,
  createRosterVentTexture,
  createThermometerStandTexture,
  createWhiteboardVentTexture,
} from './ep03Textures';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Hero Prop Termometer Ruang Raksasa Berdiri (Anchor Loop S01 & S18!). */
export const HeroThermometerStand3D: React.FC<{
  position: [number, number, number];
  tempC: number;
  alertHot: boolean;
  stampProgress?: number;
  scale?: number;
}> = ({ position, tempC, alertHot, stampProgress = 0, scale = 1 }) => {
  const tex = useMemo(
    () =>
      createThermometerStandTexture(
        tempC,
        alertHot ? 'PENGAP!' : 'ADEM!',
        alertHot,
        stampProgress,
      ),
    [Math.round(tempC), alertHot, Math.round(stampProgress * 20)],
  );

  return (
    <group position={position} rotation={[-0.05, 0.24, 0]} scale={[scale, scale, scale]}>
      <ToonMesh geometry={<boxGeometry args={[0.88, 1.48, 0.16]} />} color="#EFE8D8" outlineScale={[1.05, 1.03, 1.12]} />
      <mesh position={[0, 0, 0.086]}>
        <planeGeometry args={[0.84, 1.44]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** Exhaust Fan 3D menempel di dinding atas menyedot udara panas keluar! */
export const WallExhaustFan3D: React.FC<{ position: [number, number, number]; frame: number }> = ({
  position,
  frame,
}) => {
  const spin = frame * 0.65;
  return (
    <group position={position}>
      <ToonMesh geometry={<boxGeometry args={[0.85, 0.85, 0.16]} />} color="#E6E1D6" outlineScale={1.06} />
      <mesh position={[0, 0, 0.085]}>
        <circleGeometry args={[0.34, 24]} />
        <meshBasicMaterial color="#252129" />
      </mesh>
      <group position={[0, 0, 0.095]} rotation={[0, 0, spin]}>
        {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((a, i) => (
          <group key={i} rotation={[0, 0, a]}>
            <mesh position={[0, 0.16, 0]}>
              <boxGeometry args={[0.10, 0.28, 0.02]} />
              <meshBasicMaterial color="#6CE6F5" />
            </mesh>
          </group>
        ))}
        <mesh>
          <circleGeometry args={[0.07, 14]} />
          <meshBasicMaterial color="#2FA36B" />
        </mesh>
      </group>
    </group>
  );
};

/** Set 1 Episode 3: Ruang Tamu Rumah Tipe 36 (Pengap vs Ventilasi Silang Adem!). */
export const LivingRoom36Set3D: React.FC<{
  frame: number;
  roomTemp: number;
  alertHot: boolean;
  clockMinutes?: number;
  rearDoorOpen?: boolean;
  cabinetBlocked?: boolean;
  showRosterAndExhaust?: boolean;
  showHeroThermometer?: boolean;
  showCoolBreeze?: boolean;
  showTrappedHeat?: boolean;
}> = ({
  frame,
  roomTemp,
  alertHot,
  clockMinutes = 780,
  rearDoorOpen = false,
  cabinetBlocked = true,
  showRosterAndExhaust = false,
  showHeroThermometer = true,
  showCoolBreeze = false,
  showTrappedHeat = true,
}) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const batikTex = useMemo(() => getBatikGoldTexture(), []);
  const rosterTex = useMemo(() => createRosterVentTexture(), []);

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

      {/* Analog Wall Clock */}
      <WallClock3D position={[-1.12, 3.65, -2.32]} minutes={clockMinutes} radius={0.39} />

      {/* Upper Roster Breeze Blocks + Exhaust Fan (when solution active!) */}
      {showRosterAndExhaust && (
        <>
          <group position={[0.35, 3.85, -2.32]}>
            <ToonMesh geometry={<boxGeometry args={[1.65, 0.48, 0.08]} />} color="#D7CFC0" outlineScale={1.05} />
            <mesh position={[0, 0, 0.046]}>
              <planeGeometry args={[1.58, 0.44]} />
              <meshBasicMaterial map={rosterTex} />
            </mesh>
          </group>
          <WallExhaustFan3D position={[1.75, 3.62, -2.28]} frame={frame} />
        </>
      )}

      {/* Large Front-Style Open Window on Left-Center Wall */}
      <group position={[-1.08, 2.25, -2.32]}>
        <ToonMesh geometry={<boxGeometry args={[1.18, 1.48, 0.1]} />} color="#6B3F1E" outlineScale={1.05} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.02, 1.32]} />
          <meshBasicMaterial color="#BFE0F7" />
        </mesh>
        {/* Swung-open window shutter leaf */}
        <ToonMesh
          geometry={<boxGeometry args={[0.52, 1.32, 0.06]} />}
          color="#369A82"
          position={[-0.74, 0, 0.25]}
          rotation={[0, 0.55, 0]}
          outlineScale={1.07}
        />
      </group>

      {/* Rear Door on Right-Center Wall (Closed vs Wide Open letting light & breeze in!) */}
      <group position={[0.72, 1.32, -2.32]}>
        {/* Door frame */}
        <ToonMesh geometry={<boxGeometry args={[1.12, 2.55, 0.1]} />} color="#5D361C" outlineScale={1.04} />
        {rearDoorOpen ? (
          <>
            {/* Bright garden sky visible through open back door! */}
            <mesh position={[0, 0, 0.056]}>
              <planeGeometry args={[0.96, 2.38]} />
              <meshBasicMaterial color="#CBE7F8" />
            </mesh>
            <mesh position={[0, -0.78, 0.06]}>
              <planeGeometry args={[0.96, 0.78]} />
              <meshBasicMaterial color="#5ABC25" />
            </mesh>
            {/* Swung open door panel */}
            <ToonMesh
              geometry={<boxGeometry args={[0.94, 2.38, 0.07]} />}
              color="#7A4928"
              position={[0.78, 0, 0.42]}
              rotation={[0, -0.95, 0]}
              outlineScale={1.04}
            />
          </>
        ) : (
          /* Slammed shut wooden door blocking rear airflow */
          <ToonMesh geometry={<boxGeometry args={[0.96, 2.4, 0.08]} />} color="#7A4928" position={[0, 0, 0.04]} outlineScale={1.04} />
        )}
      </group>

      {/* Giant Wooden Wardrobe: Blocking center path vs Slid neatly to far right wall! */}
      <group position={[cabinetBlocked ? 0.15 : 2.15, 1.15, cabinetBlocked ? -1.45 : -1.75]}>
        <ToonMesh geometry={<boxGeometry args={[1.18, 2.28, 0.65]} />} color="#6E4223" outlineScale={1.04} />
        <mesh position={[-0.08, 0, 0.34]}>
          <boxGeometry args={[0.04, 0.32, 0.04]} />
          <meshBasicMaterial color="#E5BD3A" />
        </mesh>
        <mesh position={[0.08, 0, 0.34]}>
          <boxGeometry args={[0.04, 0.32, 0.04]} />
          <meshBasicMaterial color="#E5BD3A" />
        </mesh>
      </group>

      {/* Potted Green Plant (adds tropical Indonesian home warmth!) */}
      <group position={[1.42, 0, -0.65]}>
        <ToonMesh geometry={<cylinderGeometry args={[0.24, 0.18, 0.42, 16]} />} color="#A94B36" position={[0, 0.21, 0]} outlineScale={1.09} />
        <ToonMesh geometry={<sphereGeometry args={[0.34, 16, 16]} />} color="#459E36" position={[0, 0.65, 0]} outlineScale={1.08} />
        <ToonMesh geometry={<sphereGeometry args={[0.26, 14, 14]} />} color="#5ABC25" position={[0.16, 0.82, 0.08]} outlineScale={1.09} />
      </group>

      {/* Left Gold Batik Table + Hero Standing Thermometer */}
      <group position={[-1.08, 0, 0.45]}>
        <ToonMesh geometry={<boxGeometry args={[1.08, 0.88, 0.86]} />} color="#744928" position={[0, 0.44, 0]} outlineScale={1.05} />
        <mesh position={[0, 0.52, 0.436]}>
          <planeGeometry args={[1.05, 0.72]} />
          <meshStandardMaterial map={batikTex} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.886, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.05, 0.83]} />
          <meshStandardMaterial map={batikTex} roughness={0.85} />
        </mesh>
        {showHeroThermometer && (
          <HeroThermometerStand3D position={[0.06, 1.64, 0.08]} tempC={roomTemp} alertHot={alertHot} />
        )}
      </group>

      {/* Foreground Red & Blue Chairs */}
      <group position={[-1.25, 0, 1.85]} rotation={[0, 0.28, 0]}>
        <ToonMesh geometry={<boxGeometry args={[0.62, 0.52, 0.08]} />} color={EXPLAINER_TOKENS.worlds.interior.chairRed} position={[0, 0.95, -0.24]} outlineScale={1.08} />
        <ToonMesh geometry={<boxGeometry args={[0.62, 0.08, 0.56]} />} color={EXPLAINER_TOKENS.worlds.interior.chairRed} position={[0, 0.55, 0]} outlineScale={1.08} />
      </group>
      <group position={[1.22, 0, 1.85]} rotation={[0, -0.28, 0]}>
        <ToonMesh geometry={<boxGeometry args={[0.62, 0.52, 0.08]} />} color={EXPLAINER_TOKENS.worlds.interior.chairBlue} position={[0, 0.95, -0.24]} outlineScale={1.08} />
        <ToonMesh geometry={<boxGeometry args={[0.62, 0.08, 0.56]} />} color={EXPLAINER_TOKENS.worlds.interior.chairBlue} position={[0, 0.55, 0]} outlineScale={1.08} />
      </group>

      {/* Animated Trapped Heat Swirls (when pengap!) */}
      {showTrappedHeat &&
        [-0.45, 0.25, 0.85].map((hx, i) => {
          const cyc = (frame * 0.035 + i * 0.33) % 1;
          return (
            <mesh key={i} position={[hx + Math.sin(frame * 0.14 + i) * 0.14, 2.3 + cyc * 1.15, -0.5]}>
              <sphereGeometry args={[0.14 + cyc * 0.06, 14, 14]} />
              <meshBasicMaterial
                color={i % 2 === 0 ? '#FF5E3A' : '#FFA63D'}
                transparent
                opacity={Math.sin(cyc * Math.PI) * 0.5}
              />
            </mesh>
          );
        })}

      {/* Animated Sweeping Cool Breeze Ribbons (when cross-ventilation active!) */}
      {showCoolBreeze &&
        [1.85, 2.35, 2.85].map((by, i) => {
          const cyc = (frame * 0.045 + i * 0.33) % 1;
          const bx = -1.6 + cyc * 3.2;
          return (
            <mesh key={i} position={[bx, by + Math.sin(frame * 0.15 + i) * 0.08, -0.8]}>
              <boxGeometry args={[0.68, 0.08, 0.03]} />
              <meshBasicMaterial color="#6CE6F5" transparent opacity={Math.sin(cyc * Math.PI) * 0.78} />
            </mesh>
          );
        })}
    </group>
  );
};

/** Set 2 Episode 3: Close-Up Termometer Ruang + Stempel "ANGIN MENTOK!" (S06/S07). */
export const ThermometerCloseSet3D: React.FC<{
  tempC: number;
  alertHot: boolean;
  stampProgress: number;
  frame: number;
}> = ({ tempC, alertHot, stampProgress, frame }) => {
  const plaster = useMemo(() => getPlasterWallTexture(), []);
  return (
    <group>
      <mesh position={[0, 2.2, -2.0]}>
        <planeGeometry args={[9, 6]} />
        <meshStandardMaterial map={plaster} roughness={0.95} />
      </mesh>
      <HeroThermometerStand3D
        position={[0, 2.18, -0.65]}
        tempC={tempC}
        alertHot={alertHot}
        stampProgress={stampProgress}
        scale={1.36}
      />
      {/* Heat shimmer orbs rising around thermometer when hot */}
      {alertHot &&
        [-0.65, 0.65].map((sx, idx) => {
          const cyc = (frame * 0.05 + idx * 0.5) % 1;
          return (
            <mesh key={idx} position={[sx, 1.5 + cyc * 1.4, -0.4]}>
              <sphereGeometry args={[0.12, 12, 12]} />
              <meshBasicMaterial color="#FF6347" transparent opacity={Math.sin(cyc * Math.PI) * 0.55} />
            </mesh>
          );
        })}
    </group>
  );
};

/** Set 3 Episode 3: Mode Blueprint X-Ray Sirkulasi Udara Rumah Tipe 36 (Act 4: S09–S12). */
export const BlueprintVentSet3D: React.FC<{
  mode: 'intro' | 'deadEnd' | 'crossVent' | 'stackEffect';
  progress: number;
  frame: number;
}> = ({ mode, progress, frame }) => {
  const bgTex = useMemo(() => getBlueprintGridTexture(), []);
  const diagTex = useMemo(
    () => createBlueprintVentTexture(mode, progress),
    [mode, Math.round(progress * 40)],
  );
  const fanSpin = mode === 'deadEnd' ? 0 : frame * 0.55;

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
      {/* 3D Miniature Exhaust Fan accent on bottom-right */}
      <group position={[1.15, 0.62, -0.35]} rotation={[0, -0.3, 0]}>
        <ToonMesh
          geometry={<boxGeometry args={[0.68, 0.68, 0.25]} />}
          color={mode === 'deadEnd' ? '#D43A3A' : '#2FA36B'}
          outlineScale={1.07}
        />
        <group position={[0, 0, 0.14]} rotation={[0, 0, fanSpin]}>
          <mesh>
            <boxGeometry args={[0.42, 0.08, 0.02]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[0.42, 0.08, 0.02]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/** Set 4 Episode 3: Signature Papan Tulis Trik Rumah Tipe 36 Adem (Shot 15). */
export const WhiteboardVentSet3D: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const wbTex = useMemo(() => createWhiteboardVentTexture(localFrame), [localFrame]);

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
