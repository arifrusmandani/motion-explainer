import React from 'react';
import { TransitionSeries } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import type { ExplainerEpisodeConfig } from '../data/episode.schema';
import { MICRO_DISSOLVE } from '../design/transitions';
import { ExplainerStage3D } from '../scene3d/ExplainerStage3D';
import { ExplainerAudioMixer } from './ExplainerAudioMixer';
import '../design/fonts';

export const ExplainerComposition: React.FC<{ episode: ExplainerEpisodeConfig }> = ({
  episode,
}) => {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', backgroundColor: '#193C66' }}>
      <TransitionSeries>
        {episode.shots.map((shot, idx) => (
          <React.Fragment key={shot.id}>
            <TransitionSeries.Sequence durationInFrames={shot.sequenceDurationInFrames}>
              <ExplainerStage3D shot={shot} />
            </TransitionSeries.Sequence>
            {idx < episode.shots.length - 1 && (
              <TransitionSeries.Transition presentation={fade()} timing={MICRO_DISSOLVE} />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>

      <ExplainerAudioMixer
        voSrc={episode.voSrc}
        bgmSrc={episode.bgmSrc}
        totalFrames={episode.totalFrames}
        sfxCues={episode.sfxCues}
      />
    </div>
  );
};
