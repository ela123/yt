import {interpolate, spring} from 'remotion';
import {EASINGS, SPRING_CONFIGS} from '../config/animation';

export const clampInterpolate = (
  frame: number,
  inputRange: [number, number],
  outputRange: [number, number],
  easing = EASINGS.cinematicOut
): number => {
  return interpolate(frame, inputRange, outputRange, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
};

export const cinematicSpring = (
  frame: number,
  fps: number,
  delay = 0,
  preset: keyof typeof SPRING_CONFIGS = 'cinematic'
): number => {
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_CONFIGS[preset],
  });
};

export const staggeredDelay = (index: number, stepFrames = 4, baseDelay = 0): number => {
  return baseDelay + index * stepFrames;
};
