import React from 'react';
import {Composition, Folder} from 'remotion';
import {COMPOSITIONS, RESOLUTIONS} from './config/compositions';
import {MainIntro} from './compositions/MainIntro';
import {MainOutro} from './compositions/MainOutro';
import {HookTransition} from './compositions/HookTransition';
import {ChannelLowerThirdVideo} from './compositions/ChannelLowerThirdVideo';
import {SubscribeNudgeVideo} from './compositions/SubscribeNudgeVideo';
import {FinalVideo} from './compositions/FinalVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={COMPOSITIONS.FinalVideo.id}
        component={FinalVideo}
        durationInFrames={COMPOSITIONS.FinalVideo.durationInFrames}
        fps={COMPOSITIONS.FinalVideo.fps}
        width={COMPOSITIONS.FinalVideo.width}
        height={COMPOSITIONS.FinalVideo.height}
      />

      <Folder name="Parts-Preview">
        <Composition
          id={COMPOSITIONS.MainIntro.id}
          component={MainIntro}
          durationInFrames={COMPOSITIONS.MainIntro.durationInFrames}
          fps={COMPOSITIONS.MainIntro.fps}
          width={COMPOSITIONS.MainIntro.width}
          height={COMPOSITIONS.MainIntro.height}
        />
        <Composition
          id={COMPOSITIONS.MainOutro.id}
          component={MainOutro}
          durationInFrames={COMPOSITIONS.MainOutro.durationInFrames}
          fps={COMPOSITIONS.MainOutro.fps}
          width={COMPOSITIONS.MainOutro.width}
          height={COMPOSITIONS.MainOutro.height}
        />
        <Composition
          id={COMPOSITIONS.HookTransition.id}
          component={HookTransition}
          durationInFrames={COMPOSITIONS.HookTransition.durationInFrames}
          fps={COMPOSITIONS.HookTransition.fps}
          width={COMPOSITIONS.HookTransition.width}
          height={COMPOSITIONS.HookTransition.height}
          defaultProps={{chapterTitle: 'CHAPTER I'}}
        />
        <Composition
          id={COMPOSITIONS.ChannelLowerThird.id}
          component={ChannelLowerThirdVideo}
          durationInFrames={COMPOSITIONS.ChannelLowerThird.durationInFrames}
          fps={COMPOSITIONS.ChannelLowerThird.fps}
          width={COMPOSITIONS.ChannelLowerThird.width}
          height={COMPOSITIONS.ChannelLowerThird.height}
        />
        <Composition
          id={COMPOSITIONS.SubscribeNudge.id}
          component={SubscribeNudgeVideo}
          durationInFrames={COMPOSITIONS.SubscribeNudge.durationInFrames}
          fps={COMPOSITIONS.SubscribeNudge.fps}
          width={COMPOSITIONS.SubscribeNudge.width}
          height={COMPOSITIONS.SubscribeNudge.height}
        />
      </Folder>

      <Folder name="AETHER-720p-Preview">
        <Composition
          id={`${COMPOSITIONS.FinalVideo.id}-720p`}
          component={FinalVideo}
          durationInFrames={COMPOSITIONS.FinalVideo.durationInFrames}
          fps={COMPOSITIONS.FinalVideo.fps}
          width={RESOLUTIONS.hd720.width}
          height={RESOLUTIONS.hd720.height}
        />
        <Composition
          id={`${COMPOSITIONS.MainIntro.id}-720p`}
          component={MainIntro}
          durationInFrames={COMPOSITIONS.MainIntro.durationInFrames}
          fps={COMPOSITIONS.MainIntro.fps}
          width={RESOLUTIONS.hd720.width}
          height={RESOLUTIONS.hd720.height}
        />
        <Composition
          id={`${COMPOSITIONS.MainOutro.id}-720p`}
          component={MainOutro}
          durationInFrames={COMPOSITIONS.MainOutro.durationInFrames}
          fps={COMPOSITIONS.MainOutro.fps}
          width={RESOLUTIONS.hd720.width}
          height={RESOLUTIONS.hd720.height}
        />
      </Folder>
    </>
  );
};
