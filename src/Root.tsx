import React from 'react';
import { Composition } from 'remotion';
import { ExplainerComposition } from './components/ExplainerComposition';
import { EP01_AC_16 } from './data/ep01-ac-16';
import { EP02_BOCOR_HALUS } from './data/ep02-bocor-halus';
import { EP03_RUMAH_PENGAP } from './data/ep03-rumah-pengap';
import { EP04_ANAK_MELAWAN } from './data/ep04-anak-melawan';
import { EP05_KULKAS_KOSONG } from './data/ep05-kulkas-kosong';
import { EP06_GRATIS_ONGKIR } from './data/ep06-gratis-ongkir';
import { EP07_SPONS_DAPUR } from './data/ep07-spons-dapur';
import { EP08_MEMBENTAK_ANAK } from './data/ep08-membentak-anak';
import { EP09_COLOKAN_TUMPUK } from './data/ep09-colokan-tumpuk';
import { EP10_TIDUR_TERANG } from './data/ep10-tidur-terang';
import { EP11_API_KOMPOR } from './data/ep11-api-kompor';
import { EP12_ANAK_REWEL_HP } from './data/ep12-anak-rewel-hp';
import { EXPLAINER_TOKENS } from './design/tokens';
import { S2Composition } from './s2/S2Composition';
import { EP13_MAGIC_COM } from './s2/data/ep13-magic-com';
import { EP14_SAYUR_SANTAN } from './s2/data/ep14-sayur-santan';
import { EP15_PANASIN_MOTOR } from './s2/data/ep15-panasin-motor';
import { EP16_MANDI_SHOWER } from './s2/data/ep16-mandi-shower';
import { EP17_TALENAN_KAYU } from './s2/data/ep17-talenan-kayu';
import { EP18_JEMURAN_APEK } from './s2/data/ep18-jemuran-apek';
import { EP19_AC_NYALA_MATI } from './s2/data/ep19-ac-nyala-mati';
import { EP20_DAGING_BEKU } from './s2/data/ep20-daging-beku';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={EP01_AC_16.id}
        component={ExplainerComposition}
        durationInFrames={EP01_AC_16.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP01_AC_16 }}
      />
      <Composition
        id={EP02_BOCOR_HALUS.id}
        component={ExplainerComposition}
        durationInFrames={EP02_BOCOR_HALUS.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP02_BOCOR_HALUS }}
      />
      <Composition
        id={EP03_RUMAH_PENGAP.id}
        component={ExplainerComposition}
        durationInFrames={EP03_RUMAH_PENGAP.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP03_RUMAH_PENGAP }}
      />
      <Composition
        id={EP04_ANAK_MELAWAN.id}
        component={ExplainerComposition}
        durationInFrames={EP04_ANAK_MELAWAN.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP04_ANAK_MELAWAN }}
      />
      <Composition
        id={EP05_KULKAS_KOSONG.id}
        component={ExplainerComposition}
        durationInFrames={EP05_KULKAS_KOSONG.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP05_KULKAS_KOSONG }}
      />
      <Composition
        id={EP06_GRATIS_ONGKIR.id}
        component={ExplainerComposition}
        durationInFrames={EP06_GRATIS_ONGKIR.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP06_GRATIS_ONGKIR }}
      />
      <Composition
        id={EP07_SPONS_DAPUR.id}
        component={ExplainerComposition}
        durationInFrames={EP07_SPONS_DAPUR.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP07_SPONS_DAPUR }}
      />
      <Composition
        id={EP08_MEMBENTAK_ANAK.id}
        component={ExplainerComposition}
        durationInFrames={EP08_MEMBENTAK_ANAK.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP08_MEMBENTAK_ANAK }}
      />
      <Composition
        id={EP09_COLOKAN_TUMPUK.id}
        component={ExplainerComposition}
        durationInFrames={EP09_COLOKAN_TUMPUK.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP09_COLOKAN_TUMPUK }}
      />
      <Composition
        id={EP10_TIDUR_TERANG.id}
        component={ExplainerComposition}
        durationInFrames={EP10_TIDUR_TERANG.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP10_TIDUR_TERANG }}
      />
      <Composition
        id={EP11_API_KOMPOR.id}
        component={ExplainerComposition}
        durationInFrames={EP11_API_KOMPOR.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP11_API_KOMPOR }}
      />
      <Composition
        id={EP12_ANAK_REWEL_HP.id}
        component={ExplainerComposition}
        durationInFrames={EP12_ANAK_REWEL_HP.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP12_ANAK_REWEL_HP }}
      />
      {/* ==================== SEASON 2 ("TEBAK DULU!" — MULTI-STYLE PACKS) ==================== */}
      <Composition
        id={EP13_MAGIC_COM.id}
        component={S2Composition}
        durationInFrames={EP13_MAGIC_COM.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP13_MAGIC_COM }}
      />
      <Composition
        id={EP14_SAYUR_SANTAN.id}
        component={S2Composition}
        durationInFrames={EP14_SAYUR_SANTAN.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP14_SAYUR_SANTAN }}
      />
      <Composition
        id={EP15_PANASIN_MOTOR.id}
        component={S2Composition}
        durationInFrames={EP15_PANASIN_MOTOR.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP15_PANASIN_MOTOR }}
      />
      <Composition
        id={EP16_MANDI_SHOWER.id}
        component={S2Composition}
        durationInFrames={EP16_MANDI_SHOWER.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP16_MANDI_SHOWER }}
      />
      <Composition
        id={EP17_TALENAN_KAYU.id}
        component={S2Composition}
        durationInFrames={EP17_TALENAN_KAYU.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP17_TALENAN_KAYU }}
      />
      <Composition
        id={EP18_JEMURAN_APEK.id}
        component={S2Composition}
        durationInFrames={EP18_JEMURAN_APEK.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP18_JEMURAN_APEK }}
      />
      <Composition
        id={EP19_AC_NYALA_MATI.id}
        component={S2Composition}
        durationInFrames={EP19_AC_NYALA_MATI.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP19_AC_NYALA_MATI }}
      />
      <Composition
        id={EP20_DAGING_BEKU.id}
        component={S2Composition}
        durationInFrames={EP20_DAGING_BEKU.totalFrames}
        fps={EXPLAINER_TOKENS.canvas.fps}
        width={EXPLAINER_TOKENS.canvas.width}
        height={EXPLAINER_TOKENS.canvas.height}
        defaultProps={{ episode: EP20_DAGING_BEKU }}
      />
    </>
  );
};
