import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile} from 'remotion';
import {BRAND} from '../config/brand';
import {TIMING} from '../config/animation';
import {BrandFontsProvider} from '../components/branding/BrandTypography';
import {ChampionMindsLogo} from '../components/branding/ChampionMindsLogo';
import {ChampionBackdrop} from '../components/branding/ChampionBackdrop';
import {TextReveal} from '../components/typography/TextReveal';
import {AudioReactiveGlow} from '../components/effects/AudioReactiveGlow';
import {ParticleField} from '../components/effects/ParticleField';
import {Vignette} from '../components/effects/Vignette';
import {FilmGrain} from '../components/effects/FilmGrain';
import {LightSweep} from '../components/transitions/LightSweep';
import {BlackFadeTransition} from '../components/transitions/BlackFadeTransition';

export const MainIntro: React.FC = () => {
  const {durationInFrames, fadeInFrames, crestStart, taglineStart, fadeOutStart} =
    TIMING.intro;

  return (
    <BrandFontsProvider>
      <AbsoluteFill style={{background: BRAND.gradients.obsidian}}>
        <ChampionBackdrop
          opacity={0.28}
          scaleFrom={1.0}
          scaleTo={1.08}
          durationInFrames={durationInFrames}
        />
        <AudioReactiveGlow intensity={0.16} />
        <ParticleField count={28} opacity={0.34} />

        <Sequence from={crestStart}>
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column',
              gap: 28,
            }}
          >
            <ChampionMindsLogo delay={0} size={136} showWordmark />
            <TextReveal
              text={BRAND.tagline}
              delay={taglineStart - crestStart}
              duration={32}
              fontSize={26}
              letterSpacing="0.1em"
              color={BRAND.colors.pureWhite}
            />
          </AbsoluteFill>
        </Sequence>

        <LightSweep delay={70} duration={42} opacity={0.2} />
        <Vignette intensity={0.88} />
        <FilmGrain opacity={0.04} />
        <BlackFadeTransition
          fadeInFrames={fadeInFrames}
          fadeOutStart={fadeOutStart}
          durationInFrames={durationInFrames}
        />

        <Sequence from={crestStart} durationInFrames={28}>
          <Audio
            src={staticFile('assets/audio/whoosh.wav')}
            volume={(f) =>
              interpolate(f, [0, 8, 28], [0, 0.25, 0], {
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      </AbsoluteFill>
    </BrandFontsProvider>
  );
};
