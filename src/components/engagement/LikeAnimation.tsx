import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../../config/brand';
import {cinematicSpring} from '../../utils/animationHelpers';

interface LikeAnimationProps {
  triggerFrame?: number;
  size?: number;
}

export const LikeAnimation: React.FC<LikeAnimationProps> = ({
  triggerFrame = 20,
  size = 26,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const active = frame >= triggerFrame;
  const pop = active ? cinematicSpring(frame, fps, triggerFrame, 'tactile') : 0;
  const scale = active ? 0.85 + pop * 0.15 : 1;

  const elapsed = Math.max(0, frame - triggerFrame);
  const burstProgress = active ? Math.min(1, elapsed / 18) : 0;
  const burstOpacity = active ? Math.max(0, 1 - elapsed / 18) : 0;

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size + 20,
        height: size + 20,
        borderRadius: 2,
        border: `1px solid ${active ? BRAND.colors.pureWhite : BRAND.colors.hairline}`,
        backgroundColor: active ? 'rgba(255,255,255,0.08)' : BRAND.colors.charcoal,
        transform: `scale(${scale})`,
      }}
    >
      {active &&
        [0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const dist = 16 + burstProgress * 14;
          return (
            <div
              key={deg}
              style={{
                position: 'absolute',
                width: 3,
                height: 3,
                borderRadius: '50%',
                backgroundColor: BRAND.colors.softSilver,
                opacity: burstOpacity,
                transform: `translate(${Math.cos(rad) * dist}px, ${
                  Math.sin(rad) * dist
                }px)`,
              }}
            />
          );
        })}
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={active ? BRAND.colors.pureWhite : 'none'}
        stroke={active ? BRAND.colors.pureWhite : BRAND.colors.softSilver}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 10v12" />
        <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z" />
      </svg>
    </div>
  );
};
