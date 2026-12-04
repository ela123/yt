import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BrandFontsProvider} from '../components/branding/BrandTypography';
import {ChannelLowerThird} from '../components/lower-third/ChannelLowerThird';

export const ChannelLowerThirdVideo: React.FC = () => {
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
        <ChannelLowerThird />
      </AbsoluteFill>
    </BrandFontsProvider>
  );
};
