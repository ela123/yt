import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile} from 'remotion';
import {BRAND} from '../config/brand';
import {TIMING} from '../config/animation';
import {BrandFontsProvider} from '../components/branding/BrandTypography';
import {ChampionMindsLogo} from '../components/branding/ChampionMindsLogo';
import {ChampionBackdrop} from '../components/branding/ChampionBackdrop';
import {AudioReactiveGlow} from '../components/effects/AudioReactiveGlow';
import {ParticleField} from '../components/effects/ParticleField';
import {Vignette} from '../components/effects/Vignette';
import {FilmGrain} from '../components/effects/FilmGrain';
import {LightSweep} from '../components/transitions/LightSweep';
import {BlackFadeTransition} from '../components/transitions/BlackFadeTransition';
import {ElevioSubscribe} from '../components/engagement/ElevioSubscribe';

export const StingVertical: React.FC<{enableSfx?: boolean}> = ({
  enableSfx = true,
}) => {
  const {
    durationInFrames,
    fadeInFrames,
    crestStart,
    subscribeStart,
    fadeOutStart,
  } = TIMING.sting;

  return (
    <BrandFontsProvider>
      <AbsoluteFill style={{background: BRAND.gradients.obsidian}}>
        <ChampionBackdrop
          opacity={0.26}
          scaleFrom={1.0}
          scaleTo={1.08}
          durationInFrames={durationInFrames}
        />
        <AudioReactiveGlow intensity={0.18} />
        <ParticleField count={26} opacity={0.34} />

        <Sequence from={crestStart} durationInFrames={durationInFrames - crestStart}>
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              paddingBottom: 140,
              transform: 'scale(0.86)',
            }}
          >
            <ChampionMindsLogo delay={0} size={118} showWordmark />
          </AbsoluteFill>
        </Sequence>

        <Sequence
          from={subscribeStart}
          durationInFrames={fadeOutStart - subscribeStart}
        >
          <AbsoluteFill
            style={{
              justifyContent: 'flex-end',
              alignItems: 'center',
              paddingBottom: 220,
            }}
          >
            <ElevioSubscribe sound={enableSfx} width={760} />
          </AbsoluteFill>
        </Sequence>

        <LightSweep delay={36} duration={36} opacity={0.22} />
        <Vignette intensity={0.88} />
        <FilmGrain opacity={0.04} />
        <BlackFadeTransition
          fadeInFrames={fadeInFrames}
          fadeOutStart={fadeOutStart}
          durationInFrames={durationInFrames}
        />

        {enableSfx && (
          <Sequence from={crestStart} durationInFrames={24}>
            <Audio
              src={staticFile('assets/audio/whoosh.wav')}
              volume={(f) =>
                interpolate(f, [0, 6, 24], [0, 0.25, 0], {
                  extrapolateRight: 'clamp',
                })
              }
            />
          </Sequence>
        )}
      </AbsoluteFill>
    </BrandFontsProvider>
  );
};
