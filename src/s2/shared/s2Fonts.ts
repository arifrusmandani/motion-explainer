import { loadFont as loadPressStart } from '@remotion/google-fonts/PressStart2P';
import { loadFont as loadSilkscreen } from '@remotion/google-fonts/Silkscreen';
import { loadFont as loadFredoka } from '@remotion/google-fonts/Fredoka';

const pressStart = loadPressStart('normal', { weights: ['400'], subsets: ['latin'] });
const silkscreen = loadSilkscreen('normal', { weights: ['400', '700'], subsets: ['latin'] });
const fredoka = loadFredoka('normal', { weights: ['500', '600', '700'], subsets: ['latin'] });

export const S2_FONTS = {
  /** Judul & angka HUD game (Gaya B). */
  pixel: pressStart.fontFamily,
  /** Teks isi piksel yang lebih mudah dibaca (Gaya B). */
  pixelBody: silkscreen.fontFamily,
  /** Teks bulat ramah (cadangan papercraft / pertanyaan kuis). */
  rounded: fredoka.fontFamily,
} as const;
