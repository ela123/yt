import {FPS, TIMING} from './animation';

export const RESOLUTIONS = {
  hd1080: {width: 1920, height: 1080},
  hd720: {width: 1280, height: 720},
} as const;

export const COMPOSITIONS = {
  MainIntro: {
    id: 'ElevioIntro',
    durationInFrames: TIMING.intro.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.hd1080,
  },
  MainOutro: {
    id: 'ElevioOutro',
    durationInFrames: TIMING.outro.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.hd1080,
  },
  HookTransition: {
    id: 'ElevioHookTransition',
    durationInFrames: TIMING.hookTransition.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.hd1080,
  },
  ChannelLowerThird: {
    id: 'ElevioLowerThird',
    durationInFrames: TIMING.lowerThird.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.hd1080,
  },
  SubscribeNudge: {
    id: 'ElevioSubscribeNudge',
    durationInFrames: TIMING.subscribeNudge.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.hd1080,
  },
} as const;
