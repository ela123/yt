import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../../config/brand';
import {TIMING} from '../../config/animation';
import {cinematicSpring, clampInterpolate} from '../../utils/animationHelpers';
import {SubscribeButton} from './SubscribeButton';
import {NotificationBell} from './NotificationBell';
import {LikeAnimation} from './LikeAnimation';

export const SubscribeNudge: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {enterFrames, clickFrame, bellRingFrame, exitStart, durationInFrames} =
    TIMING.subscribeNudge;

  const enterProgress = cinematicSpring(frame, fps, 0, 'cinematic');
  const exitOpacity = clampInterpolate(
    frame,
    [exitStart, durationInFrames],
    [1, 0]
  );
  const enterOpacity = clampInterpolate(frame, [0, enterFrames], [0, 1]);
  const translateY = (1 - enterProgress) * 32;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        padding: '16px 24px',
        backgroundColor: BRAND.colors.subtleSurface,
        border: `1px solid ${BRAND.colors.hairline}`,
        backdropFilter: 'blur(12px)',
        opacity: Math.min(enterOpacity, exitOpacity),
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div style={{display: 'flex', flexDirection: 'column', gap: 4, marginRight: 8}}>
        <span
          style={{
            fontFamily: BRAND.fonts.display,
            fontSize: 26,
            fontWeight: 500,
            letterSpacing: '0.16em',
            color: BRAND.colors.pureWhite,
          }}
        >
          {BRAND.name}
        </span>
        <span
          style={{
            fontFamily: BRAND.fonts.body,
            fontSize: 12,
            letterSpacing: '0.14em',
            color: BRAND.colors.softSilver,
            textTransform: 'uppercase',
          }}
        >
          Join the Inquiry
        </span>
      </div>

      <LikeAnimation triggerFrame={clickFrame - 18} />
      <SubscribeButton clickFrame={clickFrame} />
      <NotificationBell ringFrame={bellRingFrame} />
    </div>
  );
};
