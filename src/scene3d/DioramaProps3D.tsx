import React, { useMemo } from 'react';
import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { ToonMesh } from './ExplainerStickman3D';
import {
  createAcFrontTexture,
  createAcRemoteTexture,
  createBlueprintDiagramTexture,
  createPlnMeterTexture,
  createWallClockTexture,
  createWhiteboardTipsTexture,
  getBatikGoldTexture,
  getBlueprintGridTexture,
  getExteriorConcreteTexture,
  getPlasterWallTexture,
  getWoodFloorTexture,
} from './toonMaterials';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Unit AC Dinding 3D + LED live (16°C / 25°C) + animasi hembusan angin dingin. */
export const WallAcUnit3D: React.FC<{
  position: [number, number, number];
  tempC: number;
  alertHot?: boolean;
  frame: number;
  showBreeze?: boolean;
  vibrate?: boolean;
}> = ({ position, tempC, alertHot = false, frame, showBreeze = true, vibrate = false }) => {
  const blinkOn = Math.floor(frame / 10) % 2 === 0;
  const frontTex = useMemo(
    () => createAcFrontTexture(tempC, alertHot, blinkOn),
    [tempC, alertHot, blinkOn],
  );
  const vibX = vibrate ? Math.sin(frame * 2.1) * 0.015 : 0;
  const vibY = vibrate ? Math.cos(frame * 2.7) * 0.01 : 0;

  return (
    <group position={[position[0] + vibX, position[1] + vibY, position[2]]}>
      <ToonMesh
        geometry={<boxGeometry args={[2.05, 0.62, 0.52]} />}
        color="#EDEAE2"
        outlineScale={[1.03, 1.07, 1.07]}
      />
      <mesh position={[0, 0, 0.265]}>
        <planeGeometry args={[2.0, 0.58]} />
        <meshBasicMaterial map={frontTex} />
      </mesh>
      {/* Louver vent flap */}
      <ToonMesh
        geometry={<boxGeometry args={[1.72, 0.06, 0.16]} />}
        color="#CFC8BA"
        position={[0, -0.24, 0.26]}
        rotation={[0.45 + Math.sin(frame * 0.08) * 0.12, 0, 0]}
        outlineScale={1.1}
      />

      {/* Animated cool airflow wavy streaks */}
      {showBreeze &&
        [-0.55, 0, 0.55].map((bx, i) => {
          const cycle = ((frame * 0.045 + i * 0.33) % 1);
          const py = -0.36 - cycle * 1.15;
          const pz = 0.28 + cycle * 0.45;
          const op = Math.sin(cycle * Math.PI) * 0.68;
          return (
            <mesh key={i} position={[bx, py, pz]} rotation={[0.35, 0, 0]}>
              <boxGeometry args={[0.07, 0.42, 0.02]} />
              <meshBasicMaterial color="#7CE8FA" transparent opacity={op} />
            </mesh>
          );
        })}
    </group>
  );
};

/** Remote AC Raksasa Berdiri di Meja Depan (Hero Prop untuk Loop Match-Frame S01 & S17!). */
export const HeroAcRemoteStand3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  tempC: number;
  pressingDown?: boolean;
  scale?: number;
}> = ({ position, rotationY = 0.22, tempC, pressingDown = false, scale = 1 }) => {
  const tex = useMemo(
    () => createAcRemoteTexture(tempC, pressingDown, tempC >= 24),
    [tempC, pressingDown],
  );
  return (
    <group position={position} rotation={[-0.08, rotationY, 0]} scale={[scale, scale, scale]}>
      <ToonMesh
        geometry={<boxGeometry args={[0.72, 1.56, 0.18]} />}
        color="#E5DFD3"
        outlineScale={[1.05, 1.03, 1.12]}
      />
      <mesh position={[0, 0, 0.095]}>
        <planeGeometry args={[0.68, 1.52]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** Jam Dinding Analog 3D dengan jarum berputar halus/cepat. */
export const WallClock3D: React.FC<{
  position: [number, number, number];
  minutes: number;
  radius?: number;
}> = ({ position, minutes, radius = 0.42 }) => {
  const tex = useMemo(() => createWallClockTexture(minutes), [Math.round(minutes)]);
  return (
    <group position={position}>
      <ToonMesh
        geometry={<cylinderGeometry args={[radius, radius, 0.1, 28]} />}
        color="#2D7D6D"
        rotation={[Math.PI / 2, 0, 0]}
        outlineScale={1.06}
      />
      <mesh position={[0, 0, 0.056]}>
        <circleGeometry args={[radius * 0.96, 28]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** Kipas Angin Berdiri 40W (Shot 13–15: solusi hemat 30%!). */
export const StandingFan3D: React.FC<{
  position: [number, number, number];
  frame: number;
  spinning?: boolean;
}> = ({ position, frame, spinning = true }) => {
  const bladeRot = spinning ? frame * 0.48 : 0;
  const oscY = spinning ? Math.sin(frame * 0.055) * 0.32 : 0;
  return (
    <group position={position}>
      {/* Base & Pole */}
      <ToonMesh
        geometry={<cylinderGeometry args={[0.32, 0.36, 0.08, 20]} />}
        color="#2B6E8C"
        position={[0, 0.04, 0]}
        outlineScale={1.08}
      />
      <ToonMesh
        geometry={<cylinderGeometry args={[0.045, 0.055, 1.28, 12]} />}
        color="#DCD6CA"
        position={[0, 0.7, 0]}
        outlineScale={[1.35, 1.01, 1.35]}
      />
      {/* Oscillating Head */}
      <group position={[0, 1.38, 0]} rotation={[0, oscY, 0]}>
        <ToonMesh
          geometry={<torusGeometry args={[0.38, 0.032, 10, 26]} />}
          color="#2B6E8C"
          outlineScale={1.08}
        />
        {/* 3 Spinning Fan Blades */}
        <group position={[0, 0, 0.02]} rotation={[0, 0, bladeRot]}>
          {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, i) => (
            <group key={i} rotation={[0, 0, ang]}>
              <ToonMesh
                geometry={<boxGeometry args={[0.13, 0.31, 0.025]} />}
                color="#3CC6D6"
                position={[0, 0.16, 0]}
                outlineScale={1.12}
              />
            </group>
          ))}
          <ToonMesh
            geometry={<cylinderGeometry args={[0.075, 0.075, 0.08, 14]} />}
            color="#E8C52E"
            rotation={[Math.PI / 2, 0, 0]}
            outlineScale={1.14}
          />
        </group>
      </group>
    </group>
  );
};

/** Meteran Listrik PLN 3D menempel di dinding plester. */
export const PlnMeterBox3D: React.FC<{
  position: [number, number, number];
  kwh: number;
  isAlarm: boolean;
  frame: number;
  stampProgress?: number;
  scale?: number;
}> = ({ position, kwh, isAlarm, frame, stampProgress = 0, scale = 1 }) => {
  const blinkOn = Math.floor(frame / 7) % 2 === 0;
  const tex = useMemo(
    () => createPlnMeterTexture(kwh, isAlarm, blinkOn, stampProgress),
    [Math.round(kwh * 10), isAlarm, blinkOn, Math.round(stampProgress * 20)],
  );
  return (
    <group position={position} scale={[scale, scale, scale]}>
      <ToonMesh
        geometry={<boxGeometry args={[1.05, 1.48, 0.28]} />}
        color="#DDD6C9"
        outlineScale={[1.05, 1.04, 1.1]}
      />
      <mesh position={[0, 0, 0.145]}>
        <planeGeometry args={[1.0, 1.43]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      {/* Top electrical conduit pipe */}
      <ToonMesh
        geometry={<cylinderGeometry args={[0.05, 0.05, 1.4, 12]} />}
        color="#66605C"
        position={[0, 1.4, -0.02]}
        outlineScale={[1.3, 1.01, 1.3]}
      />
    </group>
  );
};

/** Set 1: Kamar Tidur / Ruang Rumah Hangat (Balai-Desa DNA: plester krem + wainscot toska + lantai kayu + batik). */
export const BedroomDioramaSet3D: React.FC<{
  frame: number;
  acTemp: number;
  acAlertHot?: boolean;
  acVibrate?: boolean;
  clockMinutes?: number;
  showHeroRemote?: boolean;
  heroRemoteTemp?: number;
  heroRemotePressing?: boolean;
  showStandingFan?: boolean;
  showPlnMeterOnWall?: boolean;
  meterKwh?: number;
  meterAlarm?: boolean;
  showRoomMeterThermometer?: boolean;
}> = ({
  frame,
  acTemp,
  acAlertHot = false,
  acVibrate = false,
  clockMinutes = 790,
  showHeroRemote = true,
  heroRemoteTemp = 16,
  heroRemotePressing = false,
  showStandingFan = false,
  showPlnMeterOnWall = false,
  meterKwh = 84.5,
  meterAlarm = false,
}) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const batikTex = useMemo(() => getBatikGoldTexture(), []);

  return (
    <group>
      {/* Back Wall (Plaster + Teal Wainscot) */}
      <mesh position={[0, 2.5, -2.4]} receiveShadow>
        <planeGeometry args={[11, 5.4]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      {/* Side Left Wall */}
      <mesh position={[-4.5, 2.5, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.4]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      {/* Wooden Plank Floor */}
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[11, 7]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>
      {/* Wooden Ceiling Beam */}
      <ToonMesh
        geometry={<boxGeometry args={[11, 0.32, 0.4]} />}
        color={EXPLAINER_TOKENS.worlds.interior.ceilingWood}
        position={[0, 4.9, -1.6]}
        outlineScale={[1.01, 1.08, 1.08]}
      />

      {/* Wall AC Unit */}
      <WallAcUnit3D
        position={[0.35, 3.55, -2.1]}
        tempC={acTemp}
        alertHot={acAlertHot}
        vibrate={acVibrate}
        frame={frame}
      />

      {/* Analog Wall Clock */}
      <WallClock3D position={[-1.18, 3.62, -2.32]} minutes={clockMinutes} radius={0.39} />

      {/* Framed Minimalist Landscape Painting (EXACT Balai Desa vibe!) */}
      <group position={[-1.18, 2.62, -2.34]}>
        <ToonMesh geometry={<boxGeometry args={[0.98, 0.64, 0.06]} />} color="#6B3F1E" outlineScale={1.06} />
        <mesh position={[0, 0.11, 0.036]}>
          <planeGeometry args={[0.84, 0.30]} />
          <meshBasicMaterial color="#B7CFE6" />
        </mesh>
        <mesh position={[0, -0.14, 0.036]}>
          <planeGeometry args={[0.84, 0.22]} />
          <meshBasicMaterial color="#46964B" />
        </mesh>
        {/* Little red house silhouette */}
        <mesh position={[-0.18, -0.02, 0.04]}>
          <planeGeometry args={[0.14, 0.14]} />
          <meshBasicMaterial color="#B42423" />
        </mesh>
      </group>

      {/* Window on far right letting bright daylight in */}
      <group position={[2.25, 2.55, -2.34]}>
        <ToonMesh geometry={<boxGeometry args={[1.45, 1.7, 0.08]} />} color="#6B3F1E" outlineScale={1.05} />
        <mesh position={[0, 0, 0.046]}>
          <planeGeometry args={[1.28, 1.52]} />
          <meshBasicMaterial color="#CBE0F5" />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <boxGeometry args={[0.06, 1.52, 0.02]} />
          <meshBasicMaterial color="#6B3F1E" />
        </mesh>
        <mesh position={[0, 0.05, 0.05]}>
          <boxGeometry args={[1.28, 0.06, 0.02]} />
          <meshBasicMaterial color="#6B3F1E" />
        </mesh>
      </group>

      {/* Cozy Indonesian Bed on Right Side */}
      <group position={[1.75, 0, -1.15]}>
        <ToonMesh
          geometry={<boxGeometry args={[2.1, 0.56, 1.45]} />}
          color="#6E4526"
          position={[0, 0.32, 0]}
          outlineScale={1.04}
        />
        <ToonMesh
          geometry={<boxGeometry args={[2.0, 0.28, 1.38]} />}
          color="#E8DFD0"
          position={[0, 0.68, 0]}
          outlineScale={1.04}
        />
        {/* Teal-Blue Duvet Blanket */}
        <ToonMesh
          geometry={<boxGeometry args={[1.38, 0.3, 1.42]} />}
          color="#2B7D8C"
          position={[0.32, 0.7, 0]}
          outlineScale={1.04}
        />
        {/* Pillow */}
        <ToonMesh
          geometry={<boxGeometry args={[0.46, 0.18, 0.85]} />}
          color="#F3EDE2"
          position={[-0.68, 0.88, 0]}
          rotation={[0, 0, -0.15]}
          outlineScale={1.08}
        />
      </group>

      {/* Bedside Table with Gold Batik Cloth (Foreground-Left Anchor!) */}
      <group position={[-1.08, 0, 0.45]}>
        <ToonMesh
          geometry={<boxGeometry args={[1.08, 0.88, 0.86]} />}
          color="#744928"
          position={[0, 0.44, 0]}
          outlineScale={1.05}
        />
        {/* Batik tablecloth overlay */}
        <mesh position={[0, 0.52, 0.436]}>
          <planeGeometry args={[1.05, 0.72]} />
          <meshStandardMaterial map={batikTex} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.886, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.05, 0.83]} />
          <meshStandardMaterial map={batikTex} roughness={0.85} />
        </mesh>
        {showHeroRemote && (
          <HeroAcRemoteStand3D
            position={[0.06, 1.62, 0.08]}
            rotationY={0.24}
            tempC={heroRemoteTemp}
            pressingDown={heroRemotePressing}
          />
        )}
      </group>

      {/* Signature Red & Blue Chairs in Foreground (Echoing DESAIN.md Balai Desa DNA!) */}
      <group position={[-1.25, 0, 1.85]} rotation={[0, 0.28, 0]}>
        <ToonMesh geometry={<boxGeometry args={[0.62, 0.52, 0.08]} />} color={EXPLAINER_TOKENS.worlds.interior.chairRed} position={[0, 0.95, -0.24]} outlineScale={1.08} />
        <ToonMesh geometry={<boxGeometry args={[0.62, 0.08, 0.56]} />} color={EXPLAINER_TOKENS.worlds.interior.chairRed} position={[0, 0.55, 0]} outlineScale={1.08} />
      </group>
      <group position={[1.22, 0, 1.85]} rotation={[0, -0.28, 0]}>
        <ToonMesh geometry={<boxGeometry args={[0.62, 0.52, 0.08]} />} color={EXPLAINER_TOKENS.worlds.interior.chairBlue} position={[0, 0.95, -0.24]} outlineScale={1.08} />
        <ToonMesh geometry={<boxGeometry args={[0.62, 0.08, 0.56]} />} color={EXPLAINER_TOKENS.worlds.interior.chairBlue} position={[0, 0.55, 0]} outlineScale={1.08} />
      </group>

      {/* Optional Standing Fan 40W */}
      {showStandingFan && <StandingFan3D position={[0.15, 0, -0.55]} frame={frame} spinning />}

      {/* Optional PLN Meter on back wall */}
      {showPlnMeterOnWall && (
        <PlnMeterBox3D
          position={[-0.1, 2.35, -2.26]}
          kwh={meterKwh}
          isAlarm={meterAlarm}
          frame={frame}
          scale={0.62}
        />
      )}
    </group>
  );
};

/** Set 2: Eksterior Dinding Luar Rumah + Unit Outdoor AC Kompresor Kerja Lembur (S06a/S06b). */
export const OutdoorAcSet3D: React.FC<{ frame: number; overheat?: boolean }> = ({
  frame,
  overheat = true,
}) => {
  const concreteTex = useMemo(() => getExteriorConcreteTexture(), []);
  const spin = frame * 0.92;
  const shakeX = overheat ? Math.sin(frame * 2.5) * 0.025 : 0;
  const shakeY = overheat ? Math.cos(frame * 3.1) * 0.02 : 0;

  return (
    <group>
      {/* Concrete exterior wall */}
      <mesh position={[0, 2.4, -1.5]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial map={concreteTex} roughness={0.95} />
      </mesh>
      {/* Terracotta roof eaves overhead */}
      <ToonMesh
        geometry={<boxGeometry args={[10, 0.35, 1.6]} />}
        color={EXPLAINER_TOKENS.worlds.exterior.terracottaRoof}
        position={[0, 4.75, -0.9]}
        rotation={[0.25, 0, 0]}
        outlineScale={[1.01, 1.08, 1.04]}
      />
      {/* Bright tropical sun disk top-right */}
      <ToonMesh
        geometry={<sphereGeometry args={[0.55, 22, 22]} />}
        color="#F6C84C"
        position={[1.7, 4.15, -1.35]}
        outlineScale={1.06}
      />
      {/* Grass strip at bottom */}
      <mesh position={[0, -0.2, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial color={EXPLAINER_TOKENS.worlds.exterior.grassGreen} roughness={1} />
      </mesh>

      {/* Wall mounting L-brackets */}
      <ToonMesh geometry={<boxGeometry args={[0.12, 0.12, 1.1]} />} color="#524C4A" position={[-0.75, 1.62, -0.95]} outlineScale={1.12} />
      <ToonMesh geometry={<boxGeometry args={[0.12, 0.12, 1.1]} />} color="#524C4A" position={[0.75, 1.62, -0.95]} outlineScale={1.12} />

      {/* Outdoor AC Compressor Condenser Unit (Vibrating & Overheating!) */}
      <group position={[shakeX, 2.35 + shakeY, -0.9]}>
        <ToonMesh
          geometry={<boxGeometry args={[2.15, 1.38, 0.92]} />}
          color={overheat ? '#E2CCC2' : '#DDD8CE'}
          outlineScale={[1.03, 1.04, 1.05]}
        />
        {/* Fan circular grille cavity */}
        <mesh position={[-0.25, 0, 0.47]}>
          <circleGeometry args={[0.54, 28]} />
          <meshBasicMaterial color="#252128" />
        </mesh>
        {/* Rapidly spinning condenser blades */}
        <group position={[-0.25, 0, 0.485]} rotation={[0, 0, spin]}>
          {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((a, i) => (
            <group key={i} rotation={[0, 0, a]}>
              <mesh position={[0, 0.24, 0]}>
                <boxGeometry args={[0.16, 0.46, 0.02]} />
                <meshBasicMaterial color="#96929C" />
              </mesh>
            </group>
          ))}
          <mesh>
            <circleGeometry args={[0.11, 16]} />
            <meshBasicMaterial color="#CA2C26" />
          </mesh>
        </group>
        {/* Outer grille ring */}
        <ToonMesh
          geometry={<torusGeometry args={[0.55, 0.038, 10, 28]} />}
          color="#55505A"
          position={[-0.25, 0, 0.49]}
          outlineScale={1.08}
        />

        {/* Right status badge ("100% FULL LOAD / 850W") */}
        <ToonMesh
          geometry={<boxGeometry args={[0.56, 0.98, 0.06]} />}
          color="#CA2C26"
          position={[0.68, 0, 0.47]}
          outlineScale={1.08}
        />
        <mesh position={[0.68, 0, 0.505]}>
          <planeGeometry args={[0.52, 0.94]} />
          <meshBasicMaterial
            map={useMemo(() => {
              const c = document.createElement('canvas');
              c.width = 256;
              c.height = 460;
              const ctx = c.getContext('2d')!;
              ctx.fillStyle = '#CA2C26';
              ctx.fillRect(0, 0, 256, 460);
              ctx.fillStyle = '#FFE26A';
              ctx.fillRect(14, 18, 228, 72);
              ctx.fillStyle = '#160813';
              ctx.font = '900 32px Montserrat, Arial, sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('⚠ LEMBUR', 128, 66);
              ctx.fillStyle = '#FFFFFF';
              ctx.font = '900 66px Montserrat, Arial, sans-serif';
              ctx.fillText('100%', 128, 184);
              ctx.font = '800 32px "Courier Prime", monospace';
              ctx.fillText('FULL LOAD', 128, 238);
              ctx.fillStyle = '#FFE26A';
              ctx.font = '900 54px "Courier Prime", monospace';
              ctx.fillText('850W', 128, 336);
              ctx.fillStyle = '#FFFFFF';
              ctx.font = '800 28px Montserrat, Arial, sans-serif';
              ctx.fillText('NONSTOP!', 128, 412);
              const t = new THREE.CanvasTexture(c);
              t.colorSpace = THREE.SRGBColorSpace;
              t.needsUpdate = true;
              return t;
            }, [])}
          />
        </mesh>

        {/* Rising red/orange heat waves! */}
        {overheat &&
          [-0.6, 0, 0.55].map((hx, idx) => {
            const cyc = (frame * 0.055 + idx * 0.34) % 1;
            return (
              <mesh
                key={idx}
                position={[hx + Math.sin(frame * 0.25 + idx) * 0.08, 0.8 + cyc * 1.1, 0.25]}
              >
                <sphereGeometry args={[0.11 + cyc * 0.08, 12, 12]} />
                <meshBasicMaterial
                  color={idx % 2 === 0 ? '#FF5E3A' : '#FFA63D'}
                  transparent
                  opacity={Math.sin(cyc * Math.PI) * 0.58}
                />
              </mesh>
            );
          })}
      </group>
    </group>
  );
};

/** Set 3: Mode Blueprint X-Ray Teknis (Act 4 — Kontras Era/Mode Visual Penuh!). */
export const BlueprintXraySet3D: React.FC<{
  mode: 'intro' | 'thermostat' | 'save25' | 'burn16';
  progress: number;
  frame: number;
}> = ({ mode, progress, frame }) => {
  const bgTex = useMemo(() => getBlueprintGridTexture(), []);
  const diagramTex = useMemo(
    () => createBlueprintDiagramTexture(mode, progress),
    [mode, Math.round(progress * 45)],
  );

  const isBurn = mode === 'burn16';
  const isSave = mode === 'save25';
  const statusColor = isBurn
    ? EXPLAINER_TOKENS.worlds.blueprintXray.burnRed
    : isSave && progress > 0.48
      ? EXPLAINER_TOKENS.worlds.blueprintXray.saveGreen
      : EXPLAINER_TOKENS.worlds.blueprintXray.coolCyan;

  return (
    <group>
      {/* Blueprint Grid Backdrop Wall & Floor */}
      <mesh position={[0, 2.2, -2.6]}>
        <planeGeometry args={[12, 8]} />
        <meshBasicMaterial map={bgTex} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 8]} />
        <meshBasicMaterial color="#153257" />
      </mesh>

      {/* Giant Floating Blueprint Engineering Board */}
      <group position={[0, 2.55, -1.65]}>
        <ToonMesh geometry={<boxGeometry args={[2.55, 2.95, 0.1]} />} color="#E8F2FF" outlineScale={1.03} />
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[2.46, 2.86]} />
          <meshBasicMaterial map={diagramTex} />
        </mesh>
      </group>

      {/* 3D Miniature Compressor Cube Accent on Pedestal Bottom-Right */}
      <group position={[1.15, 0.55, -0.35]} rotation={[0, -0.35 + Math.sin(frame * 0.03) * 0.12, 0]}>
        <ToonMesh geometry={<boxGeometry args={[0.72, 0.55, 0.52]} />} color={statusColor} outlineScale={1.07} />
        <mesh position={[0, 0, 0.27]} rotation={[0, 0, isSave && progress > 0.48 ? 0 : frame * 0.55]}>
          <boxGeometry args={[0.38, 0.07, 0.03]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[0, 0, 0.27]} rotation={[0, 0, (isSave && progress > 0.48 ? 0 : frame * 0.55) + Math.PI / 2]}>
          <boxGeometry args={[0.38, 0.07, 0.03]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      </group>
    </group>
  );
};

/** Set 4: Signature Whiteboard Tips Rumah (Shot 14b — dengan bendera segitiga & lampu gantung!). */
export const WhiteboardTipsSet3D: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const wbTex = useMemo(() => createWhiteboardTipsTexture(localFrame), [localFrame]);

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

      {/* Hanging ceiling lightbulb */}
      <mesh position={[0, 4.15, -1.7]}>
        <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
        <meshBasicMaterial color={INK} />
      </mesh>
      <ToonMesh geometry={<sphereGeometry args={[0.13, 16, 16]} />} color="#FFF8D8" position={[0, 3.68, -1.7]} outlineScale={1.12} />

      {/* Colorful triangular bunting flags across top wall (exact Balai Desa charm!) */}
      {[-1.5, -1.1, -0.7, 0.7, 1.1, 1.5].map((fx, i) => {
        const colors = ['#B42423', '#E8C52E', '#229CAC', '#1C4E94'];
        return (
          <mesh key={i} position={[fx, 3.92, -2.14]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.15, 0.28, 3]} />
            <meshBasicMaterial color={colors[i % colors.length]} />
          </mesh>
        );
      })}

      {/* Giant Framed Whiteboard with Live Checkmark + 10 Exploding Pastel Bubbles! */}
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
