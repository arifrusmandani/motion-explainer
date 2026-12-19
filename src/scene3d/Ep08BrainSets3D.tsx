import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { WallClock3D } from './DioramaProps3D';
import {
  createBrainHudTexture,
  createBreakerPlateTexture,
  createParentingCardTexture,
  createWhiteboardBrain8Texture,
} from './ep08Textures';
import { ToonMesh } from './ExplainerStickman3D';
import { getBlueprintGridTexture, getPlasterWallTexture, getWoodFloorTexture } from './toonMaterials';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Set 1 Episode 8: Ruang Belajar Keluarga Cerah + Meja Kayu + Gelas Jus/Kopi Tumpah + Buku Tugas. */
export const StudyRoomSpillSet3D: React.FC<{
  frame: number;
  clockMinutes?: number;
  spillState?: 'standing' | 'spilledJuice' | 'cleanedUp' | 'bapakCoffeeSpill';
  showShoutWaves?: boolean;
  showWarmHearts?: boolean;
}> = ({
  frame,
  clockMinutes = 940,
  spillState = 'spilledJuice',
  showShoutWaves = false,
  showWarmHearts = false,
}) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);

  const isJuiceSpilled = spillState === 'spilledJuice';
  const isCoffeeSpilled = spillState === 'bapakCoffeeSpill';
  const isClean = spillState === 'cleanedUp';

  return (
    <group>
      {/* Sunlit Warm Family Study Room Walls & Wood Floor */}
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

      {/* Wall Clock + Sunny Window + Hanging Bookshelf */}
      <WallClock3D position={[-1.22, 3.65, -2.26]} minutes={clockMinutes} radius={0.36} />
      <group position={[0.18, 2.95, -2.28]}>
        <ToonMesh geometry={<boxGeometry args={[1.52, 1.24, 0.1]} />} color="#6B3F1E" outlineScale={1.04} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.34, 1.06]} />
          <meshBasicMaterial color="#CBEBF9" />
        </mesh>
        <mesh position={[0, 0, 0.062]}>
          <boxGeometry args={[0.06, 1.08, 0.02]} />
          <meshBasicMaterial color="#6B3F1E" />
        </mesh>
        <mesh position={[0, 0, 0.062]}>
          <boxGeometry args={[1.36, 0.06, 0.02]} />
          <meshBasicMaterial color="#6B3F1E" />
        </mesh>
      </group>
      {/* Cute Wooden Wall Bookshelf on Right */}
      <group position={[1.42, 2.85, -2.18]}>
        <ToonMesh geometry={<boxGeometry args={[0.92, 0.09, 0.28]} />} color="#8A562B" outlineScale={1.06} />
        <ToonMesh geometry={<boxGeometry args={[0.12, 0.36, 0.22]} />} color="#FF6B6B" position={[-0.28, 0.22, 0]} outlineScale={1.08} />
        <ToonMesh geometry={<boxGeometry args={[0.12, 0.32, 0.22]} />} color="#4D96FF" position={[-0.12, 0.2, 0]} outlineScale={1.08} />
        <ToonMesh geometry={<boxGeometry args={[0.12, 0.38, 0.22]} />} color="#FFD93D" position={[0.04, 0.23, 0]} outlineScale={1.08} />
        <ToonMesh geometry={<boxGeometry args={[0.12, 0.3, 0.22]} />} color="#6BCB77" position={[0.2, 0.19, 0]} outlineScale={1.08} />
      </group>

      {/* Cozy Wooden Family Study Desk in Center */}
      <group position={[0, 0, -0.22]}>
        {/* Tabletop */}
        <ToonMesh geometry={<boxGeometry args={[2.35, 0.12, 1.08]} />} color="#C28B53" position={[0, 0.92, 0]} outlineScale={[1.02, 1.18, 1.03]} />
        {/* 4 Legs */}
        {[
          [-1.02, 0.44, -0.4],
          [1.02, 0.44, -0.4],
          [-1.02, 0.44, 0.4],
          [1.02, 0.44, 0.4],
        ].map(([lx, ly, lz], i) => (
          <ToonMesh key={i} geometry={<boxGeometry args={[0.1, 0.88, 0.1]} />} color="#8A562B" position={[lx, ly, lz]} outlineScale={[1.18, 1.03, 1.18]} />
        ))}

        {/* Open Homework Notebook & Crayons on Left of Desk */}
        <group position={[-0.45, 1.0, 0.08]} rotation={[0, 0.14, 0]}>
          <ToonMesh geometry={<boxGeometry args={[0.58, 0.04, 0.44]} />} color="#FFFFFF" outlineScale={1.06} />
          <mesh position={[0, 0.024, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.52, 0.38]} />
            <meshBasicMaterial color="#F1F5F9" />
          </mesh>
          {/* Red & Blue crayons */}
          <ToonMesh geometry={<cylinderGeometry args={[0.022, 0.022, 0.24, 10]} />} color="#FF595E" position={[0.38, 0.02, 0.06]} rotation={[0, 0.4, Math.PI / 2]} outlineScale={1.18} />
          <ToonMesh geometry={<cylinderGeometry args={[0.022, 0.022, 0.24, 10]} />} color="#1982C4" position={[0.42, 0.02, -0.04]} rotation={[0, -0.25, Math.PI / 2]} outlineScale={1.18} />
        </group>

        {/* HERO CUP & SPILL PROP */}
        {isJuiceSpilled && (
          <group position={[0.25, 1.0, 0.12]}>
            {/* Knocked-over orange juice cup */}
            <ToonMesh
              geometry={<cylinderGeometry args={[0.11, 0.09, 0.26, 16]} />}
              color="#56CFE1"
              position={[-0.08, 0.08, -0.04]}
              rotation={[0.2, 0.4, -Math.PI / 2 + 0.08]}
              outlineScale={1.1}
            />
            {/* Expanding glossy orange juice puddle */}
            <mesh position={[0.18, 0.0, 0.06]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.36, 24]} />
              <meshBasicMaterial color="#FF9F1C" />
            </mesh>
            <mesh position={[-0.06, 0.002, 0.18]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.18, 18]} />
              <meshBasicMaterial color="#FFBF69" />
            </mesh>
          </group>
        )}

        {isCoffeeSpilled && (
          <group position={[0.25, 1.0, 0.12]}>
            {/* Knocked-over Bapak ceramic coffee mug */}
            <ToonMesh
              geometry={<cylinderGeometry args={[0.12, 0.11, 0.24, 16]} />}
              color="#FFFFFF"
              position={[-0.08, 0.09, -0.02]}
              rotation={[0.15, 0.35, -Math.PI / 2 + 0.06]}
              outlineScale={1.1}
            />
            {/* Dark brown coffee puddle */}
            <mesh position={[0.18, 0.0, 0.06]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.38, 24]} />
              <meshBasicMaterial color="#4A2C1D" />
            </mesh>
            <mesh position={[-0.05, 0.002, 0.16]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.19, 18]} />
              <meshBasicMaterial color="#6B3E26" />
            </mesh>
          </group>
        )}

        {isClean && (
          <group position={[0.28, 1.0, 0.1]}>
            {/* Cup safely upright + folded clean aqua cloth + sparkles! */}
            <ToonMesh geometry={<cylinderGeometry args={[0.11, 0.09, 0.26, 16]} />} color="#56CFE1" position={[0.22, 0.13, -0.08]} outlineScale={1.1} />
            <ToonMesh geometry={<boxGeometry args={[0.34, 0.05, 0.26]} />} color="#6CE5B1" position={[-0.14, 0.03, 0.06]} rotation={[0, 0.22, 0]} outlineScale={1.08} />
            {[
              [-0.18, 0.34, 0.08],
              [0.24, 0.42, 0.04],
              [0.04, 0.52, 0.12],
            ].map(([sx, sy, sz], i) => (
              <mesh key={i} position={[sx, sy, sz]} scale={0.75 + Math.sin(frame * 0.16 + i * 2) * 0.28}>
                <octahedronGeometry args={[0.06, 0]} />
                <meshBasicMaterial color={i % 2 === 0 ? '#FFE066' : '#5CF2FF'} />
              </mesh>
            ))}
          </group>
        )}

        {spillState === 'standing' && (
          <group position={[0.28, 1.0, 0.1]}>
            <ToonMesh geometry={<cylinderGeometry args={[0.11, 0.09, 0.26, 16]} />} color="#56CFE1" position={[0, 0.13, 0]} outlineScale={1.1} />
          </group>
        )}
      </group>

      {/* Red Jagged Shout Shockwaves radiating when parent yells */}
      {showShoutWaves &&
        [0, 1, 2].map((i) => {
          const t = ((frame * 0.07 + i * 0.33) % 1);
          return (
            <mesh key={i} position={[-0.25 + t * 0.55, 1.88, 0.45]} scale={0.45 + t * 0.95} rotation={[0, 0, i * 0.4]}>
              <torusGeometry args={[0.32, 0.032, 8, 24]} />
              <meshBasicMaterial color="#FF4757" transparent opacity={(1 - t) * 0.85} />
            </mesh>
          );
        })}

      {/* Floating Warm Pink/Gold Calm Hearts during Co-Regulation */}
      {showWarmHearts &&
        [-0.35, 0.05, 0.38].map((hx, hi) => {
          const t = ((frame * 0.032 + hi * 0.33) % 1);
          return (
            <mesh key={hi} position={[hx, 1.65 + t * 0.95, 0.55]} scale={0.6 + Math.sin(t * Math.PI) * 0.5}>
              <octahedronGeometry args={[0.09, 0]} />
              <meshBasicMaterial color={hi % 2 === 0 ? '#FF85A1' : '#FFE066'} transparent opacity={(1 - t) * 0.9} />
            </mesh>
          );
        })}
    </group>
  );
};

/** Set 2 Episode 8: SHOWSTOPPER SAKLAR LISTRIK OTAK 3D (Alarm Amygdala ON/OFF vs Bohlam Logika Prefrontal ON/OFF!). */
export const BrainBreaker3DSet: React.FC<{
  frame: number;
  hudMode?: 'hijackIntro' | 'alarmOn' | 'logicOff' | 'hideMistake' | 'coRegulate';
  alarmOn?: boolean;
  logicOn?: boolean;
  switchFlipAtFrame?: number;
}> = ({
  frame,
  hudMode = 'hijackIntro',
  alarmOn = true,
  logicOn = false,
  switchFlipAtFrame,
}) => {
  const bpTex = useMemo(() => getBlueprintGridTexture(), []);
  const hudTex = useMemo(() => createBrainHudTexture(hudMode), [hudMode]);

  // Smooth animated toggle when switchFlipAtFrame is set!
  const flipP =
    switchFlipAtFrame !== undefined
      ? interpolate(frame, [switchFlipAtFrame, switchFlipAtFrame + 14], [0, 1], {
          easing: Easing.out(Easing.back(1.5)),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  // Determine live ON/OFF states after flip
  const liveAlarmOn = switchFlipAtFrame !== undefined ? (alarmOn ? flipP >= 0.45 : flipP < 0.45) : alarmOn;
  const liveLogicOn = switchFlipAtFrame !== undefined ? (logicOn ? flipP >= 0.45 : flipP < 0.45) : logicOn;

  const alarmPlateTex = useMemo(() => createBreakerPlateTexture('alarm', liveAlarmOn), [liveAlarmOn]);
  const logicPlateTex = useMemo(() => createBreakerPlateTexture('logic', liveLogicOn), [liveLogicOn]);

  const alarmPulse = liveAlarmOn ? 0.5 + 0.5 * Math.sin(frame * 0.45) : 0;
  const logicGlow = liveLogicOn ? 0.85 + 0.15 * Math.sin(frame * 0.14) : 0.12;

  const alarmLeverAngle = liveAlarmOn ? -0.58 : 0.58;
  const logicLeverAngle = liveLogicOn ? -0.58 : 0.58;

  return (
    <group>
      {/* Blueprint Neuroscience Studio Background */}
      <mesh position={[0, 2.3, -2.6]}>
        <planeGeometry args={[12, 7.5]} />
        <meshBasicMaterial map={bpTex} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 8]} />
        <meshBasicMaterial map={bpTex} />
      </mesh>

      {/* Back Orbiting Neuron Sparks (z = -1.65 so they never block text!) */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const ang = frame * 0.032 + (i * Math.PI) / 3;
        return (
          <mesh key={i} position={[Math.cos(ang) * 2.15, 1.9 + Math.sin(ang * 1.3) * 0.6, -1.65]}>
            <octahedronGeometry args={[0.075, 0]} />
            <meshBasicMaterial color={liveLogicOn ? '#FFE066' : '#FF7675'} />
          </mesh>
        );
      })}

      {/* Overhead 3D Neuroscience HUD Plaque (scaled 0.86 with generous 9:16 margins!) */}
      <group position={[0, 3.12, -0.55]} scale={0.86}>
        <ToonMesh geometry={<boxGeometry args={[2.56, 1.04, 0.09]} />} color="#141F3A" outlineScale={1.03} />
        <mesh position={[0, 0, 0.052]}>
          <planeGeometry args={[2.46, 0.96]} />
          <meshBasicMaterial map={hudTex} />
        </mesh>
      </group>

      {/* Giant Stylized 3D Cartoon Brain Cloud Halo behind the Breaker Box */}
      <group position={[0, 1.48, -0.72]}>
        {[
          [-0.78, 0.32, 0, 0.58],
          [0.78, 0.32, 0, 0.58],
          [-0.42, 0.62, -0.08, 0.54],
          [0.42, 0.62, -0.08, 0.54],
          [-0.86, -0.22, -0.06, 0.5],
          [0.86, -0.22, -0.06, 0.5],
          [0, 0.15, -0.15, 0.68],
        ].map(([bx, by, bz, br], idx) => (
          <ToonMesh
            key={idx}
            geometry={<sphereGeometry args={[br, 18, 16]} />}
            color="#F8A5C2"
            position={[bx, by, bz]}
            outlineScale={1.07}
          />
        ))}
      </group>

      {/* HERO 3D ELECTRICAL CIRCUIT BREAKER PANEL (Left: ALARM AMYGDALA, Right: LOGIKA PREFRONTAL) */}
      <group position={[0, 1.38, 0.02]} scale={0.88}>
        {/* Metallic breaker housing */}
        <ToonMesh geometry={<boxGeometry args={[2.18, 1.32, 0.24]} />} color="#CBD5E1" outlineScale={1.03} />
        <ToonMesh geometry={<boxGeometry args={[2.0, 1.14, 0.08]} />} color="#334155" position={[0, 0, 0.11]} outlineScale={1.02} />

        {/* === LEFT BREAKER: ALARM AMYGDALA + FLASHING RED SIREN === */}
        <group position={[-0.54, 0, 0.16]}>
          {/* Top Red Siren Dome */}
          <group position={[0, 0.88, 0]}>
            <ToonMesh geometry={<cylinderGeometry args={[0.24, 0.28, 0.12, 18]} />} color="#475569" position={[0, -0.04, 0]} outlineScale={1.08} />
            <ToonMesh
              geometry={<sphereGeometry args={[0.22, 18, 16]} />}
              color={liveAlarmOn ? (alarmPulse > 0.5 ? '#FF2A2A' : '#FF7675') : '#64748B'}
              position={[0, 0.1, 0]}
              outlineScale={1.08}
            />
            {/* Expanding red siren flash ring when ON */}
            {liveAlarmOn && (
              <mesh position={[0, 0.12, 0.08]} scale={0.75 + alarmPulse * 0.55}>
                <torusGeometry args={[0.28, 0.032, 8, 22]} />
                <meshBasicMaterial color="#FF4757" transparent opacity={0.85 - alarmPulse * 0.45} />
              </mesh>
            )}
          </group>

          {/* Status plate */}
          <mesh position={[0, 0.24, 0.02]}>
            <planeGeometry args={[0.82, 0.46]} />
            <meshBasicMaterial map={alarmPlateTex} />
          </mesh>

          {/* Chunky 3D Toggle Lever */}
          <group position={[0, -0.26, 0.04]} rotation={[alarmLeverAngle, 0, 0]}>
            <ToonMesh geometry={<boxGeometry args={[0.14, 0.34, 0.12]} />} color="#94A3B8" position={[0, 0.14, 0.06]} outlineScale={1.1} />
            <ToonMesh
              geometry={<boxGeometry args={[0.34, 0.12, 0.16]} />}
              color={liveAlarmOn ? '#E03131' : '#64748B'}
              position={[0, 0.32, 0.08]}
              outlineScale={1.08}
            />
          </group>
        </group>

        {/* === RIGHT BREAKER: LOGIKA PREFRONTAL + WARM GOLDEN LIGHTBULB === */}
        <group position={[0.54, 0, 0.16]}>
          {/* Top Giant Lightbulb */}
          <group position={[0, 0.94, 0]}>
            <ToonMesh geometry={<cylinderGeometry args={[0.13, 0.15, 0.16, 16]} />} color="#64748B" position={[0, -0.1, 0]} outlineScale={1.08} />
            <ToonMesh
              geometry={<sphereGeometry args={[0.26, 20, 18]} />}
              color={liveLogicOn ? '#FFE866' : '#475569'}
              position={[0, 0.14, 0]}
              outlineScale={1.08}
            />
            {/* Warm golden halo rays when Logic is ON! */}
            {liveLogicOn &&
              [0, 1, 2, 3, 4, 5].map((ri) => {
                const a = (ri * Math.PI) / 3 + frame * 0.04;
                return (
                  <mesh key={ri} position={[Math.cos(a) * 0.4, 0.14 + Math.sin(a) * 0.4, 0.04]} scale={logicGlow}>
                    <octahedronGeometry args={[0.055, 0]} />
                    <meshBasicMaterial color="#FFF3A1" />
                  </mesh>
                );
              })}
          </group>

          {/* Status plate */}
          <mesh position={[0, 0.24, 0.02]}>
            <planeGeometry args={[0.82, 0.46]} />
            <meshBasicMaterial map={logicPlateTex} />
          </mesh>

          {/* Chunky 3D Toggle Lever */}
          <group position={[0, -0.26, 0.04]} rotation={[logicLeverAngle, 0, 0]}>
            <ToonMesh geometry={<boxGeometry args={[0.14, 0.34, 0.12]} />} color="#94A3B8" position={[0, 0.14, 0.06]} outlineScale={1.1} />
            <ToonMesh
              geometry={<boxGeometry args={[0.34, 0.12, 0.16]} />}
              color={liveLogicOn ? '#238F6D' : '#64748B'}
              position={[0, 0.32, 0.08]}
              outlineScale={1.08}
            />
          </group>
        </group>
      </group>
    </group>
  );
};

/** Set 3 Episode 8: Studio Perbandingan Kartu 3D + Bola Napas 4 Detik Mengembang Halus! */
export const CalmBreathCompareSet3D: React.FC<{
  frame: number;
  mode?: 'shoutVsCalm' | 'breathAndEval';
  showBreathingOrb?: boolean;
}> = ({ frame, mode = 'shoutVsCalm', showBreathingOrb = false }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const leftTex = useMemo(
    () => createParentingCardTexture(mode === 'shoutVsCalm' ? 'badShout' : 'breath4s'),
    [mode],
  );
  const rightTex = useMemo(
    () => createParentingCardTexture(mode === 'shoutVsCalm' ? 'goodCalm' : 'evalTogether'),
    [mode],
  );

  const buntingCols = ['#845EF7', '#FFD93D', '#6BCB77', '#4D96FF', '#FF85A1'];
  const breathScale = 0.72 + 0.34 * (0.5 + 0.5 * Math.sin(frame * 0.09));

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

      {/* Optional Expanding Calm Aqua 4-Second Breathing Orb behind top center */}
      {showBreathingOrb && (
        <group position={[0, 3.22, -0.85]} scale={breathScale}>
          <mesh>
            <sphereGeometry args={[0.38, 22, 20]} />
            <meshBasicMaterial color="#72EFDD" transparent opacity={0.48} />
          </mesh>
          <mesh>
            <torusGeometry args={[0.5, 0.032, 10, 32]} />
            <meshBasicMaterial color="#48BFE3" transparent opacity={0.75} />
          </mesh>
        </group>
      )}

      {/* Left 3D Card (safe 9:16 portrait margin x = -0.72, raised cleanly to y = 2.52!) */}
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

      {/* Right 3D Card */}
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

/** Set 4 Episode 8: Papan Tulis Putih Signature (terangkat rapi di y=2.54 bebas halangan!). */
export const WhiteboardBrain8Set3D: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const boardTex = useMemo(
    () => createWhiteboardBrain8Texture(Math.floor(localFrame / 2) * 2),
    [Math.floor(localFrame / 2)],
  );
  const buntingCols = ['#5F3DC4', '#FFE066', '#238F6D', '#FF85A1', '#4D96FF'];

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
