import React from 'react';
import {
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {BRAND} from '../../config/brand';

export interface YouTubeSubscribeNudgeProps {
  channelName?: string;
  channelHandle?: string;
  avatarSrc?: string;
  speed?: number;
  sound?: boolean;
}

export const YouTubeSubscribeNudge: React.FC<YouTubeSubscribeNudgeProps> = ({
  channelName = BRAND.name,
  channelHandle = BRAND.handle,
  avatarSrc = 'assets/branding/profile.jpg',
  speed = 1.25,
  sound = true,
}) => {
  const rawFrame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const frame = rawFrame * speed;
  const total = durationInFrames * speed;

  const cardOpacity = interpolate(frame, [0, 24, total - 16, total - 1], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const cardScale = interpolate(frame, [0, 24, total - 16, total - 1], [0.98, 1, 1, 0.97], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const cardTranslateY = interpolate(frame, [0, 24, total - 16, total - 1], [14, 0, 0, 20], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  const isSubscribed = frame >= 63;
  const buttonScale = interpolate(frame, [58, 61, 68], [1, 0.94, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isBellFilled = frame >= 84;
  const bellScale = interpolate(frame, [78, 81, 93], [1, 0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bellRotation = interpolate(
    frame,
    [81, 85, 89, 93, 97, 101],
    [0, -18, 16, -11, 7, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const cursorLeft = interpolate(frame, [40, 60, 66, 78], [690, 620, 620, 699], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorTop = interpolate(frame, [40, 60, 66, 78], [202, 124, 124, 117], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorOpacity = interpolate(frame, [38, 43, 84, 91], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: 760,
        height: 240,
        position: 'relative',
        fontFamily: BRAND.fonts.body,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 48,
          height: 144,
          backgroundColor: '#15161a',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: 26,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 28px',
          boxSizing: 'border-box',
          opacity: cardOpacity,
          transform: `translateY(${cardTranslateY}px) scale(${cardScale})`,
        }}
      >
        {/* Avatar + Channel Info */}
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <Img
            src={staticFile(avatarSrc)}
            style={{
              width: 76,
              height: 76,
              borderRadius: '50%',
              objectFit: 'cover',
            }}
          />
          <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
            <div
              style={{
                fontFamily: BRAND.fonts.body,
                fontSize: 26,
                fontWeight: 600,
                color: '#ffffff',
                lineHeight: 1.15,
              }}
            >
              {channelName}
            </div>
            <div
              style={{
                fontFamily: BRAND.fonts.body,
                fontSize: 16,
                fontWeight: 400,
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              {channelHandle}
            </div>
          </div>
        </div>

        {/* Subscribe Button + Bell */}
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <div
            style={{
              width: 200,
              height: 62,
              borderRadius: 14,
              backgroundColor: isSubscribed ? '#2a2b31' : '#ff1744',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              color: '#ffffff',
              fontFamily: BRAND.fonts.body,
              fontSize: 20,
              fontWeight: 600,
              transform: `scale(${buttonScale})`,
            }}
          >
            {isSubscribed && (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
            <span>{isSubscribed ? 'Subscribed' : 'Subscribe'}</span>
          </div>

          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              backgroundColor: '#2a2b31',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${bellScale}) rotate(${bellRotation}deg)`,
              transformOrigin: '50% 20%',
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill={isBellFilled ? '#ffffff' : 'none'}
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </div>
        </div>
      </div>

      {/* Cursor */}
      <div
        style={{
          position: 'absolute',
          left: cursorLeft,
          top: cursorTop,
          opacity: cursorOpacity,
          pointerEvents: 'none',
        }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 3L19 12L12 14L9 21L5 3Z"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {sound && (
        <>
          <Sequence from={Math.round(61 / speed)} durationInFrames={12}>
            <Audio src={staticFile('assets/audio/click.wav')} volume={0.35} />
          </Sequence>
          <Sequence from={Math.round(81 / speed)} durationInFrames={39}>
            <Audio src={staticFile('assets/audio/ding.wav')} volume={0.3} />
          </Sequence>
        </>
      )}
    </div>
  );
};
