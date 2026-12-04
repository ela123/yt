import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BrandFontsProvider} from '../components/branding/BrandTypography';
import {SubscribeNudge} from '../components/engagement/SubscribeNudge';

export const SubscribeNudgeVideo: React.FC = () => {
  return (
    <BrandFontsProvider>
      <AbsoluteFill
        style={{
          backgroundColor: 'transparent',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: 72,
        }}
      >
        <SubscribeNudge />
      </AbsoluteFill>
    </BrandFontsProvider>
  );
};
