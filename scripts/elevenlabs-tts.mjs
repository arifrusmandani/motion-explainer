import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

/**
 * Reusable ElevenLabs v4 Voiceover Generator for remotion-stickman-explainer.
 * Supports both `elevenlabs` CLI (Windows Credential Manager OAuth — default!) and SDK (`ELEVENLABS_API_KEY`).
 *
 * Distinct Bright/Energetic Explainer Voice Roster (100% separate from remotion-renungan's Brian/George/Sarah):
 * - maleEnergetic:   TX3LPaxmHKxFdv7VOQHJ (Liam - Energetic, Social Media Creator)
 * - femalePlayful:   cgSgspJ2msm6clMCkdW9 (Jessica - Playful, Bright, Warm)
 * - femaleQuirky:    FGY2WhTYpPnrIDTdsKH5 (Laura - Enthusiast, Quirky Attitude)
 * - maleHyped:       IKne3meq5aSn9XLyUdCD (Charlie - Deep, Confident, Energetic)
 */
export const EXPLAINER_VOICES = {
  maleEnergetic: 'TX3LPaxmHKxFdv7VOQHJ', // Liam
  femalePlayful: 'cgSgspJ2msm6clMCkdW9', // Jessica
  femaleQuirky: 'FGY2WhTYpPnrIDTdsKH5', // Laura
  maleHyped: 'IKne3meq5aSn9XLyUdCD', // Charlie
};

const SR = 44100;
const FPS = 30;
const DISSOLVE_F = 5;

function probeDurationSec(filePath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
    { encoding: 'utf8' },
  ).trim();
  return parseFloat(out);
}

export async function generateEpisodeElevenLabsVo({
  episodeSlug,
  voicePreset = 'maleEnergetic',
  voiceIdOverride,
  modelId = 'eleven_v4',
  languageCode = 'id',
  transport = 'cli',
  tempo = 1.06,
  stability = 0.45,
  similarityBoost = 0.78,
  segments,
  outAssetDir,
  tmpDir,
}) {
  const voiceId = voiceIdOverride ?? EXPLAINER_VOICES[voicePreset] ?? EXPLAINER_VOICES.maleEnergetic;
  const client = transport === 'sdk' ? new ElevenLabsClient() : null;

  fs.mkdirSync(outAssetDir, { recursive: true });
  fs.mkdirSync(tmpDir, { recursive: true });

  const trimmedWavs = [];
  const timeline = [];
  let cursorF = 0;

  console.log(
    `Generating ${segments.length} ElevenLabs (${modelId}, lang=${languageCode}, via=${transport}) segments for ${episodeSlug} using voice ${voiceId}...`,
  );

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const rawMp3 = path.join(tmpDir, `${seg.id}_raw.mp3`);
    const cleanWav = path.join(tmpDir, `${seg.id}_clean.wav`);

    if (!fs.existsSync(rawMp3) || fs.statSync(rawMp3).size < 1000) {
      if (transport === 'cli') {
        // Strip stale ELEVENLABS_API_KEY from child env so CLI uses active Windows Credential Manager OAuth account
        const childEnv = { ...process.env };
        delete childEnv.ELEVENLABS_API_KEY;
        const args = [
          'text-to-speech',
          'convert',
          '--voice-id',
          voiceId,
          '--model-id',
          modelId,
          '--text',
          seg.text,
          '--voice-settings.stability',
          String(stability),
          '--voice-settings.similarity-boost',
          String(similarityBoost),
          '--output',
          rawMp3,
        ];
        if (languageCode) {
          args.push('--language-code', languageCode);
        }
        const winCliJs = path.join(
          process.env.APPDATA ?? '',
          'npm',
          'node_modules',
          '@elevenlabs',
          'cli',
          'bin',
          'cli.js',
        );
        if (process.platform === 'win32' && fs.existsSync(winCliJs)) {
          execFileSync(process.execPath, [winCliJs, ...args], { env: childEnv, stdio: 'pipe' });
        } else {
          execFileSync('elevenlabs', args, { env: childEnv, stdio: 'pipe' });
        }
      } else {
        const audioStream = await client.textToSpeech.convert(voiceId, {
          text: seg.text,
          modelId,
          languageCode,
          outputFormat: 'mp3_44100_192',
          voiceSettings: {
            stability,
            similarityBoost,
          },
        });
        await pipeline(Readable.fromWeb(audioStream), fs.createWriteStream(rawMp3));
      }
    }

    // Trim leading/trailing silence cleanly and apply subtle snappy explainer tempo
    const prePadSec = i === 0 ? 0.05 : 0.06;
    const pauseAfterSec = seg.pauseAfter ?? 0.24;
    const trimmedWav = path.join(tmpDir, `${seg.id}_trim.wav`);
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-i',
        rawMp3,
        '-af',
        `silenceremove=start_periods=1:start_silence=0.02:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_silence=0.03:start_threshold=-42dB,areverse,atempo=${tempo}`,
        '-ac',
        '1',
        '-ar',
        String(SR),
        '-acodec',
        'pcm_s16le',
        trimmedWav,
      ],
      { stdio: 'ignore' },
    );

    const speechSec = probeDurationSec(trimmedWav);
    let totalSec = prePadSec + speechSec + pauseAfterSec;
    if (i === segments.length - 1) {
      totalSec = Math.max(totalSec, 2.3);
    }
    const netF = Math.round(totalSec * FPS);
    const exactDurSec = netF / FPS;

    // Pad segment to exact frame-aligned duration so video & audio stay 100% locked
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-i',
        trimmedWav,
        '-af',
        `adelay=${Math.round(prePadSec * 1000)}:all=1,apad=whole_dur=${exactDurSec.toFixed(6)}`,
        '-t',
        exactDurSec.toFixed(6),
        '-ac',
        '1',
        '-ar',
        String(SR),
        '-acodec',
        'pcm_s16le',
        cleanWav,
      ],
      { stdio: 'ignore' },
    );

    trimmedWavs.push(cleanWav);
    const seqDur = netF + (i < segments.length - 1 ? DISSOLVE_F : 0);
    timeline.push({
      id: seg.id,
      act: seg.act,
      text: seg.text,
      speechSec: Number(speechSec.toFixed(2)),
      globalStartFrame: cursorF,
      globalEndFrame: cursorF + netF,
      netFrames: netF,
      seqDur,
    });
    cursorF += netF;
    console.log(`  ${seg.id.padEnd(4)} : ${speechSec.toFixed(2)}s -> net=${netF}f | ${seg.text.slice(0, 56)}...`);
  }

  // Concatenate all frame-aligned WAVs and normalize to -16.5 LUFS crisp voice master
  const concatList = path.join(tmpDir, 'concat.txt');
  fs.writeFileSync(
    concatList,
    trimmedWavs.map((p) => `file '${p.replace(/\\/g, '/')}'`).join('\n'),
    'utf8',
  );
  const outVoMp3 = path.join(outAssetDir, 'vo.mp3');
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-f',
      'concat',
      '-safe',
      '0',
      '-i',
      concatList,
      '-af',
      'loudnorm=I=-16.5:TP=-1.5:LRA=9',
      '-b:a',
      '192k',
      '-ar',
      String(SR),
      outVoMp3,
    ],
    { stdio: 'ignore' },
  );

  const totalSec = cursorF / FPS;
  const wordCount = segments.reduce((acc, s) => acc + s.text.split(/\s+/).filter(Boolean).length, 0);
  const wpm = Math.round(wordCount / (totalSec / 60));

  const meta = {
    episodeSlug,
    voiceId,
    voicePreset,
    modelId,
    languageCode,
    totalFrames: cursorF,
    totalSec: Number(totalSec.toFixed(2)),
    wordCount,
    wpm,
    shots: timeline,
  };
  fs.writeFileSync(path.join(tmpDir, 'timeline.json'), JSON.stringify(meta, null, 2), 'utf8');
  console.log(`\nElevenLabs Master VO ready: ${outVoMp3}`);
  console.log(`Total: ${totalSec.toFixed(2)}s (${cursorF}f), ${wordCount} words (~${wpm} WPM)\n`);
  return meta;
}

// CLI entrypoint when invoked directly with a JSON spec path
if (
  process.argv[1] &&
  path.resolve(process.argv[1]) ===
    path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
) {
  const specPath = process.argv[2];
  if (!specPath) {
    console.log('Usage: node scripts/elevenlabs-tts.mjs <path-to-episode-vo-spec.json>');
    process.exit(0);
  }
  const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
  await generateEpisodeElevenLabsVo(spec);
}
