import React from 'react';
import {Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../../config/brand';
import {TIMING} from '../../config/animation';
import {cinematicSpring, clampInterpolate} from '../../utils/animationHelpers';
import {SubscribeButton} from '../engagement/SubscribeButton';

interface ChannelLowerThirdProps {
  channelName?: string;
  subscriberCount?: string;
  avatar?: string;
  buttonLabel?: string;
  duration?: number;
  theme?: 'light' | 'dark';
}

export const ChannelLowerThird: React.FC<ChannelLowerThirdProps> = ({
  channelName = BRAND.name,
  subscriberCount = BRAND.handle,
  avatar = BRAND.assets.philosopher,
  buttonLabel = 'SUBSCRIBE',
  duration = TIMING.lowerThird.durationInFrames,
  theme = 'light',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const exitStart = Math.max(30, duration - 35);

  const slideProgress = cinematicSpring(frame, fps, 0, 'cinematic');
  const exitOpacity = clampInterpolate(frame, [exitStart, duration], [1, 0]);
  const enterOpacity = clampInterpolate(frame, [0, 14], [0, 1]);

  const isLight = theme === 'light';
  const panelBg = isLight ? BRAND.colors.pureWhite : BRAND.colors.charcoal;
  const titleColor = isLight ? BRAND.colors.deepBlack : BRAND.colors.pureWhite;
  const subColor = isLight ? BRAND.colors.mutedSilver : BRAND.colors.softSilver;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        padding: '16px 28px',
        backgroundColor: panelBg,
        borderRadius: 6,
        boxShadow: '0 18px 48px rgba(0, 0, 0, 0.38)',
        opacity: Math.min(enterOpacity, exitOpacity),
        transform: `translateY(${(1 - slideProgress) * 48}px)`,
      }}
    >
      {/* Channel avatar */}
      <Img
        src={staticFile(avatar)}
        style={{
          width: 54,
          height: 54,
          borderRadius: '50%',
          objectFit: 'cover',
          objectPosition: '70% 20%',
          filter: 'grayscale(100%) contrast(1.15)',
          border: `1px solid ${BRAND.colors.graphite}`,
        }}
      />

      {/* Channel name & subscriber count */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          marginRight: 16,
        }}
      >
        <div
          style={{
            fontFamily: BRAND.fonts.display,
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: '0.16em',
            color: titleColor,
            lineHeight: 1.05,
          }}
        >
          {channelName}
        </div>
        <div
          style={{
            fontFamily: BRAND.fonts.body,
            fontSize: 13,
            fontWeight: 400,
            letterSpacing: '0.04em',
            color: subColor,
          }}
        >
          {subscriberCount}
        </div>
      </div>

      {/* Black YouTube-style subscribe button */}
      <SubscribeButton clickFrame={72} label={buttonLabel} />
    </div>
  );
};
