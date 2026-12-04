import React from 'react';
import {loadFont as loadCormorant} from '@remotion/google-fonts/CormorantGaramond';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';

const {fontFamily: cormorantFamily} = loadCormorant('normal', {
  weights: ['400', '500', '600'],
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
        ['--font-display' as string]: cormorantFamily,
        ['--font-body' as string]: interFamily,
      }}
    >
      {children}
    </div>
  );
};
