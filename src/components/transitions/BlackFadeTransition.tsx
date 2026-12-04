import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {BRAND} from '../../config/brand';
import {clampInterpolate} from '../../utils/animationHelpers';

interface BlackFadeTransitionProps {
  fadeInFrames?: number;
  fadeOutStart?: number;
  durationInFrames: number;
}

export const BlackFadeTransition: React.FC<BlackFadeTransitionProps> = ({
  fadeInFrames = 24,
  fadeOutStart,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const outStart = fadeOutStart ?? durationInFrames - 24;

  const fadeInAlpha = clampInterpolate(frame, [0, fadeInFrames], [1, 0]);
  const fadeOutAlpha = clampInterpolate(frame, [outStart, durationInFrames], [0, 1]);
  const opacity = Math.max(fadeInAlpha, fadeOutAlpha);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.colors.deepBlack,
        opacity,
        pointerEvents: 'none',
      }}
    />
  );
};
