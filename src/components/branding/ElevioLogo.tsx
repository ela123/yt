import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../../config/brand';
import {cinematicSpring, clampInterpolate} from '../../utils/animationHelpers';

interface ElevioLogoProps {
  delay?: number;
  size?: number;
  showWordmark?: boolean;
}

export const ElevioLogo: React.FC<ElevioLogoProps> = ({
  delay = 0,
  size = 110,
  showWordmark = true,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = cinematicSpring(frame, fps, delay, 'cinematic');
  const strokeDashoffset = clampInterpolate(frame, [delay, delay + 36], [220, 0]);
  const opacity = clampInterpolate(frame, [delay, delay + 18], [0, 1]);
  const scale = 0.92 + progress * 0.08;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {/* Classical architectural crest */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke={BRAND.colors.softSilver}
          strokeWidth="1"
          strokeOpacity="0.45"
          strokeDasharray="220"
          strokeDashoffset={strokeDashoffset}
        />
        <circle
          cx="60"
          cy="60"
          r="44"
          stroke={BRAND.colors.pureWhite}
          strokeWidth="0.75"
          strokeOpacity="0.25"
        />
        {/* Classical Pillar / E Monogram */}
        <path
          d="M42 36H78M42 60H70M42 84H78M46 36V84"
          stroke={BRAND.colors.pureWhite}
          strokeWidth="2.2"
          strokeLinecap="square"
          strokeDasharray="220"
          strokeDashoffset={strokeDashoffset}
        />
        {/* Subtle apex diamond */}
        <path
          d="M60 16L63 20L60 24L57 20Z"
          fill={BRAND.colors.softSilver}
          opacity={opacity}
        />
      </svg>

      {showWordmark && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div
            style={{
              fontFamily: BRAND.fonts.display,
              fontSize: 82,
              fontWeight: 500,
              letterSpacing: `${0.38 - progress * 0.1}em`,
              color: BRAND.colors.pureWhite,
              paddingLeft: `${0.38 - progress * 0.1}em`,
              lineHeight: 1,
            }}
          >
            {BRAND.name}
          </div>
          <div
            style={{
              width: clampInterpolate(frame, [delay + 12, delay + 42], [0, 180]),
              height: 1,
              backgroundColor: BRAND.colors.softSilver,
              opacity: 0.55,
            }}
          />
        </div>
      )}
    </div>
  );
};
