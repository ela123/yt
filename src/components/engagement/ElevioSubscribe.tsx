import React from 'react';
import {
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {BRAND} from '../../config/brand';
import {SPRING_CONFIGS} from '../../config/animation';

export interface ElevioSubscribeProps {
  channelName?: string;
  handle?: string;
  tagline?: string;
  avatarSrc?: string;
  sound?: boolean;
  width?: number;
}

const CLICK_FRAME = 58;
const SUBSCRIBED_FRAME = 60;
const BELL_START = 66;
const BELL_END = 90;
const EXIT_START = 80;
const TOTAL_FRAMES = 92;

// 14 deterministic seeded dust particles around the card
const DUST_PARTICLES = Array.from({length: 14}, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const r1 = seed / 233280;
  const r2 = ((seed * 7 + 13) % 233280) / 233280;
  const r3 = ((seed * 19 + 37) % 233280) / 233280;
  return {
    xPct: 5 + r1 * 90,
    yOffset: -18 + r2 * 148,
    size: 1.5 + r3 * 2,
    speed: 0.35 + r2 * 0.45,
    opacity: 0.14 + r3 * 0.22,
  };
});

export const ElevioSubscribe: React.FC<ElevioSubscribeProps> = ({
  channelName = BRAND.name,
  handle = BRAND.handle,
  tagline = BRAND.tagline || 'Think deeper. Grow further.',
  avatarSrc = 'assets/branding/profile.jpg',
  sound = true,
  width = 820,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const height = 112;
  const radius = 22;

  // Entrance (0..20): fade, rise 24px, de-blur 8px -> 0
  const enterProgress = interpolate(frame, [0, 20], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const enterY = interpolate(enterProgress, [0, 1], [24, 0]);
  const enterBlur = interpolate(enterProgress, [0, 1], [8, 0]);

  // Exit (80..92): fade and drift down 16px
  const exitProgress = interpolate(frame, [EXIT_START, TOTAL_FRAMES], [0, 1], {
    easing: Easing.bezier(0.4, 0, 1, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitY = interpolate(exitProgress, [0, 1], [0, 16]);
  const cardOpacity = enterProgress * (1 - exitProgress);

  // Border trace & name reveal (14..34)
  const perimeter = 2 * (width + height);
  const traceProgress = interpolate(frame, [14, 34], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const traceOpacity = interpolate(frame, [14, 24, 40], [0, 0.85, 0.18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Avatar ring rotation + soft white glow pulse
  const ringRotation = frame * 0.65;
  const glowPulse = 0.22 + 0.12 * Math.sin(frame * 0.12);

  // Name masked left-to-right wipe (14..34)
  const titleWipe = interpolate(frame, [14, 34], [0, 100], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const handleOpacity = interpolate(frame, [20, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const taglineOpacity = interpolate(frame, [24, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Sheen sweep across button at ~54
  const sheenX = interpolate(frame, [50, 58], [-120, 160], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Click squash to 0.94 at 58 and spring back
  const clickSquash = interpolate(
    frame,
    [CLICK_FRAME - 2, CLICK_FRAME, CLICK_FRAME + 3],
    [1, 0.94, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const postClickSpring = spring({
    frame: Math.max(0, frame - CLICK_FRAME),
    fps,
    config: SPRING_CONFIGS.snappy,
  });
  const buttonScale =
    frame < CLICK_FRAME
      ? clickSquash
      : interpolate(postClickSpring, [0, 1], [0.94, 1]);

  const isSubscribed = frame >= SUBSCRIBED_FRAME;

  // Ripple ring expanding from click point
  const rippleScale = interpolate(
    frame,
    [CLICK_FRAME, CLICK_FRAME + 20],
    [0.6, 2.1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const rippleOpacity = interpolate(
    frame,
    [CLICK_FRAME, CLICK_FRAME + 4, CLICK_FRAME + 20],
    [0, 0.55, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  // Drawn-on checkmark (60..72)
  const checkProgress = interpolate(
    frame,
    [SUBSCRIBED_FRAME, SUBSCRIBED_FRAME + 12],
    [0, 1],
    {
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Cursor glides in along curved path (34..50), presses at 58, then fades (60..68)
  const cursorMove = interpolate(frame, [34, 50], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorX = interpolate(cursorMove, [0, 1], [76, 0]);
  const cursorY =
    interpolate(cursorMove, [0, 1], [48, 0]) -
    Math.sin(cursorMove * Math.PI) * 16;
  const cursorPress = interpolate(
    frame,
    [CLICK_FRAME - 2, CLICK_FRAME, CLICK_FRAME + 3],
    [1, 0.85, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const cursorOpacity =
    interpolate(frame, [34, 40], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) *
    (1 -
      interpolate(frame, [60, 68], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }));

  // Bell swing (66..90): damped rotation (~4 oscillations) + 2 expanding ring pulses
  const bellDecay = interpolate(frame, [BELL_START, BELL_END], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bellAngle =
    frame >= BELL_START && frame <= BELL_END
      ? Math.sin(((frame - BELL_START) / (BELL_END - BELL_START)) * Math.PI * 8) *
        18 *
        bellDecay
      : 0;
  const bellPulse1Scale = interpolate(
    frame,
    [BELL_START, BELL_START + 16],
    [0.8, 2.2],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const bellPulse1Opacity = interpolate(
    frame,
    [BELL_START, BELL_START + 3, BELL_START + 16],
    [0, 0.5, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const bellPulse2Scale = interpolate(
    frame,
    [BELL_START + 6, BELL_START + 22],
    [0.8, 2.2],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const bellPulse2Opacity = interpolate(
    frame,
    [BELL_START + 6, BELL_START + 9, BELL_START + 22],
    [0, 0.4, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  return (
    <div
      style={{
        position: 'relative',
        width: `min(${width}px, calc(100% - 96px))`,
        height,
        transform: `translateY(${enterY + exitY}px)`,
        filter: enterBlur > 0.05 ? `blur(${enterBlur}px)` : undefined,
        opacity: cardOpacity,
      }}
    >
      {/* 14 seeded silver dust particles drifting upward */}
      {DUST_PARTICLES.map((p, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: `${p.xPct}%`,
            top: p.yOffset - frame * p.speed,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: BRAND.colors.softSilver,
            opacity: p.opacity,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Frosted glass-black card */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: radius,
          backgroundColor: 'rgba(10, 10, 10, 0.72)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: `1px solid ${BRAND.colors.hairline}`,
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 28px',
          boxSizing: 'border-box',
        }}
      >
        {/* Tracing silver border */}
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            opacity: traceOpacity,
          }}
        >
          <rect
            x={1}
            y={1}
            width={width - 2}
            height={height - 2}
            rx={radius}
            ry={radius}
            fill="none"
            stroke={BRAND.colors.softSilver}
            strokeWidth={1.25}
            strokeDasharray={perimeter}
            strokeDashoffset={perimeter * (1 - traceProgress)}
          />
        </svg>

        {/* Left: Avatar with rotating silver ring & soft white glow */}
        <div
          style={{
            position: 'relative',
            width: 68,
            height: 68,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: -8,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 70%)',
              opacity: glowPulse,
              pointerEvents: 'none',
            }}
          />
          <svg
            width={68}
            height={68}
            viewBox="0 0 68 68"
            style={{
              position: 'absolute',
              inset: 0,
              transform: `rotate(${ringRotation}deg)`,
            }}
          >
            <circle
              cx={34}
              cy={34}
              r={32}
              fill="none"
              stroke={BRAND.colors.softSilver}
              strokeWidth={1.2}
              strokeDasharray="48 16 14 16"
              strokeOpacity={0.75}
            />
          </svg>
          <Img
            src={staticFile(avatarSrc)}
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              objectFit: 'cover',
              border: `1px solid ${BRAND.colors.hairline}`,
            }}
          />
        </div>

        {/* Middle: Display name, handle, italic tagline */}
        <div
          style={{
            flex: 1,
            marginLeft: 22,
            marginRight: 20,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            minWidth: 0,
          }}
        >
          <div
            style={{
              fontFamily: BRAND.fonts.display,
              fontSize: 28,
              fontWeight: 600,
              letterSpacing: '0.28em',
              color: BRAND.colors.pureWhite,
              lineHeight: 1.1,
              clipPath: `inset(0 ${100 - titleWipe}% 0 0)`,
              whiteSpace: 'nowrap',
            }}
          >
            {channelName}
          </div>
          <div
            style={{
              fontFamily: BRAND.fonts.body,
              fontSize: 13,
              color: BRAND.colors.softSilver,
              letterSpacing: '0.06em',
              marginTop: 4,
              opacity: handleOpacity,
            }}
          >
            {handle}
          </div>
          {tagline ? (
            <div
              style={{
                fontFamily: BRAND.fonts.display,
                fontStyle: 'italic',
                fontSize: 14,
                color: BRAND.colors.mutedSilver,
                marginTop: 2,
                opacity: taglineOpacity,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {tagline}
            </div>
          ) : null}
        </div>

        {/* Right: Pill SUBSCRIBE / SUBSCRIBED button + Bell + Cursor */}
        <div
          style={{
            position: 'relative',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div style={{position: 'relative'}}>
            {frame >= CLICK_FRAME && (
              <div
                style={{
                  position: 'absolute',
                  inset: -2,
                  borderRadius: 999,
                  border: `1.5px solid ${BRAND.colors.pureWhite}`,
                  transform: `scale(${rippleScale})`,
                  opacity: rippleOpacity,
                  pointerEvents: 'none',
                }}
              />
            )}

            <div
              style={{
                position: 'relative',
                overflow: 'hidden',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 26px',
                borderRadius: 999,
                backgroundColor: isSubscribed
                  ? BRAND.colors.pureWhite
                  : BRAND.colors.charcoal,
                color: isSubscribed
                  ? BRAND.colors.deepBlack
                  : BRAND.colors.pureWhite,
                border: `1px solid ${BRAND.colors.hairline}`,
                fontFamily: BRAND.fonts.body,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.14em',
                transform: `scale(${buttonScale})`,
              }}
            >
              {!isSubscribed && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: BRAND.gradients.silverSheen,
                    transform: `translateX(${sheenX}%) skewX(-18deg)`,
                    opacity: 0.45,
                    pointerEvents: 'none',
                  }}
                />
              )}

              <span style={{position: 'relative', zIndex: 1}}>
                {isSubscribed ? 'SUBSCRIBED' : 'SUBSCRIBE'}
              </span>

              {isSubscribed && (
                <svg
                  width={15}
                  height={15}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={BRAND.colors.deepBlack}
                  strokeWidth={2.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{position: 'relative', zIndex: 1}}
                >
                  <path
                    d="M5 13l4 4L19 7"
                    strokeDasharray={24}
                    strokeDashoffset={24 * (1 - checkProgress)}
                  />
                </svg>
              )}
            </div>

            {/* Minimal white cursor */}
            {cursorOpacity > 0.01 && (
              <svg
                width={20}
                height={20}
                viewBox="0 0 24 24"
                style={{
                  position: 'absolute',
                  right: 14,
                  bottom: -6,
                  transform: `translate(${cursorX}px, ${cursorY}px) scale(${cursorPress})`,
                  opacity: cursorOpacity,
                  pointerEvents: 'none',
                  filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.6))',
                  zIndex: 5,
                }}
              >
                <path
                  d="M5 3l14 9-6.5 1.8L9 20z"
                  fill={BRAND.colors.pureWhite}
                  stroke={BRAND.colors.deepBlack}
                  strokeWidth={1.2}
                />
              </svg>
            )}
          </div>

          {/* Notification bell next to the button */}
          {frame >= SUBSCRIBED_FRAME && (
            <div
              style={{
                position: 'relative',
                width: 34,
                height: 34,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {frame >= BELL_START && (
                <>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '50%',
                      border: `1px solid ${BRAND.colors.softSilver}`,
                      transform: `scale(${bellPulse1Scale})`,
                      opacity: bellPulse1Opacity,
                      pointerEvents: 'none',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '50%',
                      border: `1px solid ${BRAND.colors.softSilver}`,
                      transform: `scale(${bellPulse2Scale})`,
                      opacity: bellPulse2Opacity,
                      pointerEvents: 'none',
                    }}
                  />
                </>
              )}
              <svg
                width={20}
                height={20}
                viewBox="0 0 24 24"
                fill="none"
                stroke={BRAND.colors.pureWhite}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: `rotate(${bellAngle}deg)`,
                  transformOrigin: 'top center',
                }}
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Synced SFX */}
      {sound && (
        <>
          <Sequence from={0} durationInFrames={20}>
            <Audio src={staticFile('assets/audio/whoosh.wav')} volume={0.18} />
          </Sequence>
          <Sequence from={40} durationInFrames={12}>
            <Audio src={staticFile('assets/audio/tick.wav')} volume={0.25} />
          </Sequence>
          <Sequence from={CLICK_FRAME} durationInFrames={12}>
            <Audio src={staticFile('assets/audio/click.wav')} volume={0.5} />
          </Sequence>
          <Sequence from={BELL_START} durationInFrames={24}>
            <Audio
              src={staticFile('assets/audio/ding.wav')}
              volume={(f) =>
                interpolate(f, [0, 24], [0.28, 0], {
                  extrapolateRight: 'clamp',
                })
              }
            />
          </Sequence>
        </>
      )}
    </div>
  );
};
