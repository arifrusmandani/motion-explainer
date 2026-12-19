import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import type { S2Quiz } from '../../s2.schema';
import type { GameIsoShot } from './gameIso.types';
import { GameIsoHud } from './GameIsoHud';
import { IsoKitchenRoom3D, IsoVersusStage3D } from './GameIsoSets3D';
import { IsoBathroom16Set3D, IsoWaterVersus16Set3D } from './GameIsoSets16';
import { IsoAcVersus19Set3D, IsoBedroom19Set3D } from './GameIsoSets19';
import { VoxelBuddy3D } from './VoxelBuddy3D';

/** Sync orthographic isometric camera (true 45° dimetric/isometric simulation-game view, zero perspective distortion!). */
const SyncOrthoIsoCamera: React.FC<{
  zoom: number;
  target: [number, number, number];
}> = ({ zoom, target }) => {
  const { camera } = useThree();
  const ortho = camera as THREE.OrthographicCamera;
  if (ortho.zoom !== zoom) {
    ortho.zoom = zoom;
    ortho.updateProjectionMatrix();
  }
  ortho.position.set(target[0] + 10, target[1] + 8.6, target[2] + 10);
  ortho.lookAt(target[0], target[1], target[2]);
  ortho.updateMatrixWorld();
  return null;
};

export const GameIsoStage: React.FC<{
  shot: GameIsoShot;
  quiz: S2Quiz;
  durationInFrames: number;
  beatFrames: number[];
}> = ({ shot, quiz, durationInFrames, beatFrames }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const lock = shot.camera.lockFramesAtEnd ?? 0;
  const activeEnd = Math.max(1, durationInFrames - lock);
  const camT = interpolate(frame, [0, activeEnd], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const zoom = shot.camera.zoomFrom + (shot.camera.zoomTo - shot.camera.zoomFrom) * camT;
  const target: [number, number, number] = [
    shot.camera.targetFrom[0] + (shot.camera.targetTo[0] - shot.camera.targetFrom[0]) * camT,
    shot.camera.targetFrom[1] + (shot.camera.targetTo[1] - shot.camera.targetFrom[1]) * camT,
    shot.camera.targetFrom[2] + (shot.camera.targetTo[2] - shot.camera.targetFrom[2]) * camT,
  ];

  const isMidnight = shot.lighting === 'midnightIso';
  const isVersus = shot.scene === 'versusStats';
  const versusRange = shot.props?.versusProgress ?? [0.1, 1];
  const versusP =
    versusRange[0] +
    (versusRange[1] - versusRange[0]) *
      interpolate(frame, [0, Math.max(1, durationInFrames - 18)], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: isMidnight
          ? 'linear-gradient(180deg, #0D1B2A 0%, #1B263B 55%, #0F172A 100%)'
          : 'linear-gradient(180deg, #8FD3FF 0%, #BFF3E6 58%, #E6FCF5 100%)',
      }}
    >
      <ThreeCanvas
        orthographic
        width={width}
        height={height}
        shadows="percentage"
        dpr={1}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.NoToneMapping }}
        camera={{ zoom, near: -30, far: 60, position: [10, 9.5, 10] }}
      >
        <SyncOrthoIsoCamera zoom={zoom} target={target} />

        {/* Clean Tactile Isometric Toy-Game Lighting */}
        {isMidnight ? (
          <>
            <ambientLight intensity={0.48} color="#93C5FD" />
            <hemisphereLight args={['#60A5FA', '#0F172A', 0.5]} />
            <directionalLight
              position={[6, 12, 5]}
              intensity={0.75}
              color="#BFDBFE"
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            {/* Warm Orange Spotlight on Magic Com at Midnight! */}
            <pointLight position={[-0.9, 1.8, -1.3]} intensity={3.2} distance={5} color="#FF922B" />
          </>
        ) : (
          <>
            <ambientLight intensity={0.82} color="#FFFDF7" />
            <hemisphereLight args={['#FFFFFF', '#94D2BD', 0.65]} />
            <directionalLight
              position={[8, 14, 6]}
              intensity={1.35}
              color="#FFF9E6"
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <directionalLight position={[-6, 6, -4]} intensity={0.38} color="#BAE6FD" />
          </>
        )}

        {shot.scene === 'acVersus19' ? (
          <IsoAcVersus19Set3D frame={frame} progress={versusP} />
        ) : shot.scene === 'bedroomAc19' ? (
          <IsoBedroom19Set3D frame={frame} midnight={isMidnight} props={shot.props} />
        ) : shot.scene === 'waterVersus16' ? (
          <IsoWaterVersus16Set3D frame={frame} progress={versusP} />
        ) : shot.scene === 'bathroom16' ? (
          <IsoBathroom16Set3D frame={frame} concertMode={isMidnight} props={shot.props} />
        ) : isVersus ? (
          <IsoVersusStage3D frame={frame} progress={versusP} />
        ) : (
          <IsoKitchenRoom3D frame={frame} midnight={isMidnight} props={shot.props} />
        )}

        {(shot.actors ?? []).map((actor) => (
          <VoxelBuddy3D
            key={actor.id}
            role={actor.role}
            position={actor.position}
            rotationY={actor.rotationY}
            scale={actor.scale}
            action={actor.action}
            frame={frame}
          />
        ))}
      </ThreeCanvas>

      {/* Crisp Pixel-Art Simulation Game HUD */}
      <GameIsoHud
        hud={shot.hud}
        quiz={quiz}
        durationInFrames={durationInFrames}
        beatFrames={beatFrames}
      />
    </div>
  );
};
