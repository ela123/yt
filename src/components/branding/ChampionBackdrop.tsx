import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {BRAND} from '../../config/brand';
import {clampInterpolate} from '../../utils/animationHelpers';

interface ChampionBackdropProps {
  opacity?: number;
  scaleFrom?: number;
  scaleTo?: number;
  durationInFrames?: number;
}

/**
 * Atmospheric backdrop built from the Champion Minds banner artwork with a slow
 * Ken Burns drift, deep navy radial vignette, and subtle gold geometric lines.
 */
export const ChampionBackdrop: React.FC<ChampionBackdropProps> = ({
  opacity = 0.24,
  scaleFrom = 1.0,
  scaleTo = 1.08,
  durationInFrames = 240,
}) => {
  const frame = useCurrentFrame();
  const scale = clampInterpolate(frame, [0, durationInFrames], [scaleFrom, scaleTo]);
  const lineSlide = clampInterpolate(frame, [0, durationInFrames], [-30, 30]);

  return (
    <AbsoluteFill style={{overflow: 'hidden', pointerEvents: 'none'}}>
      <Img
        src={staticFile(BRAND.assets.banner)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '50% 50%',
          opacity,
          filter: 'blur(4px) contrast(1.15) brightness(0.65)',
          transform: `scale(${scale})`,
        }}
      />

      {/* Deep navy-gold atmospheric radial overlay */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(11,18,34,0.35) 0%, rgba(7,11,20,0.88) 72%, #060A13 100%)',
        }}
      />

      {/* Subtle diagonal gold geometric lines echoing the channel banner */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.18,
          transform: `translateX(${lineSlide}px)`,
        }}
      >
        <line
          x1="-80"
          y1="860"
          x2="420"
          y2="360"
          stroke={BRAND.colors.gold}
          strokeWidth="1.5"
        />
        <line
          x1="1500"
          y1="720"
          x2="2000"
          y2="220"
          stroke={BRAND.colors.gold}
          strokeWidth="1.5"
        />
      </svg>
    </AbsoluteFill>
  );
};
