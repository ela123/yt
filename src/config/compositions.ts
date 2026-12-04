import {FPS, TIMING} from './animation';

export const RESOLUTIONS = {
  hd1080: {width: 1920, height: 1080},
  hd720: {width: 1280, height: 720},
} as const;

export const COMPOSITIONS = {
  MasterVideo: {
    id: 'AetherMasterVideo',
    durationInFrames:
      TIMING.intro.durationInFrames +
      TIMING.hookTransition.durationInFrames +
      TIMING.lowerThird.durationInFrames +
      TIMING.subscribeNudge.durationInFrames +
      TIMING.outro.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.hd1080,
  },
  MainIntro: {
    id: 'AetherIntro',
    durationInFrames: TIMING.intro.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.hd1080,
  },
  MainOutro: {
    id: 'AetherOutro',
    durationInFrames: TIMING.outro.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.hd1080,
  },
  HookTransition: {
    id: 'AetherHookTransition',
    durationInFrames: TIMING.hookTransition.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.hd1080,
  },
  ChannelLowerThird: {
    id: 'AetherLowerThird',
    durationInFrames: TIMING.lowerThird.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.hd1080,
  },
  SubscribeNudge: {
    id: 'AetherSubscribeNudge',
    durationInFrames: TIMING.subscribeNudge.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.hd1080,
  },
} as const;
