import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {clampInterpolate} from '../../utils/animationHelpers';

interface CinematicRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: 'horizontal' | 'vertical';
}

export const CinematicReveal: React.FC<CinematicRevealProps> = ({
  children,
  delay = 0,
  duration = 28,
  direction = 'vertical',
}) => {
  const frame = useCurrentFrame();
  const inset = clampInterpolate(frame, [delay, delay + duration], [50, 0]);
  const opacity = clampInterpolate(frame, [delay, delay + duration * 0.6], [0, 1]);

  const clipPath =
    direction === 'vertical'
      ? `inset(${inset}% 0 ${inset}% 0)`
      : `inset(0 ${inset}% 0 ${inset}%)`;

  return (
    <AbsoluteFill style={{clipPath, opacity}}>
      {children}
    </AbsoluteFill>
  );
};
