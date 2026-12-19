import React, { useMemo } from 'react';
import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { PlnMeterBox3D, WallClock3D } from './DioramaProps3D';
import {
  createComparePlaqueTexture,
  createFridgeDoorLedTexture,
  createFridgeMagnetNoteTexture,
  createThermalBlueprintTexture,
  createWhiteboardFridgeTexture,
  getKitchenTileWallTexture,
} from './ep05Textures';
import { ToonMesh } from './ExplainerStickman3D';
import { getBlueprintGridTexture, getPlasterWallTexture, getWoodFloorTexture } from './toonMaterials';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Hero 3D 2-Door Refrigerator with Animated Hinged Door, Interior Shelves, Water Bottles & Cold Waterfall! */
export const HeroFridge3D: React.FC<{
  position: [number, number, number];
  frame: number;
  doorOpenRatio?: number;
  fillMode: 'empty' | 'ideal75' | 'blocked100';
  tempC?: number;
  showColdWaterfall?: boolean;
  showWarmAirIn?: boolean;
  compressorShake?: boolean;
  scale?: number;
}> = ({
  position,
  frame,
  doorOpenRatio = 0,
  fillMode,
  tempC = 8,
  showColdWaterfall = false,
  showWarmAirIn = false,
  compressorShake = false,
  scale = 1,
}) => {
  const ledMode = fillMode === 'ideal75' ? 'idealSave' : fillMode === 'blocked100' ? 'blocked100' : 'emptyWaste';
  const ledTex = useMemo(
    () => createFridgeDoorLedTexture(tempC, ledMode),
    [Math.round(tempC), ledMode],
  );
  const noteTex = useMemo(
    () =>
      createFridgeMagnetNoteTexture(
        fillMode === 'ideal75' ? 'ISI IDEAL' : fillMode === 'blocked100' ? 'PENUH 100%' : 'ISI KULKAS:',
        fillMode === 'ideal75' ? '75% HEMAT!' : fillMode === 'blocked100' ? 'ANGIN MAMPET' : '1 BOTOL + SAMBAL',
        fillMode !== 'ideal75',
      ),
    [fillMode],
  );

  const shakeX = compressorShake ? Math.sin(frame * 2.4) * 0.032 : 0;
  const shakeZ = compressorShake ? Math.cos(frame * 2.1) * 0.015 : 0;
  const doorAngle = -Math.max(0, Math.min(1, doorOpenRatio)) * 1.42;

  return (
    <group position={[position[0] + shakeX, position[1], position[2] + shakeZ]} scale={[scale, scale, scale]}>
      {/* Main Fridge Cabinet Shell */}
      <ToonMesh
        geometry={<boxGeometry args={[1.38, 2.55, 1.05]} />}
        color="#DCE7EE"
        position={[0, 1.28, -0.06]}
        outlineScale={[1.03, 1.02, 1.04]}
      />

      {/* Glowing Interior Cavity (recessed cleanly behind closed door at z=0.56!) */}
      <mesh position={[0, 1.0, 0.47]}>
        <planeGeometry args={[1.18, 1.56]} />
        <meshBasicMaterial color={fillMode === 'ideal75' ? '#C9F2FF' : '#EBF7FC'} />
      </mesh>
      {/* Rear Cold Air Vent Grilles inside back wall */}
      {[-0.22, 0.22].map((vx, i) => (
        <mesh key={i} position={[vx, 1.38, 0.476]}>
          <planeGeometry args={[0.26, 0.14]} />
          <meshBasicMaterial color="#3CC6D6" />
        </mesh>
      ))}

      {/* 3 Interior Glass Shelves (hidden cleanly behind closed door unless open!) */}
      {doorOpenRatio > 0.04 &&
        [0.62, 1.02, 1.42].map((sy, idx) => (
          <mesh key={idx} position={[0, sy, 0.48]}>
            <boxGeometry args={[1.16, 0.035, 0.12]} />
            <meshBasicMaterial color="#7EC4D9" />
          </mesh>
        ))}

      {/* Interior Contents rendered cleanly inside cavity when door is opening/open! */}
      {doorOpenRatio > 0.04 && fillMode === 'empty' && (
        <>
          <ToonMesh
            geometry={<cylinderGeometry args={[0.07, 0.07, 0.28, 14]} />}
            color="#5AD3F0"
            position={[-0.32, 0.78, 0.49]}
            outlineScale={1.15}
          />
          <ToonMesh
            geometry={<cylinderGeometry args={[0.065, 0.065, 0.14, 14]} />}
            color="#CA2C26"
            position={[0.28, 1.11, 0.49]}
            outlineScale={1.18}
          />
        </>
      )}

      {doorOpenRatio > 0.04 && fillMode === 'ideal75' && (
        <>
          {[-0.38, -0.18, 0.04, 0.28].map((bx, i) => (
            <group key={i} position={[bx, 0.79, 0.49]}>
              <ToonMesh geometry={<cylinderGeometry args={[0.075, 0.075, 0.29, 14]} />} color="#3CC6D6" outlineScale={1.14} />
              <ToonMesh geometry={<cylinderGeometry args={[0.038, 0.038, 0.06, 12]} />} color="#FFFFFF" position={[0, 0.17, 0]} outlineScale={1.2} />
            </group>
          ))}
          <ToonMesh geometry={<boxGeometry args={[0.34, 0.2, 0.14]} />} color="#4BB87E" position={[-0.28, 1.14, 0.49]} outlineScale={1.1} />
          <ToonMesh geometry={<boxGeometry args={[0.34, 0.2, 0.14]} />} color="#F4C95D" position={[0.24, 1.14, 0.49]} outlineScale={1.1} />
          <ToonMesh geometry={<boxGeometry args={[0.36, 0.22, 0.14]} />} color="#E68945" position={[-0.18, 1.55, 0.49]} outlineScale={1.1} />
          <ToonMesh geometry={<sphereGeometry args={[0.11, 14, 12]} />} color="#E0433E" position={[0.28, 1.54, 0.49]} outlineScale={1.14} />
        </>
      )}

      {doorOpenRatio > 0.04 && fillMode === 'blocked100' && (
        <>
          {[0.76, 1.16, 1.56].map((ry, r) =>
            [-0.36, 0, 0.36].map((rx, c) => (
              <ToonMesh
                key={`${r}-${c}`}
                geometry={<boxGeometry args={[0.34, 0.32, 0.16]} />}
                color={(r + c) % 2 === 0 ? '#D6453D' : '#D99330'}
                position={[rx, ry, 0.49]}
                outlineScale={1.08}
              />
            )),
          )}
        </>
      )}

      {/* Upper Freezer Door (closed sleek steel-cream) */}
      <ToonMesh
        geometry={<boxGeometry args={[1.34, 0.66, 0.09]} />}
        color="#EBF2F7"
        position={[0, 2.2, 0.56]}
        outlineScale={[1.03, 1.05, 1.2]}
      />
      {/* Upper Door Handle */}
      <ToonMesh
        geometry={<boxGeometry args={[0.06, 0.36, 0.08]} />}
        color="#6E7F8D"
        position={[0.56, 2.18, 0.63]}
        outlineScale={1.18}
      />

      {/* Lower Main Fridge Door Pivoting on Left Hinge! */}
      <group position={[-0.67, 0.96, 0.56]} rotation={[0, doorAngle, 0]}>
        <ToonMesh
          geometry={<boxGeometry args={[1.34, 1.72, 0.09]} />}
          color="#EBF2F7"
          position={[0.67, 0, 0]}
          outlineScale={[1.03, 1.03, 1.2]}
        />
        {/* Handle on right edge */}
        <ToonMesh
          geometry={<boxGeometry args={[0.06, 0.52, 0.08]} />}
          color="#6E7F8D"
          position={[1.23, 0.42, 0.07]}
          outlineScale={1.18}
        />
        {/* Digital LED Display mounted on upper-center of door */}
        <mesh position={[0.64, 0.36, 0.052]}>
          <planeGeometry args={[0.78, 0.64]} />
          <meshBasicMaterial map={ledTex} />
        </mesh>
        {/* Magnet Sticky Note on lower part of door */}
        <mesh position={[0.64, -0.34, 0.052]} rotation={[0, 0, -0.05]}>
          <planeGeometry args={[0.58, 0.45]} />
          <meshBasicMaterial map={noteTex} />
        </mesh>
      </group>

      {/* Cascading Cold-Air Waterfall Particles Spilling Out onto Kitchen Floor! */}
      {showColdWaterfall &&
        Array.from({ length: 12 }).map((_, i) => {
          const cycle = ((frame * 0.032 + i * 0.19) % 1);
          const px = -0.35 + ((i * 37) % 70) / 100;
          const py = 1.48 - cycle * 1.42;
          const pz = 0.6 + Math.pow(cycle, 1.2) * 0.85;
          const rad = 0.1 + Math.sin(cycle * Math.PI) * 0.07;
          return (
            <mesh key={i} position={[px, py, pz]}>
              <sphereGeometry args={[rad, 12, 10]} />
              <meshBasicMaterial color={i % 2 === 0 ? '#6CE6F5' : '#A9F2FF'} transparent opacity={0.78 * (1 - cycle * 0.45)} />
            </mesh>
          );
        })}

      {/* Warm Orange Kitchen Air Arrows Rushing IN at the Top! */}
      {showWarmAirIn &&
        Array.from({ length: 6 }).map((_, i) => {
          const cycle = (frame * 0.038 + i * 0.23) % 1;
          const px = -0.22 + ((i * 29) % 52) / 100;
          const py = 1.62 - cycle * 0.28;
          const pz = 1.48 - cycle * 0.94;
          return (
            <ToonMesh
              key={i}
              geometry={<coneGeometry args={[0.072, 0.22, 8]} />}
              color={i % 2 === 0 ? '#FF6B35' : '#FF3E3E'}
              position={[px, py, pz]}
              rotation={[-Math.PI / 2, 0, 0]}
              outlineScale={1.15}
            />
          );
        })}

      {/* Strain Red Heat Arcs when Compressor Overworked! */}
      {compressorShake && (
        <group position={[0, 2.75, 0.1]}>
          {[-0.45, 0, 0.45].map((sx, i) => (
            <ToonMesh
              key={i}
              geometry={<boxGeometry args={[0.08, 0.28, 0.08]} />}
              color="#FF3B3B"
              position={[sx, Math.abs(Math.sin(frame * 0.35 + i)) * 0.18, 0]}
              rotation={[0, 0, sx * -0.5]}
              outlineScale={1.15}
            />
          ))}
        </group>
      )}
    </group>
  );
};

/** Set 1 Episode 5: Dapur Indonesia Cerah + Hero Kulkas 3D + Meteran Listrik + Mode Tengah Malam! */
export const KitchenFridgeSet3D: React.FC<{
  frame: number;
  clockMinutes?: number;
  doorOpenRatio?: number;
  fillMode: 'empty' | 'ideal75' | 'blocked100';
  tempC?: number;
  showColdWaterfall?: boolean;
  showWarmAirIn?: boolean;
  compressorShake?: boolean;
  showPlnMeter?: boolean;
  meterKwh?: number;
  meterAlarm?: boolean;
  midnightMode?: boolean;
}> = ({
  frame,
  clockMinutes = 615,
  doorOpenRatio = 0,
  fillMode,
  tempC = 8,
  showColdWaterfall = false,
  showWarmAirIn = false,
  compressorShake = false,
  showPlnMeter = false,
  meterKwh = 94.2,
  meterAlarm = false,
  midnightMode = false,
}) => {
  const kitchenWall = useMemo(() => getKitchenTileWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);

  return (
    <group>
      {/* Back & Side Kitchen Tiled Walls */}
      <mesh position={[0, 2.5, -2.35]} receiveShadow>
        <planeGeometry args={[12, 5.5]} />
        <meshStandardMaterial map={kitchenWall} color={midnightMode ? '#6B7E9E' : '#FFFFFF'} roughness={0.9} />
      </mesh>
      <mesh position={[-4.6, 2.5, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={kitchenWall} color={midnightMode ? '#6B7E9E' : '#FFFFFF'} roughness={0.9} />
      </mesh>
      <mesh position={[4.6, 2.5, 0.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={kitchenWall} color={midnightMode ? '#6B7E9E' : '#FFFFFF'} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 7.5]} />
        <meshStandardMaterial map={floorTex} color={midnightMode ? '#6C7A96' : '#FFFFFF'} roughness={0.88} />
      </mesh>
      <ToonMesh
        geometry={<boxGeometry args={[12, 0.32, 0.4]} />}
        color={EXPLAINER_TOKENS.worlds.interior.ceilingWood}
        position={[0, 4.9, -1.6]}
        outlineScale={[1.01, 1.08, 1.08]}
      />

      {/* Wall Clock */}
      <WallClock3D position={[-1.25, 3.65, -2.26]} minutes={clockMinutes} radius={0.38} />

      {/* Kitchen Window (Blue Daylight vs Starry Midnight!) */}
      <group position={[1.45, 2.95, -2.26]}>
        <ToonMesh geometry={<boxGeometry args={[1.18, 1.24, 0.1]} />} color="#5D361C" outlineScale={1.05} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.02, 1.08]} />
          <meshBasicMaterial color={midnightMode ? '#142442' : '#CBE7F8'} />
        </mesh>
        {midnightMode && (
          <mesh position={[0.25, 0.25, 0.062]}>
            <circleGeometry args={[0.14, 18]} />
            <meshBasicMaterial color="#FFF0A8" />
          </mesh>
        )}
      </group>

      {/* Kitchen Wooden Countertop on Left Side */}
      <group position={[-1.95, 0, -1.35]}>
        <ToonMesh geometry={<boxGeometry args={[1.65, 1.02, 0.88]} />} color="#754722" position={[0, 0.51, 0]} outlineScale={1.04} />
        <ToonMesh geometry={<boxGeometry args={[1.74, 0.1, 0.96]} />} color="#E6DFD1" position={[0, 1.06, 0]} outlineScale={1.04} />
        {/* Teal Kettle */}
        <ToonMesh geometry={<cylinderGeometry args={[0.15, 0.19, 0.26, 16]} />} color="#369A82" position={[0.2, 1.24, 0.05]} outlineScale={1.1} />
      </group>

      {/* Optional PLN Meter on Right Wall */}
      {showPlnMeter && (
        <PlnMeterBox3D
          position={[1.38, 1.95, -2.18]}
          kwh={meterKwh}
          isAlarm={meterAlarm}
          frame={frame}
          scale={0.85}
        />
      )}

      {/* Hero 3D Refrigerator Centerpiece */}
      <HeroFridge3D
        position={[0.0, 0, -1.25]}
        frame={frame}
        doorOpenRatio={doorOpenRatio}
        fillMode={fillMode}
        tempC={tempC}
        showColdWaterfall={showColdWaterfall}
        showWarmAirIn={showWarmAirIn}
        compressorShake={compressorShake}
        scale={1.05}
      />

      {/* Midnight Open-Fridge Bright Light Pool on Floor! */}
      {midnightMode && doorOpenRatio > 0.2 && (
        <mesh position={[0.15, 0.02, 0.25]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.65, 28]} />
          <meshBasicMaterial color="#DFF6FF" transparent opacity={0.34} />
        </mesh>
      )}
    </group>
  );
};

/**
 * Set 2 Episode 5: CAMERA POV FROM INSIDE THE REFRIGERATOR LOOKING OUT!
 * Viewer sits behind the fridge shelves watching Bapak open the door while cold icy clouds pour past!
 */
export const FridgeInteriorPovSet3D: React.FC<{
  frame: number;
  doorOpenRatio: number;
}> = ({ frame, doorOpenRatio }) => {
  const kitchenWall = useMemo(() => getKitchenTileWallTexture(), []);
  const doorAngle = Math.max(0, Math.min(1, doorOpenRatio)) * 1.48;

  return (
    <group>
      {/* Distant Bright Kitchen Wall seen OUTSIDE the open fridge! */}
      <mesh position={[0, 2.2, -3.2]}>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial map={kitchenWall} roughness={0.95} />
      </mesh>
      <mesh position={[0, -0.2, -1.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial color="#A98C6D" roughness={0.9} />
      </mesh>

      {/* Foreground Fridge Interior Tunnel Walls Framing the Camera! */}
      {/* Left Interior Wall */}
      <ToonMesh geometry={<boxGeometry args={[0.14, 3.2, 2.6]} />} color="#DCEEF5" position={[-1.32, 1.5, 1.1]} outlineScale={1.03} />
      {/* Right Interior Wall */}
      <ToonMesh geometry={<boxGeometry args={[0.14, 3.2, 2.6]} />} color="#DCEEF5" position={[1.32, 1.5, 1.1]} outlineScale={1.03} />
      {/* Ceiling Fridge Light Strip */}
      <ToonMesh geometry={<boxGeometry args={[2.75, 0.16, 2.6]} />} color="#EBF7FC" position={[0, 2.98, 1.1]} outlineScale={1.03} />
      <mesh position={[0, 2.86, 0.85]}>
        <boxGeometry args={[1.4, 0.08, 0.45]} />
        <meshBasicMaterial color="#FFF8D6" />
      </mesh>
      {/* Bottom Foreground Glass Shelf Right Under Camera */}
      <ToonMesh geometry={<boxGeometry args={[2.55, 0.09, 1.5]} />} color="#9AD9EC" position={[0, 0.56, 1.25]} outlineScale={1.03} />

      {/* Lonely Water Bottle + Tiny Red Sambal Jar sitting on the Foreground Shelf! */}
      <group position={[-0.78, 0.88, 1.05]}>
        <ToonMesh geometry={<cylinderGeometry args={[0.13, 0.13, 0.52, 16]} />} color="#4CD0EC" outlineScale={1.1} />
        <ToonMesh geometry={<cylinderGeometry args={[0.06, 0.06, 0.1, 12]} />} color="#FFFFFF" position={[0, 0.3, 0]} outlineScale={1.15} />
      </group>
      <group position={[0.76, 0.74, 1.12]}>
        <ToonMesh geometry={<cylinderGeometry args={[0.12, 0.12, 0.26, 16]} />} color="#CA2C26" outlineScale={1.12} />
        <ToonMesh geometry={<cylinderGeometry args={[0.13, 0.13, 0.07, 16]} />} color="#F4C95D" position={[0, 0.15, 0]} outlineScale={1.12} />
      </group>

      {/* Swinging Fridge Door Opening Wide Outward to Reveal Bapak! */}
      <group position={[1.28, 1.55, -0.15]} rotation={[0, -doorAngle, 0]}>
        <ToonMesh geometry={<boxGeometry args={[2.56, 2.85, 0.14]} />} color="#CFE5EE" position={[-1.28, 0, 0]} outlineScale={1.03} />
        {/* Empty plastic door rack */}
        <ToonMesh geometry={<boxGeometry args={[2.1, 0.16, 0.22]} />} color="#A2D6E8" position={[-1.28, -0.55, 0.14]} outlineScale={1.05} />
      </group>

      {/* Cold Blue Mist Clouds Pouring Outward Along Lower Shelf & Sides (never blocking Bapak's face!) */}
      {doorOpenRatio > 0.25 &&
        Array.from({ length: 10 }).map((_, i) => {
          const cycle = (frame * 0.035 + i * 0.17) % 1;
          const side = i % 2 === 0 ? -1 : 1;
          const cx = side * (0.58 + (i % 3) * 0.18);
          const cy = 1.15 - cycle * 0.92;
          const cz = 0.85 - cycle * 1.25;
          return (
            <mesh key={i} position={[cx, cy, cz]}>
              <sphereGeometry args={[0.13 + Math.sin(cycle * Math.PI) * 0.06, 12, 10]} />
              <meshBasicMaterial color="#7DE8F7" transparent opacity={0.56 * (1 - cycle * 0.5)} />
            </mesh>
          );
        })}
    </group>
  );
};

/** Set 3 Episode 5: 3D Split-Stage Side-by-Side Cutaway Comparison (KOSONG 10% vs IDEAL 75%)! */
export const FridgeCompare3DSet: React.FC<{
  frame: number;
  highlightRight?: boolean;
}> = ({ frame, highlightRight = false }) => {
  const gridTex = useMemo(() => getBlueprintGridTexture(), []);
  const plaqueLeft = useMemo(() => createComparePlaqueTexture('empty10'), []);
  const plaqueRight = useMemo(() => createComparePlaqueTexture('ideal75'), []);

  const leftShake = Math.sin(frame * 2.5) * 0.032;
  const rightPulse = highlightRight ? 1.04 + Math.sin(frame * 0.18) * 0.03 : 1.0;

  return (
    <group>
      <mesh position={[0, 2.2, -2.8]}>
        <planeGeometry args={[14, 14]} />
        <meshBasicMaterial map={gridTex} />
      </mesh>

      {/* Center Dividing Line */}
      <mesh position={[0, 1.85, -1.2]}>
        <boxGeometry args={[0.04, 3.8, 0.04]} />
        <meshBasicMaterial color="#9BC8F5" />
      </mesh>

      {/* LEFT CUTAWAY FRIDGE: KOSONG 10% (Shaking Red Compressor!) */}
      <group position={[-0.74 + leftShake, 0.42, -0.35]} scale={[0.82, 0.82, 0.82]}>
        {/* Plaque overhead */}
        <group position={[0, 2.66, 0.15]}>
          <mesh>
            <planeGeometry args={[1.48, 0.62]} />
            <meshBasicMaterial map={plaqueLeft} />
          </mesh>
          <mesh position={[0, 0, -0.01]}>
            <boxGeometry args={[1.52, 0.66, 0.01]} />
            <meshBasicMaterial color={INK} />
          </mesh>
        </group>

        {/* Mini Fridge Cutaway Box */}
        <ToonMesh geometry={<boxGeometry args={[1.08, 1.88, 0.72]} />} color="#E5ECF2" position={[0, 1.15, 0]} outlineScale={1.04} />
        <mesh position={[0, 1.2, 0.368]}>
          <planeGeometry args={[0.92, 1.48]} />
          <meshBasicMaterial color="#FFF0ED" />
        </mesh>
        {/* Bare shelves + swirling orange heat */}
        {[0.88, 1.32].map((sy, i) => (
          <mesh key={i} position={[0, sy, 0.38]}>
            <boxGeometry args={[0.88, 0.035, 0.12]} />
            <meshBasicMaterial color="#B5C5D1" />
          </mesh>
        ))}
        {/* Lone bottle */}
        <ToonMesh geometry={<cylinderGeometry args={[0.06, 0.06, 0.22, 12]} />} color="#5AD3F0" position={[-0.22, 1.02, 0.4]} outlineScale={1.15} />
        {/* Pulsing Overheated Red Compressor Block at Base */}
        <ToonMesh
          geometry={<cylinderGeometry args={[0.22, 0.24, 0.26, 16]} />}
          color={Math.floor(frame / 6) % 2 === 0 ? '#FF3A3A' : '#CA2C26'}
          position={[0, 0.22, 0.2]}
          rotation={[0, 0, Math.PI / 2]}
          outlineScale={1.1}
        />
        {/* Escaping cold dots */}
        {Array.from({ length: 5 }).map((_, i) => {
          const c = (frame * 0.04 + i * 0.2) % 1;
          return (
            <mesh key={i} position={[-0.2 + i * 0.1, 1.3 - c * 1.15, 0.45 + c * 0.45]}>
              <sphereGeometry args={[0.08, 10, 10]} />
              <meshBasicMaterial color="#FF6B35" transparent opacity={0.85 * (1 - c * 0.5)} />
            </mesh>
          );
        })}
      </group>

      {/* RIGHT CUTAWAY FRIDGE: IDEAL 75% (Glowing Cyan Thermal Mass Batteries!) */}
      <group position={[0.74, 0.42, -0.35]} scale={[0.82 * rightPulse, 0.82 * rightPulse, 0.82 * rightPulse]}>
        {/* Plaque overhead */}
        <group position={[0, 2.66, 0.15]}>
          <mesh>
            <planeGeometry args={[1.48, 0.62]} />
            <meshBasicMaterial map={plaqueRight} />
          </mesh>
          <mesh position={[0, 0, -0.01]}>
            <boxGeometry args={[1.52, 0.66, 0.01]} />
            <meshBasicMaterial color={INK} />
          </mesh>
        </group>

        <ToonMesh geometry={<boxGeometry args={[1.08, 1.88, 0.72]} />} color="#E5ECF2" position={[0, 1.15, 0]} outlineScale={1.04} />
        <mesh position={[0, 1.2, 0.368]}>
          <planeGeometry args={[0.92, 1.48]} />
          <meshBasicMaterial color="#CCF4FF" />
        </mesh>
        {[0.88, 1.32].map((sy, i) => (
          <mesh key={i} position={[0, sy, 0.38]}>
            <boxGeometry args={[0.88, 0.035, 0.12]} />
            <meshBasicMaterial color="#6CE6F5" />
          </mesh>
        ))}
        {/* 4 Glowing Cyan Water Bottles + Food Boxes (75% ideal!) */}
        {[-0.28, -0.1, 0.08, 0.26].map((bx, i) => (
          <ToonMesh
            key={i}
            geometry={<cylinderGeometry args={[0.06, 0.06, 0.25, 12]} />}
            color="#2EC7E0"
            position={[bx, 1.03, 0.4]}
            outlineScale={1.14}
          />
        ))}
        <ToonMesh geometry={<boxGeometry args={[0.3, 0.2, 0.14]} />} color="#36C986" position={[-0.2, 1.46, 0.4]} outlineScale={1.1} />
        <ToonMesh geometry={<boxGeometry args={[0.3, 0.2, 0.14]} />} color="#F4C95D" position={[0.2, 1.46, 0.4]} outlineScale={1.1} />
        {/* Calm Cool Green Compressor Block at Base */}
        <ToonMesh
          geometry={<cylinderGeometry args={[0.22, 0.24, 0.26, 16]} />}
          color="#2FA36B"
          position={[0, 0.22, 0.2]}
          rotation={[0, 0, Math.PI / 2]}
          outlineScale={1.1}
        />
      </group>
    </group>
  );
};

/** Set 4 Episode 5: Blueprint X-Ray Panel (Thermal Mass / Blocked 100% Vents) + Orbiting Ice Crystals! */
export const BlueprintThermalSet3D: React.FC<{
  frame: number;
  progress: number;
  mode: 'thermalMass' | 'blocked100';
}> = ({ frame, progress, mode }) => {
  const gridTex = useMemo(() => getBlueprintGridTexture(), []);
  const panelTex = useMemo(
    () => createThermalBlueprintTexture(progress, mode),
    [Math.round(progress * 24), mode],
  );

  return (
    <group>
      <mesh position={[0, 2.2, -2.8]}>
        <planeGeometry args={[14, 14]} />
        <meshBasicMaterial map={gridTex} />
      </mesh>
      <group
        position={[0, 2.22, -0.4]}
        rotation={[Math.sin(frame * 0.05) * 0.035, Math.sin(frame * 0.045) * 0.08, 0]}
      >
        <ToonMesh
          geometry={<boxGeometry args={[2.16, 2.76, 0.14]} />}
          color={mode === 'thermalMass' ? '#3CC6D6' : '#E0433E'}
          outlineScale={1.03}
        />
        <mesh position={[0, 0, 0.078]}>
          <planeGeometry args={[2.06, 2.66]} />
          <meshBasicMaterial map={panelTex} />
        </mesh>
      </group>
      {/* Orbiting 3D Icy Crystals Framing Outer Border (behind panel plane so text stays 100% readable!) */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = frame * 0.05 + (i * Math.PI * 2) / 6;
        return (
          <ToonMesh
            key={i}
            geometry={<octahedronGeometry args={[0.13, 0]} />}
            color={mode === 'thermalMass' ? (i % 2 === 0 ? '#6CE6F5' : '#36E29B') : i % 2 === 0 ? '#FF5959' : '#FFE84A'}
            position={[Math.cos(angle) * 1.48, 2.24 + Math.sin(angle * 1.2) * 1.25, -0.78]}
            rotation={[frame * 0.07, frame * 0.1, 0]}
            outlineScale={1.16}
          />
        );
      })}
    </group>
  );
};

/** Set 5 Episode 5: Signature Whiteboard Penutup ("TRIK KULKAS HEMAT") + Bunting + 10 Pop Bubbles! */
export const WhiteboardFridgeSet3D: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const boardTex = useMemo(() => createWhiteboardFridgeTexture(localFrame), [localFrame]);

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
