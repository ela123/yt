import {FPS, TIMING} from './animation';

export const RESOLUTIONS = {
  hd1080: {width: 1920, height: 1080},
  vertical1080: {width: 1080, height: 1920},
  hd720: {width: 1280, height: 720},
} as const;

export const COMPOSITIONS = {
  Sting: {
    id: 'Sting',
    durationInFrames: TIMING.final.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.hd1080,
  },
  StingVertical: {
    id: 'StingVertical',
    durationInFrames: TIMING.final.durationInFrames,
    fps: FPS,
    ...RESOLUTIONS.vertical1080,
  },
} as const;
