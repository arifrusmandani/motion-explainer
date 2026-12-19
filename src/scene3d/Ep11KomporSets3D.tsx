import React, { useMemo } from 'react';
import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { WallClock3D } from './DioramaProps3D';
import { createKitchenTileWallTexture } from './ep07Textures';
import {
  createFlameTempLabelTexture,
  createStoveCardTexture,
  createStoveHudTexture,
  createWhiteboardStove11Texture,
} from './ep11Textures';
import { ToonMesh } from './ExplainerStickman3D';
import { getBlueprintGridTexture, getPlasterWallTexture, getWoodFloorTexture } from './toonMaterials';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Set 1 Episode 11: Dapur Kompor Gas Indonesia + Tabung Gas Melon 3kg + Panci Jelaga/Kinclong + Api Oranye/Biru! */
export const KitchenStove11Set3D: React.FC<{
  frame: number;
  clockMinutes?: number;
  stoveFlameMode?: 'orangeSoot' | 'blueSharp' | 'cleaningBrush' | 'bapakBurnedEgg';
  showSootSmoke?: boolean;
}> = ({
  frame,
  clockMinutes = 610,
  stoveFlameMode = 'orangeSoot',
  showSootSmoke = true,
}) => {
  const tileTex = useMemo(() => createKitchenTileWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);

  const isOrange = stoveFlameMode === 'orangeSoot';
  const isBlue = stoveFlameMode === 'blueSharp' || stoveFlameMode === 'bapakBurnedEgg';
  const isCleaning = stoveFlameMode === 'cleaningBrush';
  const isBurntEgg = stoveFlameMode === 'bapakBurnedEgg';

  const flameAngles = [0, 1, 2, 3, 4, 5, 6, 7];

  return (
    <group>
      {/* Sunlit Tiled Indonesian Kitchen Walls & Wood Floor */}
      <mesh position={[0, 2.5, -2.35]} receiveShadow>
        <planeGeometry args={[12, 5.5]} />
        <meshStandardMaterial map={tileTex} roughness={0.68} />
      </mesh>
      <mesh position={[-4.5, 2.5, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={tileTex} roughness={0.68} />
      </mesh>
      <mesh position={[4.5, 2.5, 0.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={tileTex} roughness={0.68} />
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

      {/* Wall Clock + Sunny Kitchen Window */}
      <WallClock3D position={[-1.24, 3.65, -2.26]} minutes={clockMinutes} radius={0.36} />
      <group position={[0.25, 3.0, -2.28]}>
        <ToonMesh geometry={<boxGeometry args={[1.5, 1.18, 0.1]} />} color="#6B3F1E" outlineScale={1.04} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.34, 1.02]} />
          <meshBasicMaterial color="#CBEBF9" />
        </mesh>
        <mesh position={[0, 0, 0.062]}>
          <boxGeometry args={[0.06, 1.04, 0.02]} />
          <meshBasicMaterial color="#6B3F1E" />
        </mesh>
        <mesh position={[0, 0, 0.062]}>
          <boxGeometry args={[1.36, 0.06, 0.02]} />
          <meshBasicMaterial color="#6B3F1E" />
        </mesh>
      </group>

      {/* Kitchen Countertop */}
      <group position={[0, 0, -0.42]}>
        <ToonMesh geometry={<boxGeometry args={[3.3, 1.04, 1.14]} />} color="#EAE3D2" position={[0, 0.52, 0]} outlineScale={1.025} />
        <ToonMesh geometry={<boxGeometry args={[3.42, 0.12, 1.24]} />} color="#D6CBB8" position={[0, 1.09, 0.02]} outlineScale={[1.02, 1.18, 1.03]} />

        {/* Iconic Indonesian Mint-Green 3kg LPG Cylinder ("Gas Melon") peeking clearly on right counter side! */}
        <group position={[1.18, 1.16, -0.04]}>
          <ToonMesh geometry={<cylinderGeometry args={[0.24, 0.24, 0.44, 18]} />} color="#52B788" position={[0, 0.22, 0]} outlineScale={1.06} />
          <ToonMesh geometry={<cylinderGeometry args={[0.14, 0.14, 0.12, 14]} />} color="#40916C" position={[0, 0.48, 0]} outlineScale={1.08} />
          {/* Yellow regulator cap */}
          <ToonMesh geometry={<boxGeometry args={[0.12, 0.08, 0.12]} />} color="#FFE066" position={[0, 0.56, 0]} outlineScale={1.12} />
        </group>

        {/* HERO STAINLESS GAS STOVE BODY (Center-left so prominently framed!) */}
        <group position={[-0.08, 1.16, 0.08]}>
          <ToonMesh geometry={<boxGeometry args={[1.64, 0.18, 0.86]} />} color="#CBD5E1" position={[0, 0.09, 0]} outlineScale={1.03} />
          {/* Two front control knobs */}
          <ToonMesh geometry={<cylinderGeometry args={[0.06, 0.06, 0.05, 14]} />} color="#1E293B" position={[-0.44, 0.09, 0.44]} rotation={[Math.PI / 2, 0, 0]} outlineScale={1.14} />
          <ToonMesh geometry={<cylinderGeometry args={[0.06, 0.06, 0.05, 14]} />} color="#1E293B" position={[0.44, 0.09, 0.44]} rotation={[Math.PI / 2, 0, 0]} outlineScale={1.14} />

          {/* Black Cast-Iron Grate Ring */}
          <ToonMesh geometry={<torusGeometry args={[0.32, 0.035, 10, 22]} />} color="#1E293B" position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]} outlineScale={1.08} />

          {/* Brass Burner Crown (center) */}
          <ToonMesh
            geometry={<cylinderGeometry args={[0.18, 0.16, 0.07, 18]} />}
            color={isOrange ? '#7C582B' : '#F4C430'}
            position={[0, 0.21, 0]}
            outlineScale={1.08}
          />

          {/* MODE A/B: ANIMATED FLAME RING (TALL JAGGED ORANGE vs CRISP ELECTRIC BLUE!) */}
          {(isOrange || isBlue) && (
            <group position={[0, 0.26, 0]}>
              {flameAngles.map((fi) => {
                const ang = (fi * Math.PI * 2) / flameAngles.length;
                const flicker = 0.82 + 0.34 * Math.sin(frame * (isOrange ? 0.42 : 0.28) + fi * 1.7);
                const fh = (isOrange ? 0.36 : 0.22) * flicker;
                const fCol = isOrange
                  ? fi % 2 === 0
                    ? '#FF7B00'
                    : '#FFD000'
                  : fi % 2 === 0
                    ? '#228BE6'
                    : '#74C0FC';
                return (
                  <mesh
                    key={fi}
                    position={[Math.cos(ang) * 0.18, fh / 2, Math.sin(ang) * 0.18]}
                    rotation={[0, 0, isOrange ? Math.sin(frame * 0.3 + fi) * 0.18 : 0]}
                  >
                    <coneGeometry args={[isOrange ? 0.068 : 0.048, fh, 10]} />
                    <meshBasicMaterial color={fCol} />
                  </mesh>
                );
              })}
            </group>
          )}

          {/* SAUCEPAN / FRYING PAN SITTING ON GRATE */}
          {!isCleaning && (
            <group position={[0, 0.46, 0]}>
              {isBurntEgg ? (
                /* Frying pan with hilarious pitch-black charred egg! */
                <group>
                  <ToonMesh geometry={<cylinderGeometry args={[0.38, 0.32, 0.1, 20]} />} color="#334155" outlineScale={1.06} />
                  <ToonMesh geometry={<boxGeometry args={[0.42, 0.06, 0.08]} />} color="#1E293B" position={[0.52, 0.02, 0]} outlineScale={1.08} />
                  {/* Burnt black fried egg */}
                  <mesh position={[0, 0.056, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <circleGeometry args={[0.24, 18]} />
                    <meshBasicMaterial color="#18181B" />
                  </mesh>
                  <mesh position={[0.04, 0.062, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
                    <circleGeometry args={[0.09, 14]} />
                    <meshBasicMaterial color="#3F2E18" />
                  </mesh>
                </group>
              ) : (
                /* Saucepan (Blackened Soot Bottom when orangeSoot, Gleaming Silver when blueSharp!) */
                <group>
                  {/* Lower pan bottom (Soot Black vs Spotless Silver) */}
                  <ToonMesh
                    geometry={<cylinderGeometry args={[0.35, 0.33, 0.14, 20]} />}
                    color={isOrange ? '#1E1B18' : '#E2E8F0'}
                    position={[0, -0.02, 0]}
                    outlineScale={1.05}
                  />
                  {/* Upper shiny stainless wall */}
                  <ToonMesh
                    geometry={<cylinderGeometry args={[0.36, 0.35, 0.22, 20]} />}
                    color="#E2E8F0"
                    position={[0, 0.15, 0]}
                    outlineScale={1.05}
                  />
                  {/* Handle */}
                  <ToonMesh geometry={<boxGeometry args={[0.38, 0.06, 0.08]} />} color="#1E293B" position={[0.5, 0.18, 0]} outlineScale={1.08} />
                  {/* Sparkles when spotless blue flame! */}
                  {isBlue &&
                    [
                      [-0.44, 0.32, 0.12],
                      [0.42, 0.38, 0.1],
                      [0.02, 0.52, 0.14],
                    ].map(([sx, sy, sz], si) => (
                      <mesh key={si} position={[sx, sy, sz]} scale={0.75 + Math.sin(frame * 0.18 + si * 2) * 0.28}>
                        <octahedronGeometry args={[0.06, 0]} />
                        <meshBasicMaterial color={si % 2 === 0 ? '#74C0FC' : '#FFE066'} />
                      </mesh>
                    ))}
                </group>
              )}
            </group>
          )}

          {/* MODE C: CLEANING BRUSH + WARM SOAPY BOWL BESIDE CLEAN BRASS BURNER! */}
          {isCleaning && (
            <group position={[0, 0.24, 0.12]}>
              <ToonMesh geometry={<cylinderGeometry args={[0.32, 0.24, 0.18, 18]} />} color="#4DABF7" position={[-0.36, 0.09, 0]} outlineScale={1.07} />
              <ToonMesh
                geometry={<cylinderGeometry args={[0.18, 0.16, 0.08, 18]} />}
                color="#FFD43B"
                position={[0.26, 0.18, 0]}
                rotation={[0.45, frame * 0.05, 0]}
                outlineScale={1.08}
              />
              {/* Bright soap bubbles */}
              {[
                [-0.32, 0.34, 0.08],
                [0.18, 0.42, 0.06],
                [-0.08, 0.48, 0.1],
              ].map(([bx, by, bz], bi) => (
                <mesh key={bi} position={[bx, by + Math.sin(frame * 0.1 + bi * 2) * 0.06, bz]}>
                  <sphereGeometry args={[0.065, 12, 12]} />
                  <meshBasicMaterial color="#D6F8FF" transparent opacity={0.82} />
                </mesh>
              ))}
            </group>
          )}

          {/* Rising Dark Soot / Burnt Smoke Puffs! */}
          {showSootSmoke &&
            [-0.18, 0.04, 0.22].map((sx, si) => {
              const t = ((frame * 0.038 + si * 0.33) % 1);
              return (
                <mesh key={si} position={[sx + Math.sin(frame * 0.12 + si * 2) * 0.08, 0.72 + t * 0.95, 0.08]} scale={0.65 + t * 0.9}>
                  <sphereGeometry args={[0.09, 12, 12]} />
                  <meshBasicMaterial color="#334155" transparent opacity={(1 - t) * 0.75} />
                </mesh>
              );
            })}
        </group>
      </group>
    </group>
  );
};

/** Set 2 Episode 11: SHOWSTOPPER X-RAY LUBANG BURNER KUNINGAN + SUHU API 1000°C vs 1900°C! */
export const BurnerXray11Set3D: React.FC<{
  frame: number;
  hudMode?: 'incompleteBurn' | 'cloggedHoles' | 'tempCompare' | 'cleanBlue';
  progress?: number;
}> = ({ frame, hudMode = 'incompleteBurn', progress = 0.85 }) => {
  const bpTex = useMemo(() => getBlueprintGridTexture(), []);
  const isBlue = hudMode === 'cleanBlue';
  const hudTex = useMemo(() => createStoveHudTexture(hudMode), [hudMode]);
  const tempLabelTex = useMemo(() => createFlameTempLabelTexture(isBlue), [isBlue]);

  const p = Math.max(0.1, Math.min(1, progress));
  const tempFill = isBlue ? 0.52 + p * 0.42 : 0.48;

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

      {/* Back Orbiting Oxygen/Flame Particles (z = -1.65 behind HUD!) */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const ang = frame * 0.034 + (i * Math.PI) / 3;
        return (
          <mesh key={i} position={[Math.cos(ang) * 2.15, 1.95 + Math.sin(ang * 1.4) * 0.55, -1.65]}>
            <octahedronGeometry args={[0.075, 0]} />
            <meshBasicMaterial color={isBlue ? '#74C0FC' : '#FFA94D'} />
          </mesh>
        );
      })}

      {/* Overhead 3D Combustion X-Ray HUD Plaque (scale 0.86) */}
      <group position={[0, 3.12, -0.55]} scale={0.86}>
        <ToonMesh geometry={<boxGeometry args={[2.56, 1.04, 0.09]} />} color="#14182B" outlineScale={1.03} />
        <mesh position={[0, 0, 0.052]}>
          <planeGeometry args={[2.46, 0.96]} />
          <meshBasicMaterial map={hudTex} />
        </mesh>
      </group>

      {/* LEFT SIDE (x = -0.78): CRISP RECESSED 3D TEMPERATURE GAUGE BOX (Zero Z-fighting!) */}
      <group position={[-0.78, 1.56, 0.06]} scale={0.8}>
        <ToonMesh geometry={<boxGeometry args={[0.84, 1.14, 0.24]} />} color="#334155" outlineScale={1.04} />
        <ToonMesh geometry={<boxGeometry args={[0.68, 0.98, 0.08]} />} color="#0F172A" position={[0, 0, 0.11]} outlineScale={1.02} />
        <ToonMesh
          geometry={<boxGeometry args={[0.56, Math.max(0.14, tempFill * 0.88), 0.1]} />}
          color={isBlue ? '#339AF0' : '#FF7B00'}
          position={[0, -0.44 + Math.max(0.14, tempFill * 0.88) / 2, 0.18]}
          outlineScale={1.05}
        />
        <mesh position={[0, -0.82, 0.16]}>
          <planeGeometry args={[0.92, 0.46]} />
          <meshBasicMaterial map={tempLabelTex} />
        </mesh>
      </group>

      {/* RIGHT/CENTER HERO (x = +0.42): CUTAWAY BRASS GAS BURNER RING + CLOGGED vs CLEAN JETS! */}
      <group position={[0.42, 1.56, 0.08]} scale={0.84}>
        <ToonMesh geometry={<boxGeometry args={[1.58, 1.26, 0.24]} />} color="#1E293B" outlineScale={1.03} />
        <ToonMesh geometry={<boxGeometry args={[1.42, 1.08, 0.08]} />} color="#0F172A" position={[0, 0, 0.1]} outlineScale={1.02} />

        {/* Brass Burner Manifold Bar inside X-Ray box */}
        <ToonMesh
          geometry={<boxGeometry args={[1.18, 0.24, 0.14]} />}
          color={isBlue ? '#F4C430' : '#9C6B30'}
          position={[0, -0.26, 0.18]}
          outlineScale={1.06}
        />

        {/* 5 Burner Jet Nozzles + Grease Clogs (Orange) vs Razor-Sharp Blue Cones (Clean)! */}
        {[-0.44, -0.22, 0, 0.22, 0.44].map((nx, ni) => {
          const isClogged = !isBlue && (ni === 1 || ni === 3);
          const flicker = 0.85 + 0.28 * Math.sin(frame * 0.32 + ni * 1.5);
          return (
            <group key={ni} position={[nx, -0.1, 0.2]}>
              {isClogged ? (
                /* Dark brown grease clog blocking the hole! */
                <ToonMesh geometry={<sphereGeometry args={[0.085, 12, 12]} />} color="#4A2C1D" position={[0, 0.02, 0.02]} outlineScale={1.1} />
              ) : (
                /* Animated Flame Cone shooting up from jet! */
                <mesh position={[0, (isBlue ? 0.24 : 0.34) * flicker, 0.02]}>
                  <coneGeometry args={[isBlue ? 0.075 : 0.105, (isBlue ? 0.48 : 0.66) * flicker, 10]} />
                  <meshBasicMaterial color={isBlue ? (ni % 2 === 0 ? '#228BE6' : '#74C0FC') : (ni % 2 === 0 ? '#FF7B00' : '#FFD000')} />
                </mesh>
              )}
              {/* Rising Cyan Oxygen Bubbles when Clean Blue, or Black Soot Specks when Orange! */}
              <mesh position={[0, (isBlue ? -0.34 : 0.36) + ((frame * 0.03 + ni * 0.2) % 0.28), 0.05]}>
                <sphereGeometry args={[0.042, 10, 10]} />
                <meshBasicMaterial color={isBlue ? '#6DF2B8' : '#334155'} />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
};

/** Set 3 Episode 11: Studio Cerah Perbandingan 2 Kartu 3D Kompor Gas (terangkat rapi di y=2.52!). */
export const StoveCompare11Set3D: React.FC<{
  frame: number;
  mode?: 'orangeVsBlue' | 'cleanAndAirShutter';
}> = ({ frame, mode = 'orangeVsBlue' }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const leftTex = useMemo(
    () => createStoveCardTexture(mode === 'orangeVsBlue' ? 'badOrange' : 'brushBurner'),
    [mode],
  );
  const rightTex = useMemo(
    () => createStoveCardTexture(mode === 'orangeVsBlue' ? 'goodBlue' : 'airAndRegulator'),
    [mode],
  );

  const buntingCols = ['#1C7ED6', '#FFD93D', '#FF922B', '#238F6D', '#FF6B6B'];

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

/** Set 4 Episode 11: Papan Tulis Putih Signature (terangkat rapi di y=2.54 bebas halangan!). */
export const WhiteboardStove11Set3D: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const boardTex = useMemo(
    () => createWhiteboardStove11Texture(Math.floor(localFrame / 2) * 2),
    [Math.floor(localFrame / 2)],
  );
  const buntingCols = ['#1C7ED6', '#FFE066', '#238F6D', '#FF922B', '#4D96FF'];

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
