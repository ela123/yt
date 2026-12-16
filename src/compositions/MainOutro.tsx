import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {BRAND} from '../config/brand';
import {TIMING} from '../config/animation';
import {BrandFontsProvider} from '../components/branding/BrandTypography';
import {ChampionMindsLogo} from '../components/branding/ChampionMindsLogo';
import {ChampionBackdrop} from '../components/branding/ChampionBackdrop';
import {TextReveal} from '../components/typography/TextReveal';
import {SubscribeButton} from '../components/engagement/SubscribeButton';
import {LikeAnimation} from '../components/engagement/LikeAnimation';
import {ShareAnimation} from '../components/engagement/ShareAnimation';
import {NotificationBell} from '../components/engagement/NotificationBell';
import {Vignette} from '../components/effects/Vignette';
import {FilmGrain} from '../components/effects/FilmGrain';
import {ParticleField} from '../components/effects/ParticleField';
import {BlackFadeTransition} from '../components/transitions/BlackFadeTransition';

export const MainOutro: React.FC = () => {
  const {durationInFrames, revealFrames, cardsStart, engagementStart, fadeOutStart} =
    TIMING.outro;

  return (
    <BrandFontsProvider>
      <AbsoluteFill style={{background: BRAND.gradients.chiaroscuro}}>
        <ChampionBackdrop
          opacity={0.22}
          scaleFrom={1.02}
          scaleTo={1.09}
          durationInFrames={durationInFrames}
        />
        <ParticleField count={22} opacity={0.28} />

        <AbsoluteFill
          style={{
            padding: '72px 100px',
            justifyContent: 'space-between',
          }}
        >
          {/* Top Bar */}
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <ChampionMindsLogo delay={8} size={64} showWordmark={false} />
            <TextReveal
              text={BRAND.handle}
              delay={18}
              fontSize={16}
              letterSpacing="0.22em"
              color={BRAND.colors.goldBright}
            />
          </div>

          {/* End Screen Video Placeholders */}
          <Sequence from={cardsStart} layout="none">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 48,
                width: '100%',
                maxWidth: 1320,
                margin: '0 auto',
              }}
            >
              {['NEXT STRATEGY', 'RECOMMENDED'].map((label) => (
                <div
                  key={label}
                  style={{
                    aspectRatio: '16 / 9',
                    border: `1px solid ${BRAND.colors.hairline}`,
                    borderRadius: 16,
                    backgroundColor: 'rgba(11, 18, 34, 0.72)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 24,
                  }}
                >
                  <span
                    style={{
                      fontFamily: BRAND.fonts.body,
                      fontSize: 13,
                      fontWeight: 600,
                      letterSpacing: '0.24em',
                      color: BRAND.colors.goldBright,
                    }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </Sequence>

          {/* Engagement Row */}
          <Sequence from={engagementStart} layout="none">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 20,
              }}
            >
              <LikeAnimation triggerFrame={25} />
              <ShareAnimation triggerFrame={40} />
              <SubscribeButton clickFrame={55} />
              <NotificationBell ringFrame={72} />
            </div>
          </Sequence>
        </AbsoluteFill>

        <Vignette intensity={0.85} />
        <FilmGrain opacity={0.04} />
        <BlackFadeTransition
          fadeInFrames={revealFrames}
          fadeOutStart={fadeOutStart}
          durationInFrames={durationInFrames}
        />
      </AbsoluteFill>
    </BrandFontsProvider>
  );
};
