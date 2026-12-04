import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BRAND} from '../config/brand';
import {TIMING} from '../config/animation';
import {BrandFontsProvider} from '../components/branding/BrandTypography';
import {WordGather} from '../components/typography/WordGather';
import {CinematicReveal} from '../components/transitions/CinematicReveal';
import {LightSweep} from '../components/transitions/LightSweep';
import {Vignette} from '../components/effects/Vignette';
import {FilmGrain} from '../components/effects/FilmGrain';
import {BlackFadeTransition} from '../components/transitions/BlackFadeTransition';

interface HookTransitionProps {
  chapterTitle?: string;
}

export const HookTransition: React.FC<HookTransitionProps> = ({
  chapterTitle = 'CHAPTER I',
}) => {
  const {durationInFrames, sweepFrames, titleHoldStart, exitStart} =
    TIMING.hookTransition;

  return (
    <BrandFontsProvider>
      <AbsoluteFill style={{backgroundColor: BRAND.colors.deepBlack}}>
        <CinematicReveal delay={0} duration={sweepFrames} direction="vertical">
          <AbsoluteFill
            style={{
              background: BRAND.gradients.obsidian,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <WordGather
              text={chapterTitle}
              delay={titleHoldStart}
              fontSize={68}
              color={BRAND.colors.pureWhite}
            />
          </AbsoluteFill>
        </CinematicReveal>

        <LightSweep delay={12} duration={36} opacity={0.22} />
        <Vignette intensity={0.85} />
        <FilmGrain opacity={0.04} />
        <BlackFadeTransition
          fadeInFrames={8}
          fadeOutStart={exitStart}
          durationInFrames={durationInFrames}
        />
      </AbsoluteFill>
    </BrandFontsProvider>
  );
};
