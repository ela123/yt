import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../../config/brand';
import {cinematicSpring, clampInterpolate} from '../../utils/animationHelpers';

interface SubscribeButtonProps {
  clickFrame?: number;
  label?: string;
  subscribedLabel?: string;
}

export const SubscribeButton: React.FC<SubscribeButtonProps> = ({
  clickFrame = 45,
  label = 'SUBSCRIBE',
  subscribedLabel = 'SUBSCRIBED',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const isClicked = frame >= clickFrame;
  const clickPulse =
    frame >= clickFrame && frame < clickFrame + 14
      ? Math.sin(((frame - clickFrame) / 14) * Math.PI) * 0.06
      : 0;
  const springScale = 1 - clickPulse;
  const fillProgress = isClicked
    ? cinematicSpring(frame, fps, clickFrame, 'snappy')
    : 0;

  const bgColor = isClicked ? BRAND.colors.pureWhite : BRAND.colors.charcoal;
  const textColor = isClicked ? BRAND.colors.deepBlack : BRAND.colors.pureWhite;
  const borderColor = isClicked
    ? BRAND.colors.pureWhite
    : BRAND.colors.hairline;

  const cursorOpacity = clampInterpolate(
    frame,
    [Math.max(0, clickFrame - 24), clickFrame - 12],
    [0, 1]
  );
  const cursorExit = clampInterpolate(
    frame,
    [clickFrame + 16, clickFrame + 30],
    [1, 0]
  );
  const cursorX = clampInterpolate(
    frame,
    [Math.max(0, clickFrame - 24), clickFrame - 4],
    [42, 0]
  );
  const cursorY = clampInterpolate(
    frame,
    [Math.max(0, clickFrame - 24), clickFrame - 4],
    [34, 0]
  );
  const cursorPress =
    frame >= clickFrame && frame < clickFrame + 10 ? 0.86 : 1;

  return (
    <div style={{position: 'relative', display: 'inline-block'}}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '14px 32px',
          minWidth: 196,
          borderRadius: 2,
          backgroundColor: bgColor,
          border: `1px solid ${borderColor}`,
          color: textColor,
          fontFamily: BRAND.fonts.body,
          fontSize: 15,
          fontWeight: 600,
          letterSpacing: '0.2em',
          transform: `scale(${springScale})`,
          boxShadow: isClicked
            ? `0 0 ${18 * fillProgress}px rgba(255,255,255,0.18)`
            : 'none',
        }}
      >
        {isClicked ? subscribedLabel : label}
      </div>

      {/* Minimalist cursor pointer */}
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill={BRAND.colors.pureWhite}
        stroke={BRAND.colors.deepBlack}
        strokeWidth="1.5"
        style={{
          position: 'absolute',
          right: -6,
          bottom: -10,
          pointerEvents: 'none',
          opacity: Math.min(cursorOpacity, cursorExit),
          transform: `translate(${cursorX}px, ${cursorY}px) scale(${cursorPress})`,
        }}
      >
        <path d="M5 3l14 9-6.5 1.5L9 20z" />
      </svg>
    </div>
  );
};
