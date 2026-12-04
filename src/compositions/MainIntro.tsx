import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {BRAND} from '../config/brand';
import {TIMING} from '../config/animation';
import {BrandFontsProvider} from '../components/branding/BrandTypography';
import {ElevioLogo} from '../components/branding/ElevioLogo';
import {PhilosopherArtwork} from '../components/branding/PhilosopherArtwork';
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
        <PhilosopherArtwork
          opacity={0.34}
          scaleFrom={1.0}
          scaleTo={1.08}
          durationInFrames={durationInFrames}
        />
        <AudioReactiveGlow intensity={0.14} />
        <ParticleField count={26} opacity={0.32} />

        <Sequence from={crestStart}>
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column',
              gap: 28,
            }}
          >
            <ElevioLogo delay={0} size={115} showWordmark />
            <TextReveal
              text={BRAND.tagline}
              delay={taglineStart - crestStart}
              duration={32}
              fontSize={28}
              serif
              italic
              letterSpacing="0.12em"
              color={BRAND.colors.softSilver}
            />
          </AbsoluteFill>
        </Sequence>

        <LightSweep delay={70} duration={42} opacity={0.18} />
        <Vignette intensity={0.88} />
        <FilmGrain opacity={0.04} />
        <BlackFadeTransition
          fadeInFrames={fadeInFrames}
          fadeOutStart={fadeOutStart}
          durationInFrames={durationInFrames}
        />
      </AbsoluteFill>
    </BrandFontsProvider>
  );
};
