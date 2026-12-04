import React from 'react';
import {Composition} from 'remotion';
import {COMPOSITIONS} from './config/compositions';
import {Sting} from './compositions/Sting';
import {StingVertical} from './compositions/StingVertical';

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
    </>
  );
};
