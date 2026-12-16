import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../../config/brand';
import {cinematicSpring, clampInterpolate} from '../../utils/animationHelpers';

interface ChampionMindsLogoProps {
  delay?: number;
  size?: number;
  showWordmark?: boolean;
}

/**
 * Animated Champion Minds crest: gold crown + dual-tone gold/white brain
 * line-art inspired by the channel's banner and profile emblem.
 */
export const ChampionMindsLogo: React.FC<ChampionMindsLogoProps> = ({
  delay = 0,
  size = 132,
  showWordmark = true,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = cinematicSpring(frame, fps, delay, 'cinematic');
  const crownOffset = clampInterpolate(frame, [delay, delay + 28], [160, 0]);
  const brainOffset = clampInterpolate(frame, [delay + 6, delay + 38], [260, 0]);
  const opacity = clampInterpolate(frame, [delay, delay + 16], [0, 1]);
  const crownLift = clampInterpolate(frame, [delay + 8, delay + 34], [8, 0]);
  const scale = 0.9 + progress * 0.1;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 22,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 140 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle outer champion ring */}
        <circle
          cx="70"
          cy="74"
          r="60"
          stroke={BRAND.colors.gold}
          strokeWidth="1.2"
          strokeOpacity="0.35"
          strokeDasharray="380"
          strokeDashoffset={clampInterpolate(frame, [delay, delay + 36], [380, 0])}
        />

        {/* Crown */}
        <g transform={`translate(0, ${crownLift})`}>
          <path
            d="M44 44L38 22L56 34L70 16L84 34L102 22L96 44Z"
            stroke={BRAND.colors.goldBright}
            strokeWidth="3.2"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray="160"
            strokeDashoffset={crownOffset}
          />
          <line
            x1="45"
            y1="49"
            x2="95"
            y2="49"
            stroke={BRAND.colors.gold}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray="60"
            strokeDashoffset={clampInterpolate(frame, [delay + 6, delay + 28], [60, 0])}
          />
        </g>

        {/* Brain — Left Hemisphere (Gold) */}
        <path
          d="M68 58C59 55 48 58 44 67C37 69 34 78 39 85C37 93 43 102 52 103C55 109 62 112 68 111"
          stroke={BRAND.colors.goldBright}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="260"
          strokeDashoffset={brainOffset}
        />
        <path
          d="M52 70C56 72 58 77 54 81M46 86C52 87 56 91 54 96M61 66V108"
          stroke={BRAND.colors.gold}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="160"
          strokeDashoffset={brainOffset}
        />

        {/* Brain — Right Hemisphere (Crisp White) */}
        <path
          d="M72 58C81 55 92 58 96 67C103 69 106 78 101 85C103 93 97 102 88 103C85 109 78 114 72 118V111"
          stroke={BRAND.colors.pureWhite}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="260"
          strokeDashoffset={brainOffset}
        />
        <path
          d="M88 70C84 72 82 77 86 81M94 86C88 87 84 91 86 96M79 66V108"
          stroke={BRAND.colors.pureWhite}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="160"
          strokeDashoffset={brainOffset}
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
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              fontFamily: BRAND.fonts.display,
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: `${0.16 - progress * 0.04}em`,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{color: BRAND.colors.goldBright}}>
              {BRAND.nameFirst}
            </span>
            <span style={{color: BRAND.colors.pureWhite}}>
              {BRAND.nameSecond}
            </span>
          </div>
          <div
            style={{
              width: clampInterpolate(frame, [delay + 12, delay + 42], [0, 220]),
              height: 2,
              background: BRAND.gradients.silverSheen,
              opacity: 0.85,
            }}
          />
        </div>
      )}
    </div>
  );
};
