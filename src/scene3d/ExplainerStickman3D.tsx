import React, { useMemo } from 'react';
import * as THREE from 'three';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { createAcRemoteTexture, createPlnBillTexture, getExplainerToonGradientMap } from './toonMaterials';

export type ExplainerRole = 'bapak' | 'ibu' | 'keponakan' | 'teknisi' | 'ilmuwan';
export type ExplainerMood = 'neutral' | 'happy' | 'smug' | 'sweatHot' | 'shock' | 'dizzy' | 'angry';
export type ExplainerArmPose =
  | 'idle'
  | 'pointRemote'
  | 'fanSelf'
  | 'holdBill'
  | 'holdTea'
  | 'pointBoard'
  | 'celebrate'
  | 'sneakyRemote'
  | 'pointWarn'
  | 'handsOnHips'
  | 'reachGrab'
  | 'openPalms'
  | 'coverEars';

export type ExplainerMotionMode =
  | 'static'
  | 'walkCycle'
  | 'hopJump'
  | 'headShakeNo'
  | 'crouchEyeLevel'
  | 'sneakReach';

export interface ExplainerWalkMove {
  fromX: number;
  toX: number;
  fromZ?: number;
  toZ?: number;
  startFrame?: number;
  endFrame?: number;
}

export interface ExplainerSpeechBubble {
  text: string;
  style: 'shoutRed' | 'curiousGold' | 'calmGreen';
  appearFrame?: number;
  offsetY?: number;
  scale?: number;
}

interface ExplainerStickman3DProps {
  role: ExplainerRole;
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  mood: ExplainerMood;
  armPose?: ExplainerArmPose;
  frame: number;
  shotDuration?: number;
  remoteTemp?: number;
  remotePressing?: boolean;
  blush?: boolean;
  sweatDrop?: boolean;
  headYaw?: number;
  headPitch?: number;
  motionMode?: ExplainerMotionMode;
  walkMove?: ExplainerWalkMove;
  speechBubble?: ExplainerSpeechBubble;
}

const INK = EXPLAINER_TOKENS.outline.ink;

/** Helper mesh 3D dengan cel-shading cerah + garis tepi inverted-hull #160813 (DESAIN.md). */
export const ToonMesh: React.FC<{
  geometry: React.ReactNode;
  color: string;
  outlineScale?: number | [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  map?: THREE.Texture | null;
  castShadow?: boolean;
}> = ({
  geometry,
  color,
  outlineScale = 1.07,
  position,
  rotation,
  scale,
  map = null,
  castShadow = true,
}) => {
  const gradientMap = useMemo(() => getExplainerToonGradientMap(), []);
  const oScale: [number, number, number] = Array.isArray(outlineScale)
    ? outlineScale
    : [outlineScale, outlineScale, outlineScale];

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow={castShadow} receiveShadow>
        {geometry}
        <meshToonMaterial color={color} map={map} gradientMap={gradientMap} />
      </mesh>
      <mesh scale={oScale}>
        {geometry}
        <meshBasicMaterial color={INK} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

/**
 * Generates crisp 2D stepped cartoon face texture mapped to the front of the 3D oblate head.
 * Mirrors the exact expression look in video-motion-stickman-explainer.mp4 (spiral eyes, half-lid smug, teeth grin, /// blush, sweat drop).
 */
const createFaceDecalTexture = (
  mood: ExplainerMood,
  glasses: boolean,
  mustache: boolean,
  blush: boolean,
  sweatDrop: boolean,
  blinkClosed: boolean,
): THREE.CanvasTexture => {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const leftX = 186;
  const rightX = 326;
  const eyeY = 236;

  // Blush lines (///) on cheeks
  if (blush || mood === 'happy' || mood === 'sweatHot') {
    ctx.strokeStyle = mood === 'sweatHot' ? 'rgba(218, 82, 66, 0.72)' : 'rgba(196, 109, 96, 0.68)';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    for (const bx of [118, 366]) {
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        ctx.moveTo(bx + k * 15, 294);
        ctx.lineTo(bx + k * 15 + 10, 272);
        ctx.stroke();
      }
    }
  }

  // Eyes (stepped instant swap!)
  ctx.strokeStyle = INK;
  ctx.fillStyle = INK;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (blinkClosed && mood !== 'dizzy' && mood !== 'shock') {
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(leftX - 24, eyeY);
    ctx.lineTo(leftX + 24, eyeY);
    ctx.moveTo(rightX - 24, eyeY);
    ctx.lineTo(rightX + 24, eyeY);
    ctx.stroke();
  } else if (mood === 'happy') {
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(leftX, eyeY + 10, 24, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rightX, eyeY + 10, 24, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (mood === 'dizzy') {
    // Iconic concentric spiral eyes (like Pak Camat in the lifebuoy!)
    const drawSpiral = (cx: number, cy: number) => {
      ctx.lineWidth = 9;
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 5.2; a += 0.15) {
        const r = 3 + a * 2.1;
        const sx = cx + Math.cos(a) * r;
        const sy = cy + Math.sin(a) * r;
        if (a === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    };
    drawSpiral(leftX, eyeY);
    drawSpiral(rightX, eyeY);
  } else if (mood === 'shock') {
    // Wide white eyes with tiny pupils
    for (const ex of [leftX, rightX]) {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex, eyeY, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(ex, eyeY, 9, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Dots + optional smug half-eyelid
    for (const ex of [leftX, rightX]) {
      ctx.beginPath();
      ctx.arc(ex, eyeY + (mood === 'smug' ? 6 : 0), 15, 0, Math.PI * 2);
      ctx.fill();
      // Subtle white specular glint
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex - 5, eyeY - 4, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = INK;
      if (mood === 'smug' || mood === 'sweatHot') {
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(ex - 26, eyeY - 8);
        ctx.lineTo(ex + 26, eyeY - 8);
        ctx.stroke();
      }
    }
  }

  // Round wire-rim glasses
  if (glasses) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(leftX, eyeY, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rightX, eyeY, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(leftX + 42, eyeY);
    ctx.lineTo(rightX - 42, eyeY);
    ctx.stroke();
  }

  // Eyebrows
  ctx.strokeStyle = INK;
  ctx.lineWidth = 14;
  if (mood === 'angry') {
    ctx.beginPath();
    ctx.moveTo(leftX - 30, 172);
    ctx.lineTo(leftX + 26, 196);
    ctx.moveTo(rightX + 30, 172);
    ctx.lineTo(rightX - 26, 196);
    ctx.stroke();
  } else if (mood === 'shock' || mood === 'sweatHot' || mood === 'dizzy') {
    ctx.beginPath();
    ctx.moveTo(leftX - 28, 184);
    ctx.lineTo(leftX + 22, 166);
    ctx.moveTo(rightX - 22, 166);
    ctx.lineTo(rightX + 28, 184);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(leftX - 26, 178);
    ctx.quadraticCurveTo(leftX, 166, leftX + 26, 178);
    ctx.moveTo(rightX - 26, 178);
    ctx.quadraticCurveTo(rightX, 166, rightX + 26, 178);
    ctx.stroke();
  }

  // Mustache (for Bapak)
  if (mustache) {
    ctx.fillStyle = EXPLAINER_TOKENS.characters.peciHair;
    ctx.beginPath();
    ctx.moveTo(188, 322);
    ctx.quadraticCurveTo(256, 286, 324, 322);
    ctx.quadraticCurveTo(256, 344, 188, 322);
    ctx.fill();
  }

  // Mouth
  const mouthY = mustache ? 352 : 332;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 12;
  if (mood === 'happy') {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(212, mouthY - 12);
    ctx.lineTo(300, mouthY - 12);
    ctx.quadraticCurveTo(256, mouthY + 42, 212, mouthY - 12);
    ctx.fill();
    ctx.stroke();
    // teeth grid line
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(256, mouthY - 12);
    ctx.lineTo(256, mouthY + 14);
    ctx.stroke();
  } else if (mood === 'shock') {
    ctx.fillStyle = '#5E1B24';
    ctx.beginPath();
    ctx.ellipse(256, mouthY + 4, 24, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (mood === 'dizzy' || mood === 'sweatHot') {
    ctx.beginPath();
    ctx.moveTo(212, mouthY + 4);
    ctx.quadraticCurveTo(234, mouthY - 14, 256, mouthY + 4);
    ctx.quadraticCurveTo(278, mouthY + 22, 300, mouthY + 4);
    ctx.stroke();
  } else if (mood === 'smug') {
    ctx.beginPath();
    ctx.moveTo(222, mouthY + 4);
    ctx.quadraticCurveTo(266, mouthY + 12, 294, mouthY - 8);
    ctx.stroke();
  } else if (mood === 'angry') {
    ctx.beginPath();
    ctx.moveTo(218, mouthY + 12);
    ctx.quadraticCurveTo(256, mouthY - 12, 294, mouthY + 12);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(224, mouthY);
    ctx.lineTo(288, mouthY);
    ctx.stroke();
  }

  // Anime/Comic blue teardrop sweat drop on right temple
  if (sweatDrop || mood === 'sweatHot' || mood === 'dizzy') {
    ctx.fillStyle = EXPLAINER_TOKENS.diegeticUI.fxSweat;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(418, 128);
    ctx.quadraticCurveTo(446, 176, 418, 194);
    ctx.quadraticCurveTo(390, 176, 418, 128);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(411, 166, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/** Generates crisp 3D comic speech bubble texture (100% diegetic prop above head!). */
const createSpeechBubbleTexture = (
  text: string,
  style: 'shoutRed' | 'curiousGold' | 'calmGreen',
): THREE.CanvasTexture => {
  const w = 640;
  const h = 300;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  const bg =
    style === 'shoutRed' ? '#D62828' : style === 'curiousGold' ? '#F4C95D' : '#2FA36B';
  const textCol = style === 'curiousGold' ? '#160813' : '#FFFFFF';

  ctx.fillStyle = bg;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 14;
  ctx.lineJoin = 'round';

  if (style === 'shoutRed') {
    // Spiky energetic comic starburst shout bubble!
    const cx = w / 2;
    const cy = 126;
    const spikes = 16;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const angle = (i * Math.PI) / spikes;
      const rx = i % 2 === 0 ? 296 : 238;
      const ry = i % 2 === 0 ? 114 : 84;
      const px = cx + Math.cos(angle) * rx;
      const py = cy + Math.sin(angle) * ry;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Pointer tail
    ctx.beginPath();
    ctx.moveTo(cx - 26, 224);
    ctx.lineTo(cx, 286);
    ctx.lineTo(cx + 28, 224);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Clean rounded cartoon speech pill + tail
    const rx = 34;
    const ry = 24;
    const rw = w - 68;
    const rh = 196;
    const r = 46;
    ctx.beginPath();
    ctx.moveTo(rx + r, ry);
    ctx.lineTo(rx + rw - r, ry);
    ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + r);
    ctx.lineTo(rx + rw, ry + rh - r);
    ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - r, ry + rh);
    ctx.lineTo(w / 2 + 34, ry + rh);
    ctx.lineTo(w / 2, 284);
    ctx.lineTo(w / 2 - 26, ry + rh);
    ctx.lineTo(rx + r, ry + rh);
    ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - r);
    ctx.lineTo(rx, ry + r);
    ctx.quadraticCurveTo(rx, ry, rx + r, ry);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Bold Montserrat comic lettering
  const lines = text.split('\n');
  ctx.fillStyle = textCol;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fontSize = lines.length > 1 ? 52 : text.length > 10 ? 58 : 74;
  ctx.font = `900 ${fontSize}px Montserrat, Arial Black, sans-serif`;

  if (style === 'shoutRed') {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
  }
  lines.forEach((line, i) => {
    const ly = 124 + (i - (lines.length - 1) / 2) * 62;
    if (style === 'shoutRed') ctx.strokeText(line, w / 2, ly);
    ctx.fillText(line, w / 2, ly);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * 3D Toon Stickman sesuai proporsi DESAIN.md:
 * - Kepala Oblate Spheroid (rasio 1.28:1) + telinga mungil + decal wajah stepped
 * - Torso kapsul berwarna outfit Indonesia / Teknisi / Ilmuwan 1966
 * - Locomotion aktif: walkCycle, hopJump, headShakeNo, crouchEyeLevel, sneakReach + 3D speechBubble
 */
export const ExplainerStickman3D: React.FC<ExplainerStickman3DProps> = ({
  role,
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
  mood,
  armPose = 'idle',
  frame,
  shotDuration = 120,
  remoteTemp = 16,
  remotePressing = false,
  blush = false,
  sweatDrop = false,
  headYaw = 0,
  headPitch = 0,
  motionMode = 'static',
  walkMove,
  speechBubble,
}) => {
  const isPale = role === 'teknisi' || role === 'ilmuwan';
  const skinColor = isPale
    ? EXPLAINER_TOKENS.characters.skinTechPale.base
    : EXPLAINER_TOKENS.characters.skinIndo.base;

  const shirtColor =
    role === 'bapak'
      ? EXPLAINER_TOKENS.characters.outfits.bapakYellow
      : role === 'ibu'
        ? EXPLAINER_TOKENS.characters.outfits.ibuPurple
        : role === 'keponakan'
          ? EXPLAINER_TOKENS.characters.outfits.adikTeal
          : role === 'ilmuwan'
            ? '#6B4A2E'
            : EXPLAINER_TOKENS.characters.outfits.teknisiNavy;

  const pantsColor =
    role === 'teknisi'
      ? '#143064'
      : role === 'ibu'
        ? '#4B0C49'
        : role === 'ilmuwan'
          ? '#3E2A1C'
          : '#2C2A32';
  const glasses = role === 'bapak' || role === 'teknisi' || role === 'ilmuwan';
  const mustache = role === 'bapak' || role === 'ilmuwan';

  // Active locomotion & squash-stretch motion physics!
  let posX = position[0];
  let posY = position[1];
  let posZ = position[2];
  let scaleX = scale;
  let scaleY = scale;
  let scaleZ = scale;
  let leftLegRotX = 0;
  let rightLegRotX = 0;
  let torsoLeanX = 0;
  let torsoLeanZ = 0;
  let extraHeadYaw = 0;
  let extraHeadPitch = 0;

  if (walkMove) {
    const fStart = walkMove.startFrame ?? 0;
    const fEnd = walkMove.endFrame ?? Math.max(fStart + 1, shotDuration - 10);
    const rawT = Math.max(0, Math.min(1, (frame - fStart) / Math.max(1, fEnd - fStart)));
    // Smooth cubic ease in-out
    const smoothT = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
    posX = walkMove.fromX + (walkMove.toX - walkMove.fromX) * smoothT;
    if (walkMove.fromZ !== undefined && walkMove.toZ !== undefined) {
      posZ = walkMove.fromZ + (walkMove.toZ - walkMove.fromZ) * smoothT;
    }
  }

  if (motionMode === 'walkCycle') {
    const stride = Math.sin(frame * 0.34);
    leftLegRotX = stride * 0.52;
    rightLegRotX = -stride * 0.52;
    posY += Math.abs(stride) * 0.085;
    torsoLeanX = 0.09;
    torsoLeanZ = stride * 0.04;
  } else if (motionMode === 'hopJump') {
    const rawPhase = Math.sin(frame * 0.24);
    const hop = Math.abs(rawPhase);
    posY += hop * 0.34;
    // Cartoon squash on contact, stretch at apex
    const stretch = 0.92 + hop * 0.16;
    const squash = 1.06 - hop * 0.11;
    scaleY = scale * stretch;
    scaleX = scale * squash;
    scaleZ = scale * squash;
    leftLegRotX = -hop * 0.25;
    rightLegRotX = hop * 0.25;
  } else if (motionMode === 'headShakeNo') {
    extraHeadYaw = Math.sin(frame * 0.58) * 0.42;
    torsoLeanZ = Math.sin(frame * 0.29) * 0.06;
    // Foot stomp
    rightLegRotX = Math.max(0, Math.sin(frame * 0.42)) * 0.38;
  } else if (motionMode === 'crouchEyeLevel') {
    posY -= 0.28;
    leftLegRotX = -0.58;
    rightLegRotX = 0.35;
    torsoLeanX = 0.14;
    extraHeadPitch = -0.06;
  } else if (motionMode === 'sneakReach') {
    const sneak = Math.sin(frame * 0.22);
    posY += Math.abs(sneak) * 0.04;
    leftLegRotX = sneak * 0.28;
    rightLegRotX = -sneak * 0.28;
    torsoLeanX = 0.22;
    extraHeadPitch = -0.1;
  }

  // Organic subtle breathing + micro-bob
  const breath = Math.sin(frame * 0.09) * 0.015;
  const blinkClosed = frame % 78 >= 74;

  const faceTex = useMemo(
    () => createFaceDecalTexture(mood, glasses, mustache, blush, sweatDrop, blinkClosed),
    [mood, glasses, mustache, blush, sweatDrop, blinkClosed],
  );

  const bubbleTex = useMemo(
    () => (speechBubble ? createSpeechBubbleTexture(speechBubble.text, speechBubble.style) : null),
    [speechBubble?.text, speechBubble?.style],
  );

  // Spring pop-in scale for 3D comic speech bubble
  let bubblePop = 0;
  let bubbleShakeX = 0;
  if (speechBubble && bubbleTex) {
    const appear = speechBubble.appearFrame ?? 6;
    const elapsed = frame - appear;
    if (elapsed >= 0) {
      if (elapsed < 7) {
        const t = elapsed / 7;
        // Overshoot spring 0 -> 1.15 -> 1.0
        bubblePop = t < 0.7 ? (t / 0.7) * 1.15 : 1.15 - ((t - 0.7) / 0.3) * 0.15;
      } else {
        bubblePop = 1 + Math.sin(elapsed * 0.18) * 0.025;
      }
      if (speechBubble.style === 'shoutRed' && elapsed < 18) {
        bubbleShakeX = Math.sin(elapsed * 2.4) * 0.045 * (1 - elapsed / 18);
      }
    }
  }

  const remoteTex = useMemo(
    () =>
      armPose === 'pointRemote' || armPose === 'sneakyRemote'
        ? createAcRemoteTexture(remoteTemp, remotePressing, remoteTemp >= 24)
        : null,
    [armPose, remoteTemp, remotePressing],
  );

  const billTex = useMemo(() => (armPose === 'holdBill' ? createPlnBillTexture() : null), [armPose]);

  // Arm choreography (positive Z rotates right arm OUT/UP; negative Z rotates right arm INWARD!)
  const fanWave = armPose === 'fanSelf' ? Math.sin(frame * 0.55) * 0.24 : 0;
  const walkSwing = motionMode === 'walkCycle' && armPose === 'idle' ? Math.sin(frame * 0.34) * 0.45 : 0;
  const warnWag = armPose === 'pointWarn' ? Math.sin(frame * 0.48) * 0.16 : 0;
  const reachBob = armPose === 'reachGrab' ? Math.sin(frame * 0.28) * 0.14 : 0;

  const rightArmRotZ =
    armPose === 'pointRemote' || armPose === 'sneakyRemote'
      ? 0.65
      : armPose === 'fanSelf'
        ? 2.48 + fanWave
        : armPose === 'holdBill'
          ? -0.22
          : armPose === 'pointBoard'
            ? 2.15
            : armPose === 'celebrate'
              ? 2.55 + Math.sin(frame * 0.25) * 0.12
              : armPose === 'holdTea'
                ? -0.15
                : armPose === 'pointWarn'
                  ? 0.38 + warnWag
                  : armPose === 'handsOnHips'
                    ? 0.58
                    : armPose === 'reachGrab'
                      ? 0.22
                      : armPose === 'openPalms'
                        ? 0.62 + Math.sin(frame * 0.14) * 0.08
                        : armPose === 'coverEars'
                          ? 2.65
                          : 0.16;

  const rightArmRotX =
    armPose === 'pointRemote' || armPose === 'sneakyRemote'
      ? -1.15
      : armPose === 'holdBill'
        ? -1.05
        : armPose === 'holdTea'
          ? -0.85
          : armPose === 'pointWarn'
            ? -1.18 + warnWag * 0.6
            : armPose === 'reachGrab'
              ? -1.48 + reachBob
              : armPose === 'openPalms'
                ? -0.78
                : armPose === 'coverEars'
                  ? -0.35
                  : walkSwing;

  const leftArmRotZ =
    armPose === 'holdBill'
      ? 0.22
      : armPose === 'celebrate'
        ? -2.55 - Math.sin(frame * 0.25) * 0.12
        : armPose === 'handsOnHips'
          ? -0.58
          : armPose === 'openPalms'
            ? -0.62 - Math.sin(frame * 0.14) * 0.08
            : armPose === 'coverEars'
              ? -2.65
              : armPose === 'reachGrab'
                ? -0.25
                : -0.16;

  const leftArmRotX =
    armPose === 'holdBill'
      ? -1.05
      : armPose === 'openPalms'
        ? -0.78
        : armPose === 'reachGrab'
          ? -1.12 - reachBob
          : armPose === 'coverEars'
            ? -0.35
            : -walkSwing;

  return (
    <group position={[posX, posY, posZ]} rotation={[0, rotationY, 0]} scale={[scaleX, scaleY, scaleZ]}>
      {/* Left Leg pivoting from hip for real walk/hop locomotion */}
      <group position={[-0.13, 0.65, 0]} rotation={[leftLegRotX, 0, 0]}>
        <ToonMesh
          geometry={<cylinderGeometry args={[0.042, 0.042, 0.62, 12]} />}
          color={pantsColor}
          outlineScale={[1.38, 1.02, 1.38]}
          position={[0, -0.31, 0]}
        />
        <ToonMesh
          geometry={<sphereGeometry args={[0.085, 14, 12]} />}
          color="#5A3921"
          scale={[1.15, 0.52, 1.55]}
          outlineScale={1.15}
          position={[-0.01, -0.6, 0.04]}
        />
      </group>

      {/* Right Leg pivoting from hip */}
      <group position={[0.13, 0.65, 0]} rotation={[rightLegRotX, 0, 0]}>
        <ToonMesh
          geometry={<cylinderGeometry args={[0.042, 0.042, 0.62, 12]} />}
          color={pantsColor}
          outlineScale={[1.38, 1.02, 1.38]}
          position={[0, -0.31, 0]}
        />
        <ToonMesh
          geometry={<sphereGeometry args={[0.085, 14, 12]} />}
          color="#5A3921"
          scale={[1.15, 0.52, 1.55]}
          outlineScale={1.15}
          position={[0.01, -0.6, 0.04]}
        />
      </group>

      {/* Torso Capsule (35% height) */}
      <group position={[0, 0.98 + breath, 0]} rotation={[torsoLeanX, 0, torsoLeanZ]}>
        <ToonMesh
          geometry={<capsuleGeometry args={[0.27, 0.38, 8, 18]} />}
          color={shirtColor}
          scale={[1.08, 1.0, 0.78]}
          outlineScale={1.07}
        />

        {/* Collar detail */}
        <ToonMesh
          geometry={<cylinderGeometry args={[0.14, 0.16, 0.08, 16]} />}
          color={role === 'ibu' ? EXPLAINER_TOKENS.characters.outfits.ibuHijabCream : '#EAE4D8'}
          outlineScale={1.12}
          position={[0, 0.34, 0.02]}
        />

        {/* Vintage Professor Bow Tie for Ilmuwan 1966 */}
        {role === 'ilmuwan' && (
          <group position={[0, 0.31, 0.21]}>
            <ToonMesh
              geometry={<boxGeometry args={[0.17, 0.075, 0.045]} />}
              color="#8E1C28"
              outlineScale={1.18}
            />
            <mesh position={[0, 0, 0.03]}>
              <sphereGeometry args={[0.032, 10, 10]} />
              <meshBasicMaterial color="#66111B" />
            </mesh>
          </group>
        )}

        {/* Purple polka dots for Ibu */}
        {role === 'ibu' &&
          [
            [-0.12, 0.08, 0.21],
            [0.11, 0.14, 0.21],
            [0, -0.05, 0.22],
            [-0.13, -0.14, 0.2],
            [0.14, -0.12, 0.2],
          ].map(([dx, dy, dz], i) => (
            <mesh key={i} position={[dx, dy, dz]}>
              <sphereGeometry args={[0.026, 10, 10]} />
              <meshBasicMaterial color="#D9B7D6" />
            </mesh>
          ))}

        {/* Belt + Gold Buckle for Teknisi */}
        {role === 'teknisi' && (
          <>
            <mesh position={[0, -0.16, 0]}>
              <cylinderGeometry args={[0.295, 0.295, 0.06, 18]} />
              <meshBasicMaterial color={INK} />
            </mesh>
            <mesh position={[0, -0.16, 0.23]}>
              <boxGeometry args={[0.11, 0.08, 0.04]} />
              <meshBasicMaterial color="#E5BD3A" />
            </mesh>
          </>
        )}

        {/* Left Arm */}
        <group position={[-0.31, 0.24, 0]} rotation={[leftArmRotX, 0, leftArmRotZ]}>
          <ToonMesh
            geometry={<cylinderGeometry args={[0.036, 0.036, 0.52, 10]} />}
            color={shirtColor}
            outlineScale={[1.42, 1.02, 1.42]}
            position={[0, -0.24, 0]}
          />
          <ToonMesh
            geometry={<sphereGeometry args={[0.065, 12, 12]} />}
            color={skinColor}
            outlineScale={1.18}
            position={[0, -0.5, 0]}
          />
        </group>

        {/* Right Arm + Held 3D Prop */}
        <group position={[0.31, 0.24, 0]} rotation={[rightArmRotX, 0, rightArmRotZ]}>
          <ToonMesh
            geometry={<cylinderGeometry args={[0.036, 0.036, 0.52, 10]} />}
            color={shirtColor}
            outlineScale={[1.42, 1.02, 1.42]}
            position={[0, -0.24, 0]}
          />
          <ToonMesh
            geometry={<sphereGeometry args={[0.065, 12, 12]} />}
            color={skinColor}
            outlineScale={1.18}
            position={[0, -0.5, 0]}
          />

          {/* Held AC Remote */}
          {(armPose === 'pointRemote' || armPose === 'sneakyRemote') && remoteTex && (
            <group position={[0.02, -0.62, 0.08]} rotation={[0.4, 0, -0.2]}>
              <ToonMesh
                geometry={<boxGeometry args={[0.15, 0.34, 0.05]} />}
                color="#E5DFD3"
                outlineScale={1.12}
              />
              <mesh position={[0, 0, 0.028]}>
                <planeGeometry args={[0.14, 0.32]} />
                <meshBasicMaterial map={remoteTex} />
              </mesh>
            </group>
          )}

          {/* Held Cardboard Hand Fan */}
          {armPose === 'fanSelf' && (
            <group position={[0, -0.66, 0.06]} rotation={[0.2, 0.3, 0]}>
              <ToonMesh
                geometry={<cylinderGeometry args={[0.18, 0.18, 0.025, 18]} />}
                color="#E3CF8A"
                rotation={[Math.PI / 2, 0, 0]}
                outlineScale={1.08}
              />
            </group>
          )}

          {/* Held Tea Mug */}
          {armPose === 'holdTea' && (
            <ToonMesh
              geometry={<cylinderGeometry args={[0.08, 0.07, 0.14, 14]} />}
              color="#369A82"
              position={[0, -0.56, 0.06]}
              outlineScale={1.12}
            />
          )}
        </group>

        {/* Held PLN Bill (in front of chest between hands) */}
        {armPose === 'holdBill' && billTex && (
          <group position={[0, 0.02, 0.44]} rotation={[-0.18, 0, Math.sin(frame * 0.4) * 0.04]}>
            <mesh>
              <planeGeometry args={[0.52, 0.66]} />
              <meshBasicMaterial map={billTex} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0, -0.01]}>
              <boxGeometry args={[0.54, 0.68, 0.01]} />
              <meshBasicMaterial color={INK} />
            </mesh>
          </group>
        )}

        {/* Oblate Spheroid Head (1.28:1 aspect ratio, exact DESAIN.md!) */}
        <group
          position={[0, 0.72, 0]}
          rotation={[
            headPitch + extraHeadPitch,
            headYaw + extraHeadYaw + Math.sin(frame * 0.04) * 0.04,
            Math.sin(frame * 0.05) * 0.025,
          ]}
        >
          {/* Main Head */}
          <ToonMesh
            geometry={<sphereGeometry args={[0.36, 28, 22]} />}
            color={skinColor}
            scale={[1.26, 0.98, 1.04]}
            outlineScale={1.055}
          />
          {/* Ears (hidden for hijab role so hijab wraps cleanly) */}
          {role !== 'ibu' && (
            <>
              <ToonMesh
                geometry={<sphereGeometry args={[0.085, 14, 14]} />}
                color={skinColor}
                position={[-0.45, -0.01, -0.02]}
                outlineScale={1.14}
              />
              <ToonMesh
                geometry={<sphereGeometry args={[0.085, 14, 14]} />}
                color={skinColor}
                position={[0.45, -0.01, -0.02]}
                outlineScale={1.14}
              />
            </>
          )}

          {/* Crisp 2D Face Decal Plane curving cleanly over front of head */}
          <mesh position={[0, 0.01, 0.378]}>
            <planeGeometry args={[0.68, 0.62]} />
            <meshBasicMaterial map={faceTex} transparent alphaTest={0.05} />
          </mesh>

          {/* Headwear / Hair */}
          {role === 'bapak' && (
            // Classic black Indonesian peci with top rounded trapezoid silhouette
            <ToonMesh
              geometry={<cylinderGeometry args={[0.33, 0.39, 0.31, 22]} />}
              color={EXPLAINER_TOKENS.characters.peciHair}
              scale={[1.18, 1, 0.96]}
              position={[0, 0.33, -0.02]}
              outlineScale={1.06}
            />
          )}

          {role === 'ibu' && (
            // Clean non-intersecting Cream Hijab wrap seated cleanly behind front face hemisphere!
            <>
              <ToonMesh
                geometry={<sphereGeometry args={[0.44, 28, 22]} />}
                color={EXPLAINER_TOKENS.characters.outfits.ibuHijabCream}
                scale={[1.26, 1.14, 0.92]}
                position={[0, 0.05, -0.17]}
                outlineScale={1.05}
              />
              <ToonMesh
                geometry={<cylinderGeometry args={[0.38, 0.44, 0.34, 22]} />}
                color={EXPLAINER_TOKENS.characters.outfits.ibuHijabCream}
                position={[0, -0.35, -0.08]}
                outlineScale={1.055}
              />
            </>
          )}

          {role === 'keponakan' && (
            // Cute rounded short dark hair cap seated cleanly ABOVE eyebrows so eyes always show!
            <ToonMesh
              geometry={<sphereGeometry args={[0.37, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.42]} />}
              color={EXPLAINER_TOKENS.characters.peciHair}
              scale={[1.28, 1.0, 1.08]}
              position={[0, 0.14, -0.04]}
              outlineScale={1.05}
            />
          )}

          {role === 'ilmuwan' && (
            // 1966 Psychologist Jack Brehm scholarly grey side-tufts & swept hair
            <>
              <ToonMesh
                geometry={<sphereGeometry args={[0.37, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.48]} />}
                color="#7B746E"
                scale={[1.3, 0.96, 1.08]}
                position={[0, 0.11, -0.04]}
                outlineScale={1.05}
              />
              <ToonMesh
                geometry={<sphereGeometry args={[0.13, 14, 14]} />}
                color="#8B837C"
                position={[-0.44, 0.12, -0.04]}
                outlineScale={1.12}
              />
              <ToonMesh
                geometry={<sphereGeometry args={[0.13, 14, 14]} />}
                color="#8B837C"
                position={[0.44, 0.12, -0.04]}
                outlineScale={1.12}
              />
            </>
          )}

          {role === 'teknisi' && (
            // Technical Navy Cap with brim
            <>
              <ToonMesh
                geometry={<sphereGeometry args={[0.37, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.52]} />}
                color="#143064"
                scale={[1.26, 1.0, 1.08]}
                position={[0, 0.08, 0]}
                outlineScale={1.05}
              />
              <ToonMesh
                geometry={<boxGeometry args={[0.52, 0.045, 0.28]} />}
                color="#10254D"
                position={[0, 0.14, 0.32]}
                rotation={[0.14, 0, 0]}
                outlineScale={1.08}
              />
            </>
          )}
        </group>
      </group>

      {/* 3D Floating Comic Speech Bubble above character head (counter-rotated to face camera cleanly!) */}
      {speechBubble && bubbleTex && bubblePop > 0.01 && (
        <group
          position={[bubbleShakeX, 2.52 + (speechBubble.offsetY ?? 0), 0.18]}
          rotation={[0, -rotationY, 0]}
          scale={[
            bubblePop * (speechBubble.scale ?? 1),
            bubblePop * (speechBubble.scale ?? 1),
            1,
          ]}
        >
          <mesh>
            <planeGeometry args={[1.45, 0.68]} />
            <meshBasicMaterial map={bubbleTex} transparent alphaTest={0.05} side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}
    </group>
  );
};
