import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

interface FilmGrainProps {
  opacity?: number;
}

export const FilmGrain: React.FC<FilmGrainProps> = ({opacity = 0.045}) => {
  const frame = useCurrentFrame();
  // Deterministic subtle jitter per frame
  const seed = (frame % 12) + 1;
  const offsetX = ((frame * 17) % 100) - 50;
  const offsetY = ((frame * 31) % 100) - 50;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        opacity,
        mixBlendMode: 'overlay',
        overflow: 'hidden',
      }}
    >
      <svg
        width="120%"
        height="120%"
        style={{
          transform: `translate(${offsetX * 0.2}px, ${offsetY * 0.2}px)`,
        }}
      >
        <filter id={`elevio-grain-${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves={3}
            seed={seed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#elevio-grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};
