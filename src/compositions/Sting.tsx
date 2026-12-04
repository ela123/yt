import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile} from 'remotion';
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

export interface StingProps {
  enableSfx?: boolean;
}

export const Sting: React.FC<StingProps> = ({enableSfx = true}) => {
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

        {enableSfx && (
          <>
            <Sequence from={crestStart} durationInFrames={24}>
              <Audio
                src={staticFile('assets/audio/whoosh.wav')}
                volume={(f) => interpolate(f, [0, 6, 24], [0, 0.25, 0], {extrapolateRight: 'clamp'})}
              />
            </Sequence>
            <Sequence from={72} durationInFrames={10}>
              <Audio src={staticFile('assets/audio/tick.wav')} volume={0.3} />
            </Sequence>
            <Sequence from={92} durationInFrames={10}>
              <Audio src={staticFile('assets/audio/click.wav')} volume={0.35} />
            </Sequence>
            <Sequence from={110} durationInFrames={20}>
              <Audio
                src={staticFile('assets/audio/ding.wav')}
                volume={(f) => interpolate(f, [0, 15, 20], [0.3, 0.25, 0], {extrapolateRight: 'clamp'})}
              />
            </Sequence>
          </>
        )}
      </AbsoluteFill>
    </BrandFontsProvider>
  );
};
