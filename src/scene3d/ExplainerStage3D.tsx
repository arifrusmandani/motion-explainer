import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import type { ExplainerLightingMood, ExplainerShotConfig } from '../data/episode.schema';
import { EXPLAINER_TOKENS } from '../design/tokens';
import { computeCameraProgress } from '../design/transitions';
import {
  BedroomDioramaSet3D,
  BlueprintXraySet3D,
  HeroAcRemoteStand3D,
  OutdoorAcSet3D,
  PlnMeterBox3D,
  WhiteboardTipsSet3D,
} from './DioramaProps3D';
import {
  BlueprintFinanceSet3D,
  BudgetLedgerCloseSet3D,
  BudgetTableSet3D,
  PhoneFinanceCloseSet3D,
  WhiteboardBudgetSet3D,
} from './Ep02BudgetSets3D';
import {
  BlueprintVentSet3D,
  LivingRoom36Set3D,
  ThermometerCloseSet3D,
  WhiteboardVentSet3D,
} from './Ep03VentilasiSets3D';
import {
  BrainFilterSet3D,
  ChoiceFlipStage3D,
  FamilyRoom4Set3D,
  Lab1966Set3D,
  WhiteboardParentingSet3D,
} from './Ep04ParentingSets3D';
import {
  BlueprintThermalSet3D,
  FridgeCompare3DSet,
  FridgeInteriorPovSet3D,
  KitchenFridgeSet3D,
  WhiteboardFridgeSet3D,
} from './Ep05KulkasSets3D';
import {
  CartTunnelSet3D,
  GiantScaleBalanceSet3D,
  LivingSofaShopSet3D,
  MathCompareSet3D,
  WhiteboardOngkirSet3D,
} from './Ep06OngkirSets3D';
import {
  KitchenSinkSpongeSet3D,
  MicroscopeCitySet3D,
  SpongeCareCompareSet3D,
  ToiletVsSpongeCompareSet3D,
  WhiteboardSponsSet3D,
} from './Ep07SponsSets3D';
import {
  BrainBreaker3DSet,
  CalmBreathCompareSet3D,
  StudyRoomSpillSet3D,
  WhiteboardBrain8Set3D,
} from './Ep08BrainSets3D';
import {
  CopperXrayHeatSet3D,
  LivingWallOutletSet3D,
  SafetyCompare9Set3D,
  WhiteboardSafety9Set3D,
} from './Ep09ListrikSets3D';
import {
  BedroomSleep10Set3D,
  SleepCompare10Set3D,
  SleepWave3DSet,
  WhiteboardSleep10Set3D,
} from './Ep10TidurSets3D';
import {
  BurnerXray11Set3D,
  KitchenStove11Set3D,
  StoveCompare11Set3D,
  WhiteboardStove11Set3D,
} from './Ep11KomporSets3D';
import {
  DopamineXray12Set3D,
  GadgetCompare12Set3D,
  LivingRoomGadget12Set3D,
  WhiteboardGadget12Set3D,
} from './Ep12GadgetSets3D';
import { ExplainerStickman3D } from './ExplainerStickman3D';
import { getPlasterWallTexture } from './toonMaterials';

const SyncCamera3D: React.FC<{
  position: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
  rollDeg?: number;
}> = ({ position, lookAt, fov, rollDeg = 0 }) => {
  const { camera } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  if (cam.fov !== fov) {
    cam.fov = fov;
    cam.updateProjectionMatrix();
  }
  cam.position.set(position[0], position[1], position[2]);
  cam.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  if (rollDeg !== 0) {
    cam.rotateZ(THREE.MathUtils.degToRad(rollDeg));
  }
  cam.updateMatrixWorld();
  return null;
};

/** Bright, airy diorama lighting (DESAIN.md: cerah, tidak gelap muram, plus Vintage 1966 Lab & Midnight Fridge). */
const StageLights: React.FC<{ mood: ExplainerLightingMood }> = ({ mood }) => {
  if (mood === 'coolWhiteRoom') {
    return (
      <>
        <color attach="background" args={['#DDF2FF']} />
        <ambientLight intensity={0.86} color="#E6F8FF" />
        <hemisphereLight args={['#F0FBFF', '#7B9AB8', 0.72]} />
        <directionalLight position={[0.4, 5.5, 3.8]} intensity={1.45} color="#ECF9FF" castShadow />
        <pointLight position={[0, 3.6, -0.3]} intensity={2.6} distance={7} color="#BCEFFF" />
      </>
    );
  }
  if (mood === 'warmAmberRoom') {
    return (
      <>
        <color attach="background" args={['#3A2B4C']} />
        <ambientLight intensity={0.56} color="#FFD8A8" />
        <hemisphereLight args={['#FFE4B5', '#2D213D', 0.58]} />
        <directionalLight position={[2.8, 4.4, 4.2]} intensity={1.08} color="#FFCF86" castShadow />
        <pointLight position={[1.3, 1.35, -0.7]} intensity={3.0} distance={6.5} color="#FFB703" />
      </>
    );
  }
  if (mood === 'microscopeCavern') {
    return (
      <>
        <color attach="background" args={['#59420D']} />
        <ambientLight intensity={0.78} color="#FFF3C4" />
        <hemisphereLight args={['#B8FF9E', '#755412', 0.72]} />
        <directionalLight position={[2.6, 5.2, 4.4]} intensity={1.32} color="#FFF4CC" castShadow />
        <pointLight position={[0, 1.8, 0.8]} intensity={2.4} distance={6.5} color="#9EFF85" />
      </>
    );
  }
  if (mood === 'midnightKitchen') {
    return (
      <>
        <color attach="background" args={['#1A2742']} />
        <ambientLight intensity={0.48} color="#B8D4FA" />
        <hemisphereLight args={['#8CB4E8', '#222F4A', 0.55]} />
        <directionalLight position={[2.2, 4.5, 4.2]} intensity={0.85} color="#CBE5FF" castShadow />
        {/* Bright cool fridge interior light spilling out into midnight kitchen! */}
        <pointLight position={[0.1, 1.35, -0.35]} intensity={3.2} distance={6.5} color="#D8F6FF" />
      </>
    );
  }
  if (mood === 'vintageLab1966') {
    return (
      <>
        <color attach="background" args={['#144919']} />
        <ambientLight intensity={0.74} color="#FFF0D4" />
        <hemisphereLight args={['#FFE8B8', '#3B2818', 0.65]} />
        <directionalLight
          position={[2.8, 5.2, 4.5]}
          intensity={1.42}
          color="#FFE3A8"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[1.4, 2.7, -1.6]} intensity={2.4} distance={6.5} color="#FFD175" />
      </>
    );
  }
  if (mood === 'blueprintXray') {
    return (
      <>
        <color attach="background" args={[EXPLAINER_TOKENS.worlds.blueprintXray.bgDeep]} />
        <ambientLight intensity={0.85} color="#D8ECFF" />
        <directionalLight position={[2.5, 5, 5]} intensity={1.15} color="#FFFFFF" />
      </>
    );
  }
  if (mood === 'brightExterior') {
    return (
      <>
        <color attach="background" args={[EXPLAINER_TOKENS.worlds.exterior.skyDay]} />
        <ambientLight intensity={0.78} color="#FFF8EC" />
        <hemisphereLight args={['#E8F3FF', '#6F8F54', 0.72]} />
        <directionalLight
          position={[4, 6.5, 4.5]}
          intensity={1.45}
          color="#FFF5DE"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
      </>
    );
  }
  return (
    <>
      <color attach="background" args={[EXPLAINER_TOKENS.worlds.interior.wallPlaster]} />
      <ambientLight intensity={0.76} color="#FFF6E8" />
      <hemisphereLight args={['#FFF9EE', '#87725A', 0.68]} />
      <directionalLight
        position={[3.2, 5.8, 4.8]}
        intensity={1.38}
        color="#FFF5E2"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-3.2, 2.6, 2.2]} intensity={0.35} color="#C7DCF2" />
    </>
  );
};

const PlnMeterWallCloseSet3D: React.FC<{
  frame: number;
  kwh: number;
  isAlarm: boolean;
  stampProgress: number;
}> = ({ frame, kwh, isAlarm, stampProgress }) => {
  const plaster = React.useMemo(() => getPlasterWallTexture(), []);
  return (
    <group>
      <mesh position={[0, 2.2, -1.6]}>
        <planeGeometry args={[9, 6]} />
        <meshStandardMaterial map={plaster} roughness={0.95} />
      </mesh>
      <PlnMeterBox3D
        position={[0, 2.25, -1.35]}
        kwh={kwh}
        isAlarm={isAlarm}
        frame={frame}
        stampProgress={stampProgress}
        scale={1.35}
      />
    </group>
  );
};

const AcRemoteHeroCloseSet3D: React.FC<{
  frame: number;
  tempC: number;
  pressingDown: boolean;
}> = ({ frame, tempC, pressingDown }) => {
  const plaster = React.useMemo(() => getPlasterWallTexture(), []);
  return (
    <group>
      <mesh position={[0, 2.2, -2.0]}>
        <planeGeometry args={[9, 6]} />
        <meshStandardMaterial map={plaster} roughness={0.95} />
      </mesh>
      <HeroAcRemoteStand3D
        position={[0, 2.15, -0.65]}
        rotationY={Math.sin(frame * 0.04) * 0.14}
        tempC={tempC}
        pressingDown={pressingDown}
        scale={1.38}
      />
    </group>
  );
};

export const ExplainerStage3D: React.FC<{ shot: ExplainerShotConfig }> = ({ shot }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const dur = shot.sequenceDurationInFrames;

  const p = computeCameraProgress(frame, dur, shot.camera.preset, shot.camera.lockFramesAtEnd ?? 0);
  const lerp3 = (a: [number, number, number], b: [number, number, number]): [number, number, number] => [
    a[0] + (b[0] - a[0]) * p,
    a[1] + (b[1] - a[1]) * p,
    a[2] + (b[2] - a[2]) * p,
  ];

  let camPos: [number, number, number] = lerp3(shot.camera.camFrom, shot.camera.camTo);
  if (shot.camera.orbitArc) {
    const oa = shot.camera.orbitArc;
    const rad = oa.radius + ((oa.radiusTo ?? oa.radius) - oa.radius) * p;
    const theta = THREE.MathUtils.degToRad(oa.thetaFromDeg + (oa.thetaToDeg - oa.thetaFromDeg) * p);
    const cy = oa.yFrom + (oa.yTo - oa.yFrom) * p;
    camPos = [
      oa.center[0] + Math.sin(theta) * rad,
      cy,
      oa.center[2] + Math.cos(theta) * rad,
    ];
  }

  let rollDeg =
    shot.camera.rollFromDeg !== undefined || shot.camera.rollToDeg !== undefined
      ? (shot.camera.rollFromDeg ?? 0) +
        ((shot.camera.rollToDeg ?? shot.camera.rollFromDeg ?? 0) - (shot.camera.rollFromDeg ?? 0)) * p
      : 0;

  // Damped spring impact bounce on shout / red button slam / spring recoil!
  if (shot.camera.impactBounceFrames && shot.camera.impactBounceFrames.length > 0) {
    for (const impF of shot.camera.impactBounceFrames) {
      const df = frame - impF;
      if (df >= 0 && df <= 14) {
        const decay = Math.exp(-df * 0.28);
        const wave = Math.sin(df * 1.65);
        camPos = [camPos[0] + wave * 0.055 * decay, camPos[1] + Math.cos(df * 1.9) * 0.065 * decay, camPos[2]];
        rollDeg += wave * 1.9 * decay;
      }
    }
  }

  const lookPos = lerp3(shot.camera.lookFrom, shot.camera.lookTo);
  const fov = shot.camera.fov ?? 42;

  // Dynamic prop interpolations
  const clockMin =
    shot.clockStartMin !== undefined && shot.clockEndMin !== undefined
      ? interpolate(frame, [0, dur], [shot.clockStartMin, shot.clockEndMin], {
          easing: Easing.inOut(Easing.quad),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : (shot.clockStartMin ?? 790);

  const remoteTemp =
    shot.heroRemoteTempFrom !== undefined && shot.heroRemoteTempTo !== undefined
      ? Math.round(
          interpolate(frame, [12, Math.max(24, dur - 24)], [shot.heroRemoteTempFrom, shot.heroRemoteTempTo], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        )
      : (shot.heroRemoteTempFrom ?? shot.acTemp ?? 16);

  const remotePressing =
    shot.heroRemoteTempFrom !== undefined &&
    shot.heroRemoteTempTo !== undefined &&
    shot.heroRemoteTempFrom !== shot.heroRemoteTempTo &&
    frame > 10 &&
    frame < dur - 20 &&
    Math.floor(frame / 10) % 2 === 0;

  const meterKwh =
    shot.meterKwhFrom !== undefined && shot.meterKwhTo !== undefined
      ? interpolate(frame, [6, Math.max(20, dur - 25)], [shot.meterKwhFrom, shot.meterKwhTo], {
          easing: Easing.out(Easing.quad),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : (shot.meterKwhFrom ?? 84.5);

  const meterStampProg =
    shot.meterStampAtFrame !== undefined
      ? interpolate(frame, [shot.meterStampAtFrame, shot.meterStampAtFrame + 5], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const [bpFrom, bpTo] = shot.blueprintProgressRange ?? [0, 1];
  const blueprintProg = interpolate(frame, [6, Math.max(22, dur - 16)], [bpFrom, bpTo], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const phoneBalance =
    shot.balanceFrom !== undefined && shot.balanceTo !== undefined
      ? interpolate(frame, [8, Math.max(24, dur - 24)], [shot.balanceFrom, shot.balanceTo], {
          easing: Easing.out(Easing.quad),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : (shot.balanceFrom ?? 185000);

  const financeStampProg =
    shot.financeStampAtFrame !== undefined
      ? interpolate(frame, [shot.financeStampAtFrame, shot.financeStampAtFrame + 5], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const roomTemp =
    shot.roomTempFrom !== undefined && shot.roomTempTo !== undefined
      ? interpolate(frame, [8, Math.max(24, dur - 22)], [shot.roomTempFrom, shot.roomTempTo], {
          easing: Easing.inOut(Easing.quad),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : (shot.roomTempFrom ?? 34);

  const ventStampProg =
    shot.ventStampAtFrame !== undefined
      ? interpolate(frame, [shot.ventStampAtFrame, shot.ventStampAtFrame + 5], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const fridgeDoorOpen =
    shot.fridgeDoorFrom !== undefined && shot.fridgeDoorTo !== undefined
      ? interpolate(frame, [8, Math.max(26, dur - 24)], [shot.fridgeDoorFrom, shot.fridgeDoorTo], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : (shot.fridgeDoorFrom ?? 0);

  const fridgeTemp =
    shot.fridgeTempFrom !== undefined && shot.fridgeTempTo !== undefined
      ? interpolate(frame, [8, Math.max(26, dur - 24)], [shot.fridgeTempFrom, shot.fridgeTempTo], {
          easing: Easing.inOut(Easing.quad),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : (shot.fridgeTempFrom ?? 8);

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden', backgroundColor: '#193C66' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <StageLights mood={shot.lighting} />
        <SyncCamera3D position={camPos} lookAt={lookPos} fov={fov} rollDeg={rollDeg} />

        {shot.set === 'bedroomMain' && (
          <BedroomDioramaSet3D
            frame={frame}
            acTemp={shot.acTemp ?? remoteTemp}
            acAlertHot={shot.acAlertHot ?? (shot.acTemp ?? 16) <= 18}
            acVibrate={shot.acVibrate ?? false}
            clockMinutes={clockMin}
            showHeroRemote={shot.showHeroRemote ?? true}
            heroRemoteTemp={remoteTemp}
            heroRemotePressing={remotePressing}
            showStandingFan={shot.showStandingFan ?? false}
            showPlnMeterOnWall={shot.showPlnMeterOnWall ?? false}
            meterKwh={meterKwh}
            meterAlarm={shot.meterAlarm ?? false}
          />
        )}

        {shot.set === 'acRemoteClose' && (
          <AcRemoteHeroCloseSet3D
            frame={frame}
            tempC={remoteTemp}
            pressingDown={remotePressing}
          />
        )}

        {shot.set === 'outdoorAc' && <OutdoorAcSet3D frame={frame} overheat />}

        {shot.set === 'plnMeterClose' && (
          <PlnMeterWallCloseSet3D
            frame={frame}
            kwh={meterKwh}
            isAlarm={shot.meterAlarm ?? true}
            stampProgress={meterStampProg}
          />
        )}

        {shot.set === 'blueprintXray' && (
          <BlueprintXraySet3D
            mode={shot.blueprintMode ?? 'intro'}
            progress={blueprintProg}
            frame={frame}
          />
        )}

        {shot.set === 'whiteboardTips' && <WhiteboardTipsSet3D localFrame={frame} />}

        {shot.set === 'budgetTable' && (
          <BudgetTableSet3D
            frame={frame}
            clockMinutes={clockMin}
            showHeroEnvelope={shot.showHeroEnvelope ?? true}
            envelopeAlert={shot.envelopeAlert ?? false}
            envelopeAmount={shot.envelopeAmount ?? 'Rp 5.000.000'}
            receiptStackCount={shot.receiptStackCount ?? 0}
            showThreeJars={shot.showThreeJars ?? false}
            dropCoins={shot.dropCoins ?? false}
            showWaterDrips={shot.showWaterDrips ?? false}
            showTablePhoneMode={shot.tablePhoneMode ?? 'none'}
          />
        )}

        {shot.set === 'budgetLedgerClose' && <BudgetLedgerCloseSet3D progress={blueprintProg} />}

        {shot.set === 'phoneFinanceClose' && (
          <PhoneFinanceCloseSet3D
            mode={shot.phoneFinanceMode ?? 'mbanking'}
            balanceRupiah={phoneBalance}
            stampProgress={financeStampProg}
            frame={frame}
          />
        )}

        {shot.set === 'blueprintFinance' && (
          <BlueprintFinanceSet3D
            mode={shot.blueprintFinanceMode ?? 'intro'}
            progress={blueprintProg}
            frame={frame}
          />
        )}

        {shot.set === 'whiteboardBudget' && <WhiteboardBudgetSet3D localFrame={frame} />}

        {shot.set === 'livingRoom36' && (
          <LivingRoom36Set3D
            frame={frame}
            roomTemp={roomTemp}
            alertHot={shot.roomAlertHot ?? roomTemp >= 31}
            clockMinutes={clockMin}
            rearDoorOpen={shot.rearDoorOpen ?? false}
            cabinetBlocked={shot.cabinetBlocked ?? true}
            showRosterAndExhaust={shot.showRosterAndExhaust ?? false}
            showHeroThermometer={shot.showHeroThermometer ?? true}
            showCoolBreeze={shot.showCoolBreeze ?? false}
            showTrappedHeat={shot.showTrappedHeat ?? false}
          />
        )}

        {shot.set === 'thermometerClose' && (
          <ThermometerCloseSet3D
            tempC={roomTemp}
            alertHot={shot.roomAlertHot ?? roomTemp >= 31}
            stampProgress={ventStampProg}
            frame={frame}
          />
        )}

        {shot.set === 'blueprintVent' && (
          <BlueprintVentSet3D
            mode={shot.blueprintVentMode ?? 'intro'}
            progress={blueprintProg}
            frame={frame}
          />
        )}

        {shot.set === 'whiteboardVent' && <WhiteboardVentSet3D localFrame={frame} />}

        {shot.set === 'familyRoom4' && (
          <FamilyRoom4Set3D
            frame={frame}
            clockMinutes={clockMin}
            cookieJarAlert={shot.cookieJarAlert ?? true}
            cookieJarLidTilt={shot.cookieJarLidTilt ?? false}
            showForbiddenSignGlow={shot.showForbiddenSignGlow ?? false}
            showMysteryParcel={shot.showMysteryParcel ?? false}
            showToysTidy={shot.showToysTidy ?? false}
          />
        )}

        {shot.set === 'lab1966Stage' && (
          <Lab1966Set3D
            frame={frame}
            mode={shot.labMode ?? 'desk1966'}
            progress={blueprintProg}
            buttonPressAtFrame={shot.buttonPressAtFrame}
            springSnapAtFrame={shot.springSnapAtFrame}
          />
        )}

        {shot.set === 'brainFilter3D' && (
          <BrainFilterSet3D
            frame={frame}
            progress={blueprintProg}
            mode={shot.brainWordMode ?? 'filterFade'}
          />
        )}

        {shot.set === 'choiceFlipStage' && (
          <ChoiceFlipStage3D
            frame={frame}
            mode={shot.choiceFlipMode ?? 'flipReframe'}
            cardFlipAtFrame={shot.cardFlipAtFrame}
          />
        )}

        {shot.set === 'whiteboardParenting' && <WhiteboardParentingSet3D localFrame={frame} />}

        {shot.set === 'kitchenFridge5' && (
          <KitchenFridgeSet3D
            frame={frame}
            clockMinutes={clockMin}
            doorOpenRatio={fridgeDoorOpen}
            fillMode={shot.fridgeFillMode ?? 'empty'}
            tempC={fridgeTemp}
            showColdWaterfall={shot.showColdWaterfall ?? false}
            showWarmAirIn={shot.showWarmAirIn ?? false}
            compressorShake={shot.compressorShake ?? false}
            showPlnMeter={shot.showPlnMeterOnWall ?? false}
            meterKwh={meterKwh}
            meterAlarm={shot.meterAlarm ?? false}
            midnightMode={shot.midnightKitchen ?? false}
          />
        )}

        {shot.set === 'fridgeInteriorPov' && (
          <FridgeInteriorPovSet3D frame={frame} doorOpenRatio={fridgeDoorOpen} />
        )}

        {shot.set === 'fridgeCompare3D' && (
          <FridgeCompare3DSet frame={frame} highlightRight={shot.highlightCompareRight ?? false} />
        )}

        {shot.set === 'blueprintThermal' && (
          <BlueprintThermalSet3D
            frame={frame}
            progress={blueprintProg}
            mode={shot.thermalBlueprintMode ?? 'thermalMass'}
          />
        )}

        {shot.set === 'whiteboardFridge' && <WhiteboardFridgeSet3D localFrame={frame} />}

        {shot.set === 'livingSofaShop6' && (
          <LivingSofaShopSet3D
            frame={frame}
            clockMinutes={clockMin}
            parcelCount={shot.shopParcelCount ?? 3}
            phoneMode={shot.shopPhoneMode ?? 'needMore'}
            phoneCentered={shot.shopPhoneCentered ?? false}
            progress={blueprintProg}
          />
        )}

        {shot.set === 'scaleBalance3D' && (
          <GiantScaleBalanceSet3D frame={frame} tipAtFrame={shot.scaleTipAtFrame ?? 52} />
        )}

        {shot.set === 'cartTunnel3D' && <CartTunnelSet3D frame={frame} />}

        {shot.set === 'mathCompare6' && <MathCompareSet3D frame={frame} stampProg={financeStampProg} />}

        {shot.set === 'whiteboardOngkir' && <WhiteboardOngkirSet3D localFrame={frame} />}

        {shot.set === 'kitchenSink7' && (
          <KitchenSinkSpongeSet3D
            frame={frame}
            clockMinutes={clockMin}
            spongeMode={shot.spongeMode ?? 'wetSink'}
            showFaucetWater={shot.showFaucetWater ?? false}
            showStinkFumes={shot.showStinkFumes ?? false}
            showSoapBubbles={shot.showSoapBubbles ?? true}
            showBoilingSteam={shot.showBoilingSteam ?? false}
            showHelmetTwist={shot.showHelmetTwist ?? false}
          />
        )}

        {shot.set === 'microscopeCity3D' && (
          <MicroscopeCitySet3D
            frame={frame}
            hudMode={shot.microscopeHudMode ?? 'hotel5'}
            progress={blueprintProg}
          />
        )}

        {shot.set === 'toiletVsSponge3D' && (
          <ToiletVsSpongeCompareSet3D
            frame={frame}
            barGrowProgress={blueprintProg}
            stampProg={financeStampProg}
          />
        )}

        {shot.set === 'spongeCare3D' && (
          <SpongeCareCompareSet3D
            frame={frame}
            mode={shot.spongeCareMode ?? 'soakVsDry'}
          />
        )}

        {shot.set === 'whiteboardSpons' && <WhiteboardSponsSet3D localFrame={frame} />}

        {shot.set === 'studyRoom8' && (
          <StudyRoomSpillSet3D
            frame={frame}
            clockMinutes={clockMin}
            spillState={shot.spillState ?? 'spilledJuice'}
            showShoutWaves={shot.showShoutWaves ?? false}
            showWarmHearts={shot.showWarmHearts ?? false}
          />
        )}

        {shot.set === 'brainBreaker8' && (
          <BrainBreaker3DSet
            frame={frame}
            hudMode={shot.brainHudMode ?? 'hijackIntro'}
            alarmOn={shot.brainAlarmOn ?? true}
            logicOn={shot.brainLogicOn ?? false}
            switchFlipAtFrame={shot.switchFlipAtFrame}
          />
        )}

        {shot.set === 'calmBreath8' && (
          <CalmBreathCompareSet3D
            frame={frame}
            mode={shot.calmCompareMode ?? 'shoutVsCalm'}
            showBreathingOrb={shot.showBreathingOrb ?? false}
          />
        )}

        {shot.set === 'whiteboardBrain8' && <WhiteboardBrain8Set3D localFrame={frame} />}

        {shot.set === 'wallOutlet9' && (
          <LivingWallOutletSet3D
            frame={frame}
            clockMinutes={clockMin}
            outletMode={shot.outletMode ?? 'tplugTower'}
            showSparks={shot.showElectricSparks ?? false}
            showSmoke={shot.showOutletSmoke ?? false}
          />
        )}

        {shot.set === 'copperXray9' && (
          <CopperXrayHeatSet3D
            frame={frame}
            hudMode={shot.electricHudMode ?? 'mcbBlindspot'}
            heatProgress={blueprintProg}
            showArcSparks={shot.showElectricSparks ?? true}
          />
        )}

        {shot.set === 'safetyCompare9' && (
          <SafetyCompare9Set3D
            frame={frame}
            mode={shot.safetyCompareMode ?? 'tplugVsStrip'}
          />
        )}

        {shot.set === 'whiteboardSafety9' && <WhiteboardSafety9Set3D localFrame={frame} />}

        {shot.set === 'bedroomSleep10' && (
          <BedroomSleep10Set3D
            frame={frame}
            clockMinutes={clockMin}
            sleepLightMode={shot.sleepLightMode ?? 'brightCoolWhite'}
            showBlueRays={shot.showBlueRays ?? true}
          />
        )}

        {shot.set === 'sleepWave10' && (
          <SleepWave3DSet
            frame={frame}
            hudMode={shot.sleepHudMode ?? 'blueLightTrick'}
            progress={blueprintProg}
          />
        )}

        {shot.set === 'sleepCompare10' && (
          <SleepCompare10Set3D
            frame={frame}
            mode={shot.sleepCompareMode ?? 'whiteVsDark'}
          />
        )}

        {shot.set === 'whiteboardSleep10' && <WhiteboardSleep10Set3D localFrame={frame} />}

        {shot.set === 'kitchenStove11' && (
          <KitchenStove11Set3D
            frame={frame}
            clockMinutes={clockMin}
            stoveFlameMode={shot.stoveFlameMode ?? 'orangeSoot'}
            showSootSmoke={shot.showSootSmoke ?? false}
          />
        )}

        {shot.set === 'burnerXray11' && (
          <BurnerXray11Set3D
            frame={frame}
            hudMode={shot.stoveHudMode ?? 'incompleteBurn'}
            progress={blueprintProg}
          />
        )}

        {shot.set === 'stoveCompare11' && (
          <StoveCompare11Set3D
            frame={frame}
            mode={shot.stoveCompareMode ?? 'orangeVsBlue'}
          />
        )}

        {shot.set === 'whiteboardStove11' && <WhiteboardStove11Set3D localFrame={frame} />}

        {shot.set === 'livingRoomGadget12' && (
          <LivingRoomGadget12Set3D
            frame={frame}
            clockMinutes={clockMin}
            gadgetRoomMode={shot.gadgetRoomMode ?? 'snatchedOff'}
            showTantrumSparks={shot.showTantrumSparks ?? false}
          />
        )}

        {shot.set === 'dopamineXray12' && (
          <DopamineXray12Set3D
            frame={frame}
            hudMode={shot.dopamineHudMode ?? 'dopamineCrash'}
            progress={blueprintProg}
          />
        )}

        {shot.set === 'gadgetCompare12' && (
          <GadgetCompare12Set3D
            frame={frame}
            mode={shot.gadgetCompareMode ?? 'abruptVsRunway'}
          />
        )}

        {shot.set === 'whiteboardGadget12' && <WhiteboardGadget12Set3D localFrame={frame} />}

        {/* Modular 3D Stickman Cast */}
        {(shot.actors ?? []).map((actor) => {
          const activeMood =
            actor.moodAfter && frame >= actor.moodAfter.atLocalFrame
              ? actor.moodAfter.mood
              : actor.mood;
          return (
            <ExplainerStickman3D
              key={actor.id}
              role={actor.role}
              position={actor.position}
              rotationY={actor.rotationY ?? 0}
              scale={actor.scale ?? 1}
              mood={activeMood}
              armPose={actor.armPose ?? 'idle'}
              frame={frame}
              shotDuration={dur}
              remoteTemp={remoteTemp}
              remotePressing={remotePressing}
              blush={actor.blush}
              sweatDrop={actor.sweatDrop}
              headYaw={actor.headYaw}
              headPitch={actor.headPitch}
              motionMode={actor.motionMode}
              walkMove={actor.walkMove}
              speechBubble={actor.speechBubble}
            />
          );
        })}
      </ThreeCanvas>

      {/* Volumetric Diagonal Sunbeam + Floating Dust Motes (DESAIN.md signature interior polish) */}
      {shot.sunbeam && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              'linear-gradient(124deg, rgba(255,248,228,0.17) 0%, rgba(255,248,228,0.06) 36%, rgba(255,248,228,0) 64%)',
          }}
        />
      )}

      {/* Shallow Depth-of-Field Foreground Leaf Overlay (blur 7px — exact DESAIN.md diorama depth!) */}
      {shot.dofLeafCorner && shot.dofLeafCorner !== 'none' && (
        <svg
          width={380}
          height={380}
          viewBox="0 0 380 380"
          style={{
            position: 'absolute',
            pointerEvents: 'none',
            filter: 'blur(7px)',
            opacity: 0.88,
            ...(shot.dofLeafCorner === 'bottomRight'
              ? { right: -45 + Math.sin(frame * 0.04) * 8, bottom: -55 }
              : { left: -55 + Math.sin(frame * 0.04) * 8, top: -45, transform: 'rotate(140deg)' }),
          }}
        >
          <path
            d="M360 360 Q220 260 150 90 Q245 160 340 280 Z"
            fill="#489E38"
            stroke={EXPLAINER_TOKENS.outline.ink}
            strokeWidth="8"
          />
          <path
            d="M370 320 Q180 290 60 220 Q200 215 350 265 Z"
            fill="#3B872E"
            stroke={EXPLAINER_TOKENS.outline.ink}
            strokeWidth="8"
          />
        </svg>
      )}
    </div>
  );
};
