import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {BRAND} from '../config/brand';
import {TIMING} from '../config/animation';
import {BrandFontsProvider} from '../components/branding/BrandTypography';
import {ElevioLogo} from '../components/branding/ElevioLogo';
import {PhilosopherArtwork} from '../components/branding/PhilosopherArtwork';
import {AudioReactiveGlow} from '../components/effects/AudioReactiveGlow';
import {ParticleField} from '../components/effects/ParticleField';
import {Vignette} from '../components/effects/Vignette';
import {FilmGrain} from '../components/effects/FilmGrain';
import {LightSweep} from '../components/transitions/LightSweep';
import {BlackFadeTransition} from '../components/transitions/BlackFadeTransition';
import {ChannelLowerThirdVideo} from './ChannelLowerThirdVideo';
import {SubscribeNudgeVideo} from './SubscribeNudgeVideo';

export const FinalVideo: React.FC = () => {
  const {
    durationInFrames,
    fadeInFrames,
    crestStart,
    lowerThirdStart,
    subscribeStart,
    fadeOutStart,
  } = TIMING.sting;

  return (
    <BrandFontsProvider>
      <AbsoluteFill style={{background: BRAND.gradients.obsidian}}>
        <PhilosopherArtwork
          opacity={0.34}
          scaleFrom={1.0}
          scaleTo={1.08}
          durationInFrames={durationInFrames}
        />
        <AudioReactiveGlow intensity={0.16} />
        <ParticleField count={26} opacity={0.32} />

        <Sequence from={crestStart} durationInFrames={durationInFrames - crestStart}>
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            <ElevioLogo delay={0} size={115} showWordmark />
          </AbsoluteFill>
        </Sequence>

        <Sequence
          from={lowerThirdStart}
          durationInFrames={durationInFrames - lowerThirdStart}
        >
          <ChannelLowerThirdVideo />
        </Sequence>

        <Sequence
          from={subscribeStart}
          durationInFrames={durationInFrames - subscribeStart}
        >
          <SubscribeNudgeVideo />
        </Sequence>

        <LightSweep delay={36} duration={36} opacity={0.2} />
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
