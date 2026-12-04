import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../../config/brand';
import {cinematicSpring} from '../../utils/animationHelpers';

interface ShareAnimationProps {
  triggerFrame?: number;
  size?: number;
}

export const ShareAnimation: React.FC<ShareAnimationProps> = ({
  triggerFrame = 30,
  size = 24,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const active = frame >= triggerFrame;
  const pop = active ? cinematicSpring(frame, fps, triggerFrame, 'tactile') : 0;
  const scale = active ? 0.9 + pop * 0.1 : 1;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size + 22,
        height: size + 22,
        borderRadius: 2,
        border: `1px solid ${active ? BRAND.colors.pureWhite : BRAND.colors.hairline}`,
        backgroundColor: active ? 'rgba(255,255,255,0.08)' : BRAND.colors.charcoal,
        transform: `scale(${scale})`,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={active ? BRAND.colors.pureWhite : BRAND.colors.softSilver}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <polyline points="16 6 12 2 8 6" />
        <line x1="12" y1="2" x2="12" y2="15" />
      </svg>
    </div>
  );
};
