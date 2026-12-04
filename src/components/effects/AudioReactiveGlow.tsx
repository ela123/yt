import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {getDocumentaryPulse} from '../../utils/audioAnalysis';

interface AudioReactiveGlowProps {
  intensity?: number;
}

export const AudioReactiveGlow: React.FC<AudioReactiveGlowProps> = ({
  intensity = 0.18,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pulse = getDocumentaryPulse(frame, fps, 64);

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        background: `radial-gradient(circle at 50% 48%, rgba(255, 255, 255, ${
          pulse * intensity
        }) 0%, rgba(184, 184, 184, ${pulse * intensity * 0.3}) 32%, rgba(5, 5, 5, 0) 68%)`,
      }}
    />
  );
};
