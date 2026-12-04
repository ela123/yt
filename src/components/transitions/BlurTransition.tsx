import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {clampInterpolate} from '../../utils/animationHelpers';

interface BlurTransitionProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  maxBlur?: number;
}

export const BlurTransition: React.FC<BlurTransitionProps> = ({
  children,
  delay = 0,
  duration = 25,
  maxBlur = 14,
}) => {
  const frame = useCurrentFrame();
  const blur = clampInterpolate(frame, [delay, delay + duration], [maxBlur, 0]);
  const opacity = clampInterpolate(frame, [delay, delay + duration], [0, 1]);

  return (
    <AbsoluteFill style={{filter: `blur(${blur}px)`, opacity}}>
      {children}
    </AbsoluteFill>
  );
};
