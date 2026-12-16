import React from 'react';
import {Composition} from 'remotion';
import {COMPOSITIONS} from './config/compositions';
import {Sting} from './compositions/Sting';
import {StingVertical} from './compositions/StingVertical';
import {MainIntro} from './compositions/MainIntro';
import {MainOutro} from './compositions/MainOutro';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={COMPOSITIONS.Sting.id}
        component={Sting}
        durationInFrames={COMPOSITIONS.Sting.durationInFrames}
        fps={COMPOSITIONS.Sting.fps}
        width={COMPOSITIONS.Sting.width}
        height={COMPOSITIONS.Sting.height}
      />
      <Composition
        id={COMPOSITIONS.StingVertical.id}
        component={StingVertical}
        durationInFrames={COMPOSITIONS.StingVertical.durationInFrames}
        fps={COMPOSITIONS.StingVertical.fps}
        width={COMPOSITIONS.StingVertical.width}
        height={COMPOSITIONS.StingVertical.height}
      />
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
    </>
  );
};
