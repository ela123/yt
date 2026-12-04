import React from 'react';
import {loadFont as loadSpaceGrotesk} from '@remotion/google-fonts/SpaceGrotesk';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';

const {fontFamily: spaceGroteskFamily} = loadSpaceGrotesk('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

const {fontFamily: interFamily} = loadInter('normal', {
  weights: ['300', '400', '500', '600'],
  subsets: ['latin'],
});

export const BrandFontsProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        fontFamily: `${interFamily}, sans-serif`,
        ['--font-display' as string]: spaceGroteskFamily,
        ['--font-body' as string]: interFamily,
      }}
    >
      {children}
    </div>
  );
};
