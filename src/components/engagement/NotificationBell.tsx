import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BRAND} from '../../config/brand';
import {clampInterpolate} from '../../utils/animationHelpers';

interface NotificationBellProps {
  ringFrame?: number;
  size?: number;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({
  ringFrame = 60,
  size = 24,
}) => {
  const frame = useCurrentFrame();
  const active = frame >= ringFrame;
  const ringElapsed = Math.max(0, frame - ringFrame);
  const decay = clampInterpolate(ringElapsed, [0, 28], [1, 0]);
  const rotation = active ? Math.sin(ringElapsed * 0.9) * 18 * decay : 0;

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
        backgroundColor: active ? 'rgba(255,255,255,0.1)' : BRAND.colors.charcoal,
        transform: `rotate(${rotation}deg)`,
      }}
    >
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
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </svg>
    </div>
  );
};
