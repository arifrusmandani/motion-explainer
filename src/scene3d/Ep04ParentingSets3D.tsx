import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { WallClock3D } from './DioramaProps3D';
import {
  createBrainFilterTexture,
  createFlipCardTexture,
  createForbiddenCookieJarTexture,
  createMysteryParcelTexture,
  createRedButtonPlaqueTexture,
  createSpringBadgeTexture,
  createTypewriter1966PaperTexture,
  createWhiteboardParentingTexture,
  getVintageLabWallTexture,
} from './ep04Textures';
import { ToonMesh } from './ExplainerStickman3D';
import {
  getBatikGoldTexture,
  getBlueprintGridTexture,
  getPlasterWallTexture,
  getWoodFloorTexture,
} from './toonMaterials';

const INK = EXPLAINER_TOKENS.outline.ink;

/** Hero Prop Toples Kue Raksasa ("DILARANG SENTUH!") di atas meja batik. */
export const HeroCookieJar3D: React.FC<{
  position: [number, number, number];
  frame: number;
  alertRed: boolean;
  lidTilt?: boolean;
  glowHalo?: boolean;
  scale?: number;
}> = ({ position, frame, alertRed, lidTilt = false, glowHalo = false, scale = 1 }) => {
  const labelTex = useMemo(() => createForbiddenCookieJarTexture(alertRed), [alertRed]);
  const pulse = glowHalo ? 1 + Math.sin(frame * 0.25) * 0.06 : 1;
  const lidAngle = lidTilt ? 0.34 + Math.sin(frame * 0.22) * 0.08 : 0;

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Glass Jar Body */}
      <ToonMesh
        geometry={<cylinderGeometry args={[0.38, 0.36, 0.76, 24]} />}
        color="#E8F4FA"
        outlineScale={[1.06, 1.04, 1.06]}
      />
      {/* Visible Cookies stacked inside top edge */}
      {[-0.14, 0.14, 0, -0.08, 0.09].map((cx, i) => (
        <ToonMesh
          key={i}
          geometry={<cylinderGeometry args={[0.13, 0.13, 0.06, 14]} />}
          color={i % 2 === 0 ? '#A96B33' : '#8D5222'}
          position={[cx, -0.18 + i * 0.11, i % 2 === 0 ? 0.14 : -0.08]}
          rotation={[0.2, i * 0.8, 0.15]}
          outlineScale={1.12}
        />
      ))}

      {/* Crisp Curved/Front Warning Label Sticker */}
      <group position={[0, -0.02, 0.385]} scale={[pulse, pulse, 1]}>
        <mesh>
          <planeGeometry args={[0.64, 0.42]} />
          <meshBasicMaterial map={labelTex} />
        </mesh>
        <mesh position={[0, 0, -0.008]}>
          <boxGeometry args={[0.66, 0.44, 0.01]} />
          <meshBasicMaterial color={INK} />
        </mesh>
      </group>

      {/* Red / Green Dome Lid (can tilt open slightly!) */}
      <group position={[0, 0.42, 0]} rotation={[0, 0, lidAngle]}>
        <ToonMesh
          geometry={<cylinderGeometry args={[0.41, 0.41, 0.11, 24]} />}
          color={alertRed ? '#CA2C26' : '#2FA36B'}
          outlineScale={[1.06, 1.15, 1.06]}
        />
        <ToonMesh
          geometry={<sphereGeometry args={[0.11, 16, 14]} />}
          color="#F4C95D"
          position={[0, 0.11, 0]}
          outlineScale={1.16}
        />
      </group>

      {/* Pulsing Crimson Temptation Ring Halo cleanly behind jar when alert! */}
      {glowHalo && (
        <group position={[0, 0.08, -0.24]} rotation={[0, 0, frame * 0.05]}>
          <mesh scale={[pulse * 1.06, pulse * 1.06, 1]}>
            <ringGeometry args={[0.48, 0.55, 28]} />
            <meshBasicMaterial color="#FF4747" transparent opacity={0.68} side={THREE.DoubleSide} />
          </mesh>
          <mesh scale={[pulse * 1.24, pulse * 1.24, 1]}>
            <ringGeometry args={[0.58, 0.63, 28]} />
            <meshBasicMaterial color="#FFE84A" transparent opacity={0.5} side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/** Set 1 Episode 4: Ruang Keluarga Indonesia (Toples Kue Terlarang + Sudut Mainan + Paket Bapak). */
export const FamilyRoom4Set3D: React.FC<{
  frame: number;
  clockMinutes?: number;
  cookieJarAlert?: boolean;
  cookieJarLidTilt?: boolean;
  showForbiddenSignGlow?: boolean;
  showMysteryParcel?: boolean;
  showToysTidy?: boolean;
}> = ({
  frame,
  clockMinutes = 930,
  cookieJarAlert = true,
  cookieJarLidTilt = false,
  showForbiddenSignGlow = false,
  showMysteryParcel = false,
  showToysTidy = false,
}) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const batikTex = useMemo(() => getBatikGoldTexture(), []);
  const parcelTex = useMemo(() => (showMysteryParcel ? createMysteryParcelTexture() : null), [showMysteryParcel]);

  // Parcel playful drop-in bounce when Bapak puts it on the table
  const parcelDropY = showMysteryParcel
    ? interpolate(frame, [0, 14], [2.4, 1.04], {
        easing: Easing.bounce,
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1.04;

  return (
    <group>
      {/* Back & Side Walls */}
      <mesh position={[0, 2.5, -2.4]} receiveShadow>
        <planeGeometry args={[12, 5.4]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      <mesh position={[-4.8, 2.5, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.4]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      <mesh position={[4.8, 2.5, 0.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.4]} />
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

      {/* Analog Wall Clock */}
      <WallClock3D position={[-1.08, 3.62, -2.32]} minutes={clockMinutes} radius={0.39} />

      {/* Warm Sunny Window on Right-Back Wall */}
      <group position={[1.15, 2.55, -2.32]}>
        <ToonMesh geometry={<boxGeometry args={[1.25, 1.48, 0.1]} />} color="#6B3F1E" outlineScale={1.05} />
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.08, 1.32]} />
          <meshBasicMaterial color="#CBE7F8" />
        </mesh>
        {/* Window cross mullions */}
        <mesh position={[0, 0, 0.064]}>
          <boxGeometry args={[0.06, 1.34, 0.02]} />
          <meshBasicMaterial color="#5D361C" />
        </mesh>
        <mesh position={[0, 0.05, 0.064]}>
          <boxGeometry args={[1.1, 0.06, 0.02]} />
          <meshBasicMaterial color="#5D361C" />
        </mesh>
      </group>

      {/* Cozy Family Framed Wall Art */}
      <group position={[-0.1, 3.42, -2.32]}>
        <ToonMesh geometry={<boxGeometry args={[0.88, 0.66, 0.07]} />} color="#5D361C" outlineScale={1.06} />
        <mesh position={[0, 0, 0.042]}>
          <planeGeometry args={[0.76, 0.54]} />
          <meshBasicMaterial color="#EFE3C8" />
        </mesh>
        {/* Simple happy sun & house doodle inside frame */}
        <mesh position={[0.18, 0.1, 0.048]}>
          <circleGeometry args={[0.09, 16]} />
          <meshBasicMaterial color="#F4C95D" />
        </mesh>
        <mesh position={[-0.12, -0.06, 0.048]}>
          <planeGeometry args={[0.26, 0.22]} />
          <meshBasicMaterial color="#369A82" />
        </mesh>
      </group>

      {/* Soft Family Room Rug */}
      <mesh position={[0, 0.015, 0.15]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.05, 32]} />
        <meshStandardMaterial color="#D8C39E" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.018, 0.15]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.82, 1.98, 32]} />
        <meshBasicMaterial color="#369A82" />
      </mesh>

      {/* Indonesian Living Room Center Table with Batik Cloth */}
      <group position={[0, 0, 0.12]}>
        <ToonMesh
          geometry={<boxGeometry args={[1.68, 0.12, 0.96]} />}
          color="#6F4121"
          position={[0, 0.66, 0]}
          outlineScale={[1.03, 1.15, 1.04]}
        />
        {/* Batik gold table runner */}
        <mesh position={[0, 0.728, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.52, 0.82]} />
          <meshStandardMaterial map={batikTex} roughness={0.85} />
        </mesh>
        {/* Table legs */}
        {[
          [-0.72, 0.33, -0.36],
          [0.72, 0.33, -0.36],
          [-0.72, 0.33, 0.36],
          [0.72, 0.33, 0.36],
        ].map(([lx, ly, lz], i) => (
          <ToonMesh
            key={i}
            geometry={<boxGeometry args={[0.1, 0.66, 0.1]} />}
            color="#583017"
            position={[lx, ly, lz]}
            outlineScale={[1.2, 1.03, 1.2]}
          />
        ))}
      </group>

      {/* Hero Anchor Cookie Jar (Center when no parcel, shifted slightly left when parcel arrives!) */}
      <HeroCookieJar3D
        position={[showMysteryParcel ? -0.46 : 0, 1.1, 0.12]}
        frame={frame}
        alertRed={cookieJarAlert}
        lidTilt={cookieJarLidTilt}
        glowHalo={showForbiddenSignGlow}
        scale={showMysteryParcel ? 0.88 : 1.05}
      />

      {/* Bapak's Mystery Wrapped Parcel Box ("JANGAN DIBUKA!") for Act 5 Comic Twist! */}
      {showMysteryParcel && parcelTex && (
        <group position={[0.42, parcelDropY, 0.14]} rotation={[0, -0.18, 0]}>
          <ToonMesh
            geometry={<boxGeometry args={[0.74, 0.56, 0.62]} />}
            color="#C99B63"
            outlineScale={1.06}
          />
          <mesh position={[0, 0, 0.318]}>
            <planeGeometry args={[0.7, 0.5]} />
            <meshBasicMaterial map={parcelTex} />
          </mesh>
        </group>
      )}

      {/* Kid's Colorful Toy Bin & Building Blocks (Scattered vs Neatly Packed!) */}
      <group position={[-1.35, 0, -1.2]}>
        <ToonMesh
          geometry={<boxGeometry args={[0.74, 0.44, 0.54]} />}
          color="#2B72B8"
          position={[0, 0.22, 0]}
          outlineScale={1.06}
        />
        {showToysTidy ? (
          <>
            <ToonMesh geometry={<boxGeometry args={[0.18, 0.18, 0.18]} />} color="#E64A3B" position={[-0.18, 0.5, 0]} outlineScale={1.12} />
            <ToonMesh geometry={<boxGeometry args={[0.18, 0.18, 0.18]} />} color="#F4C95D" position={[0.04, 0.5, -0.05]} outlineScale={1.12} />
            <ToonMesh geometry={<sphereGeometry args={[0.13, 14, 14]} />} color="#32A86C" position={[0.2, 0.52, 0.06]} outlineScale={1.12} />
          </>
        ) : (
          <>
            <ToonMesh geometry={<boxGeometry args={[0.18, 0.18, 0.18]} />} color="#E64A3B" position={[0.52, 0.09, 0.72]} rotation={[0, 0.4, 0]} outlineScale={1.12} />
            <ToonMesh geometry={<boxGeometry args={[0.18, 0.18, 0.18]} />} color="#F4C95D" position={[0.22, 0.09, 0.96]} rotation={[0, -0.5, 0]} outlineScale={1.12} />
            <ToonMesh geometry={<sphereGeometry args={[0.14, 14, 14]} />} color="#32A86C" position={[-0.25, 0.14, 0.85]} outlineScale={1.12} />
          </>
        )}
      </group>

      {/* Potted Monstera Plant in Back-Right Corner */}
      <group position={[1.85, 0, -1.7]}>
        <ToonMesh geometry={<cylinderGeometry args={[0.26, 0.18, 0.46, 16]} />} color="#A94B36" position={[0, 0.23, 0]} outlineScale={1.08} />
        {[
          [-0.18, 0.72, 0.05, 0.4],
          [0.16, 0.82, -0.04, -0.35],
          [0, 0.96, 0.08, 0.1],
        ].map(([lx, ly, lz, rz], i) => (
          <ToonMesh
            key={i}
            geometry={<sphereGeometry args={[0.22, 12, 10]} />}
            color={i === 1 ? '#3F9635' : '#53B042'}
            scale={[1.1, 0.45, 0.7]}
            position={[lx, ly, lz]}
            rotation={[0.2, i * 0.9, rz]}
            outlineScale={1.1}
          />
        ))}
      </group>
    </group>
  );
};

/** Set 2 Episode 4: Vintage 1966 Psychology Lab (Jack Brehm, Giant Red Button, 3D Coiled Spring!). */
export const Lab1966Set3D: React.FC<{
  frame: number;
  mode: 'desk1966' | 'redButton' | 'coiledSpring';
  progress: number;
  buttonPressAtFrame?: number;
  springSnapAtFrame?: number;
}> = ({
  frame,
  mode,
  progress,
  buttonPressAtFrame = 62,
  springSnapAtFrame = 78,
}) => {
  const vintageWall = useMemo(() => getVintageLabWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);

  // Typewriter progressive paper
  const paperTex = useMemo(
    () => (mode === 'desk1966' ? createTypewriter1966PaperTexture(progress) : null),
    [mode, Math.round(progress * 24)],
  );

  // Red Button slam animation
  const isPressed = frame >= buttonPressAtFrame;
  const pressDepth = isPressed
    ? interpolate(frame, [buttonPressAtFrame, buttonPressAtFrame + 5], [0, 0.14], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;
  const buttonPlaqueTex = useMemo(
    () => (mode === 'redButton' ? createRedButtonPlaqueTexture(isPressed) : null),
    [mode, isPressed],
  );
  const shockRingProg = isPressed
    ? interpolate(frame, [buttonPressAtFrame, buttonPressAtFrame + 28], [0, 1], {
        easing: Easing.out(Easing.quad),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  // 3D Coiled Spring physics: compresses tight until springSnapAtFrame, then snaps violently with damped oscillation!
  const pressBlockTex = useMemo(
    () => (mode === 'coiledSpring' ? createSpringBadgeTexture('pressBlock') : null),
    [mode],
  );
  const reboundBannerTex = useMemo(
    () => (mode === 'coiledSpring' ? createSpringBadgeTexture('reboundBanner') : null),
    [mode],
  );

  let springHeight = 1.0;
  let blockOffsetY = 0;
  let reboundPop = 0;
  let trembleX = 0;
  if (mode === 'coiledSpring') {
    if (frame < springSnapAtFrame) {
      // Compress smoothly from 1.0 down to 0.36
      springHeight = interpolate(frame, [6, Math.max(18, springSnapAtFrame - 10)], [1.05, 0.36], {
        easing: Easing.inOut(Easing.quad),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      // Stored tension tremble near bottom!
      if (frame > springSnapAtFrame - 24) {
        trembleX = Math.sin(frame * 2.8) * 0.035;
      }
    } else {
      const dt = (frame - springSnapAtFrame) / 30;
      // Violent underdamped cartoon spring bounce!
      springHeight = 1.18 + Math.exp(-dt * 2.8) * Math.cos(dt * 22) * -0.78;
      blockOffsetY = Math.min(3.6, dt * 8.5);
      reboundPop = Math.min(1, dt * 4.5);
    }
  }

  return (
    <group>
      {/* Vintage 1966 Polka-dot Forest Green & Ochre Study Walls */}
      <mesh position={[0, 2.5, -2.5]} receiveShadow>
        <planeGeometry args={[12, 5.5]} />
        <meshStandardMaterial map={vintageWall} roughness={0.92} />
      </mesh>
      <mesh position={[-4.5, 2.5, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={vintageWall} roughness={0.92} />
      </mesh>
      <mesh position={[4.5, 2.5, 0.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
        <meshStandardMaterial map={vintageWall} roughness={0.92} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 7.5]} />
        <meshStandardMaterial map={floorTex} color="#785336" roughness={0.88} />
      </mesh>

      {/* Vintage Mahogany Bookshelf in Background */}
      <group position={[-1.45, 2.35, -2.28]}>
        <ToonMesh geometry={<boxGeometry args={[1.38, 2.05, 0.28]} />} color="#4A2C1D" outlineScale={1.04} />
        {[-0.55, 0.08, 0.68].map((sy, r) => (
          <group key={r} position={[0, sy, 0.04]}>
            {[-0.45, -0.25, -0.05, 0.18, 0.4].map((bx, c) => (
              <ToonMesh
                key={c}
                geometry={<boxGeometry args={[0.14, 0.42, 0.22]} />}
                color={['#8E1C28', '#1C4E94', '#D4A036', '#2D6B4A', '#6B3D5E'][(r + c) % 5]}
                position={[bx, 0, 0]}
                outlineScale={1.08}
              />
            ))}
          </group>
        ))}
      </group>

      {/* Vintage Green-Shade Brass Banker's Lamp on Right Background Shelf */}
      <group position={[1.45, 2.55, -2.15]}>
        <ToonMesh geometry={<boxGeometry args={[0.92, 0.12, 0.42]} />} color="#4A2C1D" position={[0, -0.45, 0]} outlineScale={1.08} />
        <ToonMesh geometry={<cylinderGeometry args={[0.14, 0.18, 0.08, 16]} />} color="#D4A438" position={[0, -0.36, 0]} outlineScale={1.1} />
        <ToonMesh geometry={<cylinderGeometry args={[0.035, 0.035, 0.44, 12]} />} color="#D4A438" position={[0, -0.14, 0]} outlineScale={1.15} />
        <ToonMesh
          geometry={<cylinderGeometry args={[0.16, 0.28, 0.18, 16]} />}
          color="#1D7A3C"
          position={[0, 0.14, 0.05]}
          rotation={[0.2, 0, 0]}
          outlineScale={1.08}
        />
        <mesh position={[0, 0.03, 0.05]}>
          <sphereGeometry args={[0.11, 12, 12]} />
          <meshBasicMaterial color="#FFE9A3" />
        </mesh>
      </group>

      {/* MODE A: 1966 Mahogany Desk + Typewriter + Giant Arsip 1966 Paper */}
      {mode === 'desk1966' && (
        <group position={[0, 0, 0]}>
          {/* Mahogany Study Desk */}
          <ToonMesh geometry={<boxGeometry args={[2.4, 0.14, 1.1]} />} color="#4A2C1D" position={[0, 0.92, 0]} outlineScale={1.03} />
          <ToonMesh geometry={<boxGeometry args={[0.52, 0.88, 0.96]} />} color="#3E2215" position={[-0.86, 0.44, 0]} outlineScale={1.04} />
          <ToonMesh geometry={<boxGeometry args={[0.52, 0.88, 0.96]} />} color="#3E2215" position={[0.86, 0.44, 0]} outlineScale={1.04} />

          {/* Vintage 1966 Typewriter */}
          <group position={[0.42, 1.12, 0.08]} rotation={[0, -0.22, 0]}>
            <ToonMesh geometry={<boxGeometry args={[0.84, 0.24, 0.56]} />} color="#2E3632" outlineScale={1.06} />
            <ToonMesh
              geometry={<cylinderGeometry args={[0.09, 0.09, 0.92, 16]} />}
              color="#1A1A1D"
              position={[0, 0.16, -0.14]}
              rotation={[0, 0, Math.PI / 2]}
              outlineScale={1.1}
            />
            {/* Rising Typewriter Arsip 1966 Paper! */}
            {paperTex && (
              <group position={[0, 0.72, -0.15]} rotation={[-0.12, 0, 0]}>
                <mesh>
                  <planeGeometry args={[0.82, 1.0]} />
                  <meshBasicMaterial map={paperTex} side={THREE.DoubleSide} />
                </mesh>
                <mesh position={[0, 0, -0.01]}>
                  <boxGeometry args={[0.84, 1.02, 0.01]} />
                  <meshBasicMaterial color={INK} />
                </mesh>
              </group>
            )}
          </group>
        </group>
      )}

      {/* MODE B: Giant Glowing Red "DILARANG DITEKAN!" Pedestal Button */}
      {mode === 'redButton' && (
        <group position={[0, 0, 0.15]}>
          {/* Heavy Mahogany Experiment Pedestal */}
          <ToonMesh geometry={<boxGeometry args={[1.42, 1.24, 1.12]} />} color="#4A2C1D" position={[0, 0.62, 0]} outlineScale={1.04} />
          <ToonMesh geometry={<boxGeometry args={[1.56, 0.16, 1.24]} />} color="#361E13" position={[0, 1.26, 0]} outlineScale={1.05} />

          {/* Front Brass Plaque ("DILARANG DITEKAN!") */}
          {buttonPlaqueTex && (
            <group position={[0, 0.64, 0.575]}>
              <mesh>
                <planeGeometry args={[1.22, 0.52]} />
                <meshBasicMaterial map={buttonPlaqueTex} />
              </mesh>
              <mesh position={[0, 0, -0.01]}>
                <boxGeometry args={[1.25, 0.55, 0.01]} />
                <meshBasicMaterial color={INK} />
              </mesh>
            </group>
          )}

          {/* Chrome Bezel + Giant Glossy Red Dome Button */}
          <ToonMesh
            geometry={<cylinderGeometry args={[0.52, 0.58, 0.14, 24]} />}
            color="#D9D3C7"
            position={[0, 1.4, 0]}
            outlineScale={1.06}
          />
          <ToonMesh
            geometry={<cylinderGeometry args={[0.42, 0.44, 0.24, 24]} />}
            color={isPressed ? '#FF3A3A' : '#CA2C26'}
            position={[0, 1.56 - pressDepth, 0]}
            outlineScale={1.07}
          />
          <ToonMesh
            geometry={<sphereGeometry args={[0.42, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />}
            color={isPressed ? '#FF5454' : '#E0342E'}
            position={[0, 1.66 - pressDepth, 0]}
            scale={[1, 0.45, 1]}
            outlineScale={1.06}
          />

          {/* Pulsing Alarm Shockwave Rings when Pressed! */}
          {isPressed && shockRingProg < 0.98 && (
            <group position={[0, 1.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <mesh scale={[1 + shockRingProg * 2.6, 1 + shockRingProg * 2.6, 1]}>
                <ringGeometry args={[0.42, 0.56, 32]} />
                <meshBasicMaterial color="#FF4747" transparent opacity={1 - shockRingProg} side={THREE.DoubleSide} />
              </mesh>
              <mesh scale={[0.7 + shockRingProg * 3.4, 0.7 + shockRingProg * 3.4, 1]}>
                <ringGeometry args={[0.38, 0.46, 32]} />
                <meshBasicMaterial color="#FFE84A" transparent opacity={(1 - shockRingProg) * 0.85} side={THREE.DoubleSide} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* MODE C: Animated 3D Coiled Steel Spring (Compresses under "JANGAN!", violently snaps back!) */}
      {mode === 'coiledSpring' && (
        <group position={[trembleX, 0, 0.1]}>
          {/* Solid Wooden Lab Platform */}
          <ToonMesh geometry={<cylinderGeometry args={[0.88, 0.96, 0.22, 24]} />} color="#4A2C1D" position={[0, 0.11, 0]} outlineScale={1.05} />

          {/* 8 Stacked 3D Metallic Spring Coils Scaling Dynamically with springHeight! */}
          <group position={[0, 0.24, 0]}>
            {Array.from({ length: 8 }).map((_, i) => {
              const coilY = ((i + 0.5) / 8) * (springHeight * 1.45);
              return (
                <ToonMesh
                  key={i}
                  geometry={<torusGeometry args={[0.46, 0.068, 12, 28]} />}
                  color={i % 2 === 0 ? '#D4DBE2' : '#B8C4CF'}
                  position={[0, coilY, 0]}
                  rotation={[Math.PI / 2 + (i % 2 === 0 ? 0.11 : -0.11), 0, 0]}
                  outlineScale={1.12}
                />
              );
            })}

            {/* Top Steel Cap Plate */}
            <ToonMesh
              geometry={<cylinderGeometry args={[0.56, 0.56, 0.1, 24]} />}
              color="#E8AD4E"
              position={[0, springHeight * 1.48 + 0.04, 0]}
              outlineScale={1.07}
            />

            {/* Giant Red "JANGAN!" Weight Pressing Down (Flies Off on Snap!) */}
            {pressBlockTex && (
              <group
                position={[0, springHeight * 1.48 + 0.42 + blockOffsetY, 0]}
                rotation={[0, 0, blockOffsetY * 0.35]}
              >
                <ToonMesh geometry={<boxGeometry args={[1.45, 0.62, 0.66]} />} color="#CA2C26" outlineScale={1.05} />
                <mesh position={[0, 0, 0.34]}>
                  <planeGeometry args={[1.38, 0.54]} />
                  <meshBasicMaterial map={pressBlockTex} />
                </mesh>
              </group>
            )}

            {/* Golden "MAKIN MELAWAN!" Rebound Banner Pops After Snap! */}
            {reboundPop > 0.02 && reboundBannerTex && (
              <group
                position={[0, springHeight * 1.48 + 0.68, 0.15]}
                scale={[reboundPop * 1.05, reboundPop * 1.05, 1]}
              >
                <mesh>
                  <planeGeometry args={[1.62, 0.62]} />
                  <meshBasicMaterial map={reboundBannerTex} side={THREE.DoubleSide} />
                </mesh>
                <mesh position={[0, 0, -0.01]}>
                  <boxGeometry args={[1.66, 0.66, 0.01]} />
                  <meshBasicMaterial color={INK} />
                </mesh>
              </group>
            )}
          </group>
        </group>
      )}
    </group>
  );
};

/** Set 3 Episode 4: X-Ray Brain Negative-Word Filter with Orbiting 3D Question/Spark Orbs! */
export const BrainFilterSet3D: React.FC<{
  frame: number;
  progress: number;
  mode: 'filterFade' | 'explodeNeon';
}> = ({ frame, progress, mode }) => {
  const gridTex = useMemo(() => getBlueprintGridTexture(), []);
  const brainTex = useMemo(
    () => createBrainFilterTexture(progress, mode),
    [Math.round(progress * 24), mode],
  );

  return (
    <group>
      {/* Blueprint Grid Studio Backdrop */}
      <mesh position={[0, 2.2, -2.8]}>
        <planeGeometry args={[14, 14]} />
        <meshBasicMaterial map={gridTex} />
      </mesh>

      {/* Main 3D Floating Brain Filter Infographic Card (tilts gently in 3D!) */}
      <group
        position={[0, 2.22, -0.4]}
        rotation={[Math.sin(frame * 0.06) * 0.04, Math.sin(frame * 0.05) * 0.09, 0]}
      >
        <ToonMesh geometry={<boxGeometry args={[2.16, 2.76, 0.14]} />} color="#E8AD4E" outlineScale={1.03} />
        <mesh position={[0, 0, 0.078]}>
          <planeGeometry args={[2.06, 2.66]} />
          <meshBasicMaterial map={brainTex} />
        </mesh>
      </group>

      {/* 6 Orbiting 3D Neon Sparks & Question Cubes Around the Brain Panel! */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = frame * 0.055 + (i * Math.PI * 2) / 6;
        const ox = Math.cos(angle) * 1.48;
        const oy = 2.25 + Math.sin(angle * 1.3) * 1.18;
        const oz = -0.35 + Math.sin(angle) * 0.55;
        return (
          <ToonMesh
            key={i}
            geometry={i % 2 === 0 ? <octahedronGeometry args={[0.13, 0]} /> : <sphereGeometry args={[0.11, 14, 12]} />}
            color={i % 2 === 0 ? '#FFE84A' : '#3CC6D6'}
            position={[ox, oy, oz]}
            rotation={[frame * 0.08, frame * 0.11, 0]}
            outlineScale={1.16}
          />
        );
      })}
    </group>
  );
};

/** Set 4 Episode 4: 3D 180-Degree Flipping Dialogue Card OR Dual Swinging Choice Cards (A vs B)! */
export const ChoiceFlipStage3D: React.FC<{
  frame: number;
  mode: 'flipReframe' | 'dualChoices';
  cardFlipAtFrame?: number;
}> = ({ frame, mode, cardFlipAtFrame = 42 }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);

  const frontBadTex = useMemo(() => createFlipCardTexture('frontBad'), []);
  const backGoodTex = useMemo(() => createFlipCardTexture('backGood'), []);
  const choiceATex = useMemo(() => createFlipCardTexture('choiceA'), []);
  const choiceBTex = useMemo(() => createFlipCardTexture('choiceB'), []);

  // True 3D 180-degree Y-axis flip with crisp elastic bounce!
  const flipRotY =
    mode === 'flipReframe'
      ? interpolate(frame, [cardFlipAtFrame, cardFlipAtFrame + 22], [0, Math.PI], {
          easing: Easing.out(Easing.back(1.35)),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const flipLiftY =
    mode === 'flipReframe'
      ? Math.sin(
          interpolate(frame, [cardFlipAtFrame, cardFlipAtFrame + 22], [0, Math.PI], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        ) * 0.34
      : 0;

  // Dual choice pop-in springs
  const popA = interpolate(frame, [6, 18], [0, 1], {
    easing: Easing.out(Easing.back(1.4)),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const popB = interpolate(frame, [34, 46], [0, 1], {
    easing: Easing.out(Easing.back(1.4)),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <group>
      {/* Warm Daylight Studio Interior */}
      <mesh position={[0, 2.5, -2.6]} receiveShadow>
        <planeGeometry args={[12, 5.5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 7.5]} />
        <meshStandardMaterial map={floorTex} roughness={0.9} />
      </mesh>

      {/* Festive Overhead Pastel Bunting Flags */}
      {[-1.6, -0.96, -0.32, 0.32, 0.96, 1.6].map((fx, i) => (
        <ToonMesh
          key={i}
          geometry={<coneGeometry args={[0.24, 0.36, 3]} />}
          color={EXPLAINER_TOKENS.diegeticUI.bubbles[i % 5]}
          position={[fx, 4.18 - Math.abs(fx) * 0.08, -1.8]}
          rotation={[0, 0, Math.PI]}
          outlineScale={1.1}
        />
      ))}

      {mode === 'flipReframe' ? (
        <group position={[0, 2.22 + flipLiftY, -0.25]} rotation={[0, flipRotY, 0]}>
          {/* Solid 3D Card Body */}
          <ToonMesh geometry={<boxGeometry args={[1.66, 2.12, 0.14]} />} color="#F5EBDC" outlineScale={1.04} />
          {/* Front Face: Red X "JANGAN LARI!" */}
          <mesh position={[0, 0, 0.076]}>
            <planeGeometry args={[1.58, 2.04]} />
            <meshBasicMaterial map={frontBadTex} />
          </mesh>
          {/* Back Face (rotated 180 deg Y): Green Check "JALAN PELAN YA!" */}
          <mesh position={[0, 0, -0.076]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[1.58, 2.04]} />
            <meshBasicMaterial map={backGoodTex} />
          </mesh>
        </group>
      ) : (
        /* Dual Swinging Choice Cards A vs B cleanly above Ibu! */
        <group position={[0, 2.72, -0.45]}>
          {/* Choice A Card (Left) */}
          <group
            position={[-0.72, Math.sin(frame * 0.12) * 0.06, 0.06]}
            rotation={[0, 0.14, Math.sin(frame * 0.09) * 0.035]}
            scale={[popA, popA, popA]}
          >
            <ToonMesh geometry={<boxGeometry args={[1.14, 1.46, 0.11]} />} color="#FFF9E8" outlineScale={1.04} />
            <mesh position={[0, 0, 0.062]}>
              <planeGeometry args={[1.08, 1.4]} />
              <meshBasicMaterial map={choiceATex} />
            </mesh>
          </group>

          {/* Choice B Card (Right) */}
          <group
            position={[0.72, -Math.sin(frame * 0.12) * 0.06, 0.06]}
            rotation={[0, -0.14, -Math.sin(frame * 0.09) * 0.035]}
            scale={[popB, popB, popB]}
          >
            <ToonMesh geometry={<boxGeometry args={[1.14, 1.46, 0.11]} />} color="#EEF6FF" outlineScale={1.04} />
            <mesh position={[0, 0, 0.062]}>
              <planeGeometry args={[1.08, 1.4]} />
              <meshBasicMaterial map={choiceBTex} />
            </mesh>
          </group>
        </group>
      )}
    </group>
  );
};

/** Set 5 Episode 4: Whiteboard Penutup "TRIK ANTI DRAMA" + Bunting Flags + 10 Pop Bubbles! */
export const WhiteboardParentingSet3D: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const plasterTex = useMemo(() => getPlasterWallTexture(), []);
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const boardTex = useMemo(() => createWhiteboardParentingTexture(localFrame), [localFrame]);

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

      {/* Overhead Festive Bunting */}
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

      {/* Hanging Warm Incandescent Bulb */}
      <group position={[0, 4.18, -1.25]}>
        <mesh position={[0, 0.38, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.76, 8]} />
          <meshBasicMaterial color={INK} />
        </mesh>
        <ToonMesh geometry={<sphereGeometry args={[0.14, 16, 14]} />} color="#FFE99A" outlineScale={1.12} />
      </group>

      {/* Signature Framed Whiteboard */}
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
        {/* Marker Tray */}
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
