import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {BRAND} from '../../config/brand';
import {clampInterpolate} from '../../utils/animationHelpers';

interface PhilosopherArtworkProps {
  opacity?: number;
  scaleFrom?: number;
  scaleTo?: number;
  durationInFrames?: number;
  alignRight?: boolean;
}

export const PhilosopherArtwork: React.FC<PhilosopherArtworkProps> = ({
  opacity = 0.42,
  scaleFrom = 1.0,
  scaleTo = 1.07,
  durationInFrames = 240,
  alignRight = false,
}) => {
  const frame = useCurrentFrame();
  const scale = clampInterpolate(frame, [0, durationInFrames], [scaleFrom, scaleTo]);
  const translateX = clampInterpolate(frame, [0, durationInFrames], [0, alignRight ? -18 : 12]);

  return (
    <AbsoluteFill style={{overflow: 'hidden', pointerEvents: 'none'}}>
      <Img
        src={staticFile(BRAND.assets.philosopher)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: alignRight ? '75% 25%' : '50% 25%',
          opacity,
          filter: 'grayscale(100%) contrast(1.18) brightness(0.78)',
          transform: `scale(${scale}) translateX(${translateX}px)`,
        }}
      />
      {/* Chiaroscuro atmospheric gradient */}
      <AbsoluteFill
        style={{
          background: alignRight
            ? 'linear-gradient(90deg, #050505 0%, rgba(5,5,5,0.92) 42%, rgba(5,5,5,0.25) 100%)'
            : 'radial-gradient(circle at 50% 45%, rgba(5,5,5,0.25) 0%, rgba(5,5,5,0.88) 75%, #050505 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
