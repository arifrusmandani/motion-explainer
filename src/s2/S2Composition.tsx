import React, { useMemo } from 'react';
import { Sequence, useCurrentFrame } from 'remotion';
import { ExplainerAudioMixer } from '../components/ExplainerAudioMixer';
import type { S2EpisodeConfig } from './s2.schema';
import { ChannelSwitchOverlay } from './shared/ChannelSwitchOverlay';
import { KeywordPopup } from './shared/KeywordPopup';
import { PageFlipOverlay } from './shared/PageFlipOverlay';
import { PixelWipeOverlay } from './shared/PixelWipeOverlay';
import { resolveKeywords, resolveShots } from './shared/timing';
import type { GameIsoShot } from './styles/gameIso/gameIso.types';
import { GameIsoStage } from './styles/gameIso/GameIsoStage';
import type { PapercraftShot } from './styles/papercraft/papercraft.types';
import { PapercraftStage } from './styles/papercraft/PapercraftStage';
import type { RetroTvShot } from './styles/retroTv/retroTv.types';
import { RetroTvStage } from './styles/retroTv/RetroTvStage';
import './shared/s2Fonts';

/**
 * Master Composition Season 2 ("Tebak Dulu!").
 * Mendukung seluruh 3 style pack (gameIso, papercraft, retroTv) — terpisah 100% dari Season 1.
 */
export const S2Composition: React.FC<{ episode: S2EpisodeConfig }> = ({ episode }) => {
  const frame = useCurrentFrame();

  const resolvedShots = useMemo(
    () => resolveShots(episode.shots, episode.segments, episode.totalFrames),
    [episode.shots, episode.segments, episode.totalFrames],
  );
  const resolvedKeywords = useMemo(
    () => resolveKeywords(episode.keywords, episode.segments, episode.totalFrames),
    [episode.keywords, episode.segments, episode.totalFrames],
  );

  const transDur = episode.style === 'papercraft' ? 12 : episode.style === 'retroTv' ? 8 : 10;
  const transHalf = Math.floor(transDur / 2);
  let activeTransLocal = -1;
  for (let i = 1; i < resolvedShots.length; i++) {
    const boundary = resolvedShots[i].from;
    const local = frame - (boundary - transHalf);
    if (local >= 0 && local < transDur) {
      activeTransLocal = local;
      break;
    }
  }

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', backgroundColor: '#132A3E' }}>
      {resolvedShots.map(({ shot, from, durationInFrames, beatFrames }) => (
        <Sequence key={shot.id} from={from} durationInFrames={durationInFrames}>
          {episode.style === 'papercraft' ? (
            <PapercraftStage
              shot={shot as PapercraftShot}
              quiz={episode.quiz}
              durationInFrames={durationInFrames}
              beatFrames={beatFrames}
            />
          ) : episode.style === 'retroTv' ? (
            <RetroTvStage
              shot={shot as RetroTvShot}
              quiz={episode.quiz}
              durationInFrames={durationInFrames}
              beatFrames={beatFrames}
            />
          ) : (
            <GameIsoStage
              shot={shot as GameIsoShot}
              quiz={episode.quiz}
              durationInFrames={durationInFrames}
              beatFrames={beatFrames}
            />
          )}
        </Sequence>
      ))}

      {/* Kata Kunci Muncul Satu Per Satu (Sinkron ke frasa VO) */}
      {resolvedKeywords.map(({ keyword, from, durationInFrames }, idx) => (
        <Sequence key={`kw_${idx}`} from={from} durationInFrames={durationInFrames}>
          <KeywordPopup
            text={keyword.text}
            tone={keyword.tone}
            durationInFrames={durationInFrames}
            styleId={episode.style}
          />
        </Sequence>
      ))}

      {/* Transisi Khas per Style Pack */}
      {episode.style === 'gameIso' && activeTransLocal >= 0 && (
        <PixelWipeOverlay localFrame={activeTransLocal} />
      )}
      {episode.style === 'papercraft' && activeTransLocal >= 0 && (
        <PageFlipOverlay localFrame={activeTransLocal} />
      )}
      {episode.style === 'retroTv' && activeTransLocal >= 0 && (
        <ChannelSwitchOverlay localFrame={activeTransLocal} />
      )}

      {/* Audio Mixer Bersama (VO + BGM + SFX) */}
      <ExplainerAudioMixer
        voSrc={episode.voSrc}
        bgmSrc={episode.bgmSrc}
        totalFrames={episode.totalFrames}
        sfxCues={episode.sfxCues}
      />
    </div>
  );
};
