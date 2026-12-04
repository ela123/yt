import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {BRAND} from '../../config/brand';
import {clampInterpolate} from '../../utils/animationHelpers';

interface LightSweepProps {
  delay?: number;
  duration?: number;
  opacity?: number;
}

export const LightSweep: React.FC<LightSweepProps> = ({
  delay = 0,
  duration = 35,
  opacity = 0.25,
}) => {
  const frame = useCurrentFrame();
  const progress = clampInterpolate(frame, [delay, delay + duration], [-35, 135]);

  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          bottom: '-20%',
          left: `${progress}%`,
          width: '28%',
          background: BRAND.gradients.silverSheen,
          opacity,
          transform: 'skewX(-18deg)',
        }}
      />
    </AbsoluteFill>
  );
};
