import { linearTiming } from '@remotion/transitions';
import { Easing, interpolate } from 'remotion';

// Signature transition DESAIN.md: 5-frame linear micro cross-dissolve (167ms @ 30fps)
export const MICRO_DISSOLVE_FRAMES = 5;
export const MICRO_DISSOLVE = linearTiming({ durationInFrames: MICRO_DISSOLVE_FRAMES });

export type ExplainerCameraPreset =
  | 'smoothTruck'
  | 'dramaticDollyIn'
  | 'whipPanLand'
  | 'craneTilt'
  | 'steadyObserve'
  | 'loopPullbackLock';

const EASING_MAP: Record<ExplainerCameraPreset, (t: number) => number> = {
  smoothTruck: Easing.inOut(Easing.cubic),
  dramaticDollyIn: Easing.inOut(Easing.cubic),
  whipPanLand: Easing.out(Easing.cubic),
  craneTilt: Easing.inOut(Easing.quad),
  steadyObserve: Easing.linear,
  loopPullbackLock: Easing.bezier(0.22, 1, 0.36, 1),
};

export const computeCameraProgress = (
  frame: number,
  durationInFrames: number,
  preset: ExplainerCameraPreset,
  lockFramesAtEnd = 0,
): number => {
  const lock = preset === 'loopPullbackLock' ? (lockFramesAtEnd || 28) : lockFramesAtEnd;
  const activeEnd = Math.max(1, durationInFrames - lock);
  return interpolate(frame, [0, activeEnd], [0, 1], {
    easing: EASING_MAP[preset],
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};
