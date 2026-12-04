import React from 'react';
import {Composition, Folder} from 'remotion';
import {COMPOSITIONS, RESOLUTIONS} from './config/compositions';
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

      <Folder name="ELEVIO-720p-Preview">
        <Composition
          id={`${COMPOSITIONS.Sting.id}-720p`}
          component={Sting}
          durationInFrames={COMPOSITIONS.Sting.durationInFrames}
          fps={COMPOSITIONS.Sting.fps}
          width={RESOLUTIONS.hd720.width}
          height={RESOLUTIONS.hd720.height}
        />
      </Folder>
    </>
  );
};
