import React from 'react';
import { Audio, Easing, interpolate, Sequence, staticFile } from 'remotion';
import type { ExplainerSfxCue } from '../data/episode.schema';

export const ExplainerAudioMixer: React.FC<{
  voSrc: string;
  bgmSrc?: string;
  totalFrames: number;
  sfxCues: ExplainerSfxCue[];
}> = ({ voSrc, bgmSrc, totalFrames, sfxCues }) => {
  // Bus 2: Minimalist Pentatonic Bed (-25 dB di bawah VO, micro fade 6f di ujung agar loop mulus)
  const bgmVolume = (f: number) => {
    const base = 0.085;
    const edgeIn = interpolate(f, [0, 6], [0, 1], { extrapolateRight: 'clamp' });
    const edgeOut = interpolate(f, [totalFrames - 6, totalFrames], [1, 0], {
      extrapolateLeft: 'clamp',
    });
    return base * edgeIn * edgeOut;
  };

  return (
    <>
      <Audio src={staticFile(voSrc)} volume={1.0} />
      {bgmSrc && <Audio src={staticFile(bgmSrc)} volume={bgmVolume} loop />}
      {sfxCues.map((cue) => (
        <Sequence
          key={cue.id}
          from={cue.startFrame}
          durationInFrames={cue.durationInFrames}
          layout="none"
        >
          <Audio
            src={staticFile(cue.src)}
            volume={(localF) => {
              const v = cue.volume ?? 0.3;
              if (!cue.fadeOutFrames || !cue.durationInFrames) return v;
              return (
                v *
                interpolate(
                  localF,
                  [cue.durationInFrames - cue.fadeOutFrames, cue.durationInFrames],
                  [1, 0],
                  {
                    easing: Easing.out(Easing.quad),
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  },
                )
              );
            }}
          />
        </Sequence>
      ))}
    </>
  );
};
