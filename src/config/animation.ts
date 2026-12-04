import {Easing} from 'remotion';

export const FPS = 30;

export const SPRING_CONFIGS = {
  cinematic: {damping: 200, stiffness: 80, mass: 1.2},
  gentle: {damping: 120, stiffness: 60, mass: 1},
  snappy: {damping: 26, stiffness: 220, mass: 0.8},
  tactile: {damping: 18, stiffness: 280, mass: 0.6},
} as const;

export const EASINGS = {
  cinematicOut: Easing.bezier(0.16, 1, 0.3, 1),
  cinematicInOut: Easing.bezier(0.65, 0, 0.35, 1),
  dramatic: Easing.bezier(0.22, 1, 0.36, 1),
} as const;

export const TIMING = {
  intro: {
    durationInFrames: 240, // 8s @ 30fps
    fadeInFrames: 30,
    crestStart: 15,
    titleStart: 55,
    taglineStart: 105,
    fadeOutStart: 205,
  },
  outro: {
    durationInFrames: 300, // 10s @ 30fps
    revealFrames: 30,
    cardsStart: 40,
    engagementStart: 95,
    fadeOutStart: 270,
  },
  hookTransition: {
    durationInFrames: 75, // 2.5s @ 30fps
    sweepFrames: 25,
    titleHoldStart: 18,
    exitStart: 52,
  },
  lowerThird: {
    durationInFrames: 180, // 6s @ 30fps
    enterFrames: 28,
    exitStart: 145,
  },
  subscribeNudge: {
    durationInFrames: 150, // 5s @ 30fps
    enterFrames: 24,
    clickFrame: 62,
    bellRingFrame: 78,
    exitStart: 125,
  },
  final: {
    mainSceneDuration: 240, // 8s @ 30fps (hosts lowerThird + subscribeNudge overlays)
    lowerThirdOffset: 15,
    subscribeNudgeOffset: 75,
    durationInFrames:
      240 + // intro
      75 + // hookTransition
      240 + // mainScene
      300, // outro
  },
} as const;
