import React from 'react';
import {AbsoluteFill} from 'remotion';

interface VignetteProps {
  intensity?: number;
}

export const Vignette: React.FC<VignetteProps> = ({intensity = 0.85}) => {
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        background: `radial-gradient(ellipse at center, rgba(5,5,5,0) 42%, rgba(5,5,5,${intensity * 0.65}) 78%, rgba(5,5,5,${intensity}) 100%)`,
      }}
    />
  );
};
