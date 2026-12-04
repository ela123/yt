import React, {useMemo} from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../../config/brand';

interface ParticleFieldProps {
  count?: number;
  opacity?: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  count = 28,
  opacity = 0.35,
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const particles = useMemo(() => {
    return Array.from({length: count}).map((_, i) => ({
      x: random(`px-${i}`) * width,
      y: random(`py-${i}`) * height,
      size: 1 + random(`ps-${i}`) * 2.2,
      speedY: 0.15 + random(`psy-${i}`) * 0.35,
      speedX: (random(`psx-${i}`) - 0.5) * 0.2,
      alpha: 0.2 + random(`pa-${i}`) * 0.6,
    }));
  }, [count, width, height]);

  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
      <svg width={width} height={height}>
        {particles.map((p, idx) => {
          const y = (p.y - frame * p.speedY + height) % height;
          const x = (p.x + frame * p.speedX + width) % width;
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={p.size}
              fill={BRAND.colors.softSilver}
              opacity={p.alpha}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
