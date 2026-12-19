import { loadFont as loadMontserrat } from '@remotion/google-fonts/Montserrat';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadCourierPrime } from '@remotion/google-fonts/CourierPrime';

const montserrat = loadMontserrat('normal', {
  weights: ['700', '800', '900'],
  subsets: ['latin'],
});

const inter = loadInter('normal', {
  weights: ['500', '700', '800'],
  subsets: ['latin'],
});

const courier = loadCourierPrime('normal', {
  weights: ['400', '700'],
  subsets: ['latin'],
});

export const FONTS = {
  signage: montserrat.fontFamily,
  technical: inter.fontFamily,
  mono: courier.fontFamily,
} as const;
