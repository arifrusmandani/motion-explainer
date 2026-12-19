import type { ExplainerCameraPreset } from '../design/transitions';
import type {
  ExplainerArmPose,
  ExplainerMood,
  ExplainerMotionMode,
  ExplainerRole,
  ExplainerSpeechBubble,
  ExplainerWalkMove,
} from '../scene3d/ExplainerStickman3D';

export type ExplainerSetType =
  | 'bedroomMain'
  | 'acRemoteClose'
  | 'outdoorAc'
  | 'plnMeterClose'
  | 'blueprintXray'
  | 'whiteboardTips'
  | 'budgetTable'
  | 'budgetLedgerClose'
  | 'phoneFinanceClose'
  | 'blueprintFinance'
  | 'whiteboardBudget'
  | 'livingRoom36'
  | 'thermometerClose'
  | 'blueprintVent'
  | 'whiteboardVent'
  | 'familyRoom4'
  | 'lab1966Stage'
  | 'brainFilter3D'
  | 'choiceFlipStage'
  | 'whiteboardParenting'
  | 'kitchenFridge5'
  | 'fridgeInteriorPov'
  | 'fridgeCompare3D'
  | 'blueprintThermal'
  | 'whiteboardFridge'
  | 'livingSofaShop6'
  | 'scaleBalance3D'
  | 'cartTunnel3D'
  | 'mathCompare6'
  | 'whiteboardOngkir'
  | 'kitchenSink7'
  | 'microscopeCity3D'
  | 'toiletVsSponge3D'
  | 'spongeCare3D'
  | 'whiteboardSpons'
  | 'studyRoom8'
  | 'brainBreaker8'
  | 'calmBreath8'
  | 'whiteboardBrain8'
  | 'wallOutlet9'
  | 'copperXray9'
  | 'safetyCompare9'
  | 'whiteboardSafety9'
  | 'bedroomSleep10'
  | 'sleepWave10'
  | 'sleepCompare10'
  | 'whiteboardSleep10'
  | 'kitchenStove11'
  | 'burnerXray11'
  | 'stoveCompare11'
  | 'whiteboardStove11'
  | 'livingRoomGadget12'
  | 'dopamineXray12'
  | 'gadgetCompare12'
  | 'whiteboardGadget12';

export type ExplainerLightingMood =
  | 'daylightInterior'
  | 'brightExterior'
  | 'blueprintXray'
  | 'vintageLab1966'
  | 'midnightKitchen'
  | 'microscopeCavern'
  | 'coolWhiteRoom'
  | 'warmAmberRoom';

export interface ExplainerActorConfig {
  id: string;
  role: ExplainerRole;
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  mood: ExplainerMood;
  moodAfter?: { atLocalFrame: number; mood: ExplainerMood };
  armPose?: ExplainerArmPose;
  blush?: boolean;
  sweatDrop?: boolean;
  headYaw?: number;
  headPitch?: number;
  motionMode?: ExplainerMotionMode;
  walkMove?: ExplainerWalkMove;
  speechBubble?: ExplainerSpeechBubble;
}

export interface ExplainerOrbitArc {
  center: [number, number, number];
  radius: number;
  radiusTo?: number;
  thetaFromDeg: number;
  thetaToDeg: number;
  yFrom: number;
  yTo: number;
}

export interface ExplainerShotConfig {
  id: string;
  act: 1 | 2 | 3 | 4 | 5;
  /** Durasi di TransitionSeries (termasuk +5f overlap dissolve keluar kecuali shot terakhir). */
  sequenceDurationInFrames: number;
  set: ExplainerSetType;
  lighting: ExplainerLightingMood;
  camera: {
    preset: ExplainerCameraPreset;
    camFrom: [number, number, number];
    camTo: [number, number, number];
    lookFrom: [number, number, number];
    lookTo: [number, number, number];
    fov?: number;
    lockFramesAtEnd?: number;
    orbitArc?: ExplainerOrbitArc;
    rollFromDeg?: number;
    rollToDeg?: number;
    impactBounceFrames?: number[];
  };
  /** Visual options spesifik set */
  acTemp?: number;
  acAlertHot?: boolean;
  acVibrate?: boolean;
  clockStartMin?: number;
  clockEndMin?: number;
  showHeroRemote?: boolean;
  heroRemoteTempFrom?: number;
  heroRemoteTempTo?: number;
  showStandingFan?: boolean;
  showPlnMeterOnWall?: boolean;
  meterKwhFrom?: number;
  meterKwhTo?: number;
  meterAlarm?: boolean;
  meterStampAtFrame?: number;
  blueprintMode?: 'intro' | 'thermostat' | 'save25' | 'burn16';
  blueprintProgressRange?: [number, number];
  /** Episode 2 (Keuangan Rumah Tangga) options */
  showHeroEnvelope?: boolean;
  envelopeAlert?: boolean;
  envelopeAmount?: string;
  receiptStackCount?: number;
  showThreeJars?: boolean;
  dropCoins?: boolean;
  showWaterDrips?: boolean;
  tablePhoneMode?: 'none' | 'notif' | 'midnightPromo';
  phoneFinanceMode?: 'notif' | 'coffee' | 'flashsale' | 'mbanking' | 'safeBalance' | 'midnightPromo';
  balanceFrom?: number;
  balanceTo?: number;
  financeStampAtFrame?: number;
  blueprintFinanceMode?: 'intro' | 'psychology' | 'math' | 'compare';
  /** Episode 3 (Desain Rumah Tipe 36 & Ventilasi Silang) options */
  roomTempFrom?: number;
  roomTempTo?: number;
  roomAlertHot?: boolean;
  rearDoorOpen?: boolean;
  cabinetBlocked?: boolean;
  showRosterAndExhaust?: boolean;
  showHeroThermometer?: boolean;
  showCoolBreeze?: boolean;
  showTrappedHeat?: boolean;
  ventStampAtFrame?: number;
  blueprintVentMode?: 'intro' | 'deadEnd' | 'crossVent' | 'stackEffect';
  /** Episode 4 (Keluarga & Parenting — Psychological Reactance) options */
  cookieJarAlert?: boolean;
  cookieJarLidTilt?: boolean;
  showMysteryParcel?: boolean;
  showToysTidy?: boolean;
  showForbiddenSignGlow?: boolean;
  labMode?: 'desk1966' | 'redButton' | 'coiledSpring';
  buttonPressAtFrame?: number;
  springSnapAtFrame?: number;
  brainWordMode?: 'filterFade' | 'explodeNeon';
  choiceFlipMode?: 'flipReframe' | 'dualChoices';
  cardFlipAtFrame?: number;
  /** Episode 5 (Dapur & Kulkas Kosong vs Penuh — Thermal Mass) options */
  fridgeDoorFrom?: number;
  fridgeDoorTo?: number;
  fridgeFillMode?: 'empty' | 'ideal75' | 'blocked100';
  fridgeTempFrom?: number;
  fridgeTempTo?: number;
  showColdWaterfall?: boolean;
  showWarmAirIn?: boolean;
  compressorShake?: boolean;
  midnightKitchen?: boolean;
  highlightCompareRight?: boolean;
  thermalBlueprintMode?: 'thermalMass' | 'blocked100';
  /** Episode 6 (Keuangan — Jebakan Promo Gratis Ongkir) options */
  shopParcelCount?: number;
  shopPhoneMode?: 'none' | 'needMore' | 'unlockedFree' | 'overnight24h' | 'bapakTools';
  shopPhoneCentered?: boolean;
  scaleTipAtFrame?: number;
  /** Episode 7 (Dapur & Kebersihan — Spons Cuci Piring vs Dudukan Toilet) options */
  spongeMode?: 'wetSink' | 'soakingBowl' | 'dryStanding' | 'boilingBowl';
  showFaucetWater?: boolean;
  showStinkFumes?: boolean;
  showSoapBubbles?: boolean;
  showBoilingSteam?: boolean;
  showHelmetTwist?: boolean;
  microscopeHudMode?: 'hotel5' | 'germany2017' | 'moraxella' | 'soapMyth';
  spongeCareMode?: 'soakVsDry' | 'boilAndSeparate';
  /** Episode 8 (Parenting & Ilmu Saraf — Amygdala Hijack & Co-Regulation) options */
  spillState?: 'standing' | 'spilledJuice' | 'cleanedUp' | 'bapakCoffeeSpill';
  showShoutWaves?: boolean;
  showWarmHearts?: boolean;
  brainHudMode?: 'hijackIntro' | 'alarmOn' | 'logicOff' | 'hideMistake' | 'coRegulate';
  brainAlarmOn?: boolean;
  brainLogicOn?: boolean;
  switchFlipAtFrame?: number;
  calmCompareMode?: 'shoutVsCalm' | 'breathAndEval';
  showBreathingOrb?: boolean;
  /** Episode 9 (Keamanan Listrik Rumah — Colokan Tumpuk & Loose Contact) options */
  outletMode?: 'tplugTower' | 'meltingSmoke' | 'safeSniStrip' | 'bapakAdapterTwist';
  showElectricSparks?: boolean;
  showOutletSmoke?: boolean;
  electricHudMode?: 'mcbBlindspot' | 'looseContact' | 'resistiveHeat' | 'brassVsThin';
  safetyCompareMode?: 'tplugVsStrip' | 'highWattSeparate';
  /** Episode 10 (Kesehatan & Tidur — Cahaya Biru LED, Melatonin & Deep Sleep) options */
  sleepLightMode?: 'brightCoolWhite' | 'warmAmberDim' | 'darkCurtain' | 'bapakPhoneGlow';
  showBlueRays?: boolean;
  sleepHudMode?: 'blueLightTrick' | 'melatoninDrop' | 'deepSleepCut' | 'amberRestore';
  sleepCompareMode?: 'whiteVsDark' | 'curtainAndGadget';
  /** Episode 11 (Dapur & Gas/Memasak — Api Kompor Oranye vs Biru) options */
  stoveFlameMode?: 'orangeSoot' | 'blueSharp' | 'cleaningBrush' | 'bapakBurnedEgg';
  showSootSmoke?: boolean;
  stoveHudMode?: 'incompleteBurn' | 'cloggedHoles' | 'tempCompare' | 'cleanBlue';
  stoveCompareMode?: 'orangeVsBlue' | 'cleanAndAirShutter';
  /** Episode 12 (Kebiasaan Keluarga & Gadget — Dopamine Crash & Landasan Pacu) options */
  gadgetRoomMode?: 'glowing' | 'snatchedOff' | 'countdown5' | 'blocksPlay' | 'bapakWifiTwist';
  showTantrumSparks?: boolean;
  dopamineHudMode?: 'dopamineSpike' | 'dopamineCrash' | 'childBrainShock' | 'smoothRunway';
  gadgetCompareMode?: 'abruptVsRunway' | 'countdownAndBridge';
  sunbeam?: boolean;
  dofLeafCorner?: 'none' | 'bottomRight' | 'topLeft';
  actors?: ExplainerActorConfig[];
  voLine: string;
}

export interface ExplainerSfxCue {
  id: string;
  src: string;
  startFrame: number;
  durationInFrames?: number;
  volume?: number;
  fadeOutFrames?: number;
}

export interface ExplainerEpisodeConfig {
  id: string;
  title: string;
  fps: 30;
  totalFrames: number;
  seamlessLoop: boolean;
  voSrc: string;
  bgmSrc?: string;
  shots: ExplainerShotConfig[];
  sfxCues: ExplainerSfxCue[];
}
