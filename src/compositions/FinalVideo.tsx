import React from 'react';
import {AbsoluteFill, Sequence, Series} from 'remotion';
import {BRAND} from '../config/brand';
import {TIMING} from '../config/animation';
import {MainIntro} from './MainIntro';
import {HookTransition} from './HookTransition';
import {ChannelLowerThirdVideo} from './ChannelLowerThirdVideo';
import {SubscribeNudgeVideo} from './SubscribeNudgeVideo';
import {MainOutro} from './MainOutro';

export const FinalVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: BRAND.colors.deepBlack}}>
      <Series>
        <Series.Sequence durationInFrames={TIMING.intro.durationInFrames}>
          <MainIntro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={TIMING.hookTransition.durationInFrames}>
          <HookTransition chapterTitle="CHAPTER I" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={TIMING.final.mainSceneDuration}>
          <AbsoluteFill style={{background: BRAND.gradients.obsidian}}>
            <Sequence
              from={TIMING.final.lowerThirdOffset}
              durationInFrames={TIMING.lowerThird.durationInFrames}
            >
              <ChannelLowerThirdVideo />
            </Sequence>
            <Sequence
              from={TIMING.final.subscribeNudgeOffset}
              durationInFrames={TIMING.subscribeNudge.durationInFrames}
            >
              <SubscribeNudgeVideo />
            </Sequence>
          </AbsoluteFill>
        </Series.Sequence>
        <Series.Sequence durationInFrames={TIMING.outro.durationInFrames}>
          <MainOutro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
