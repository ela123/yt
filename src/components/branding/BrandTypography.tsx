import React from 'react';
import {loadFont as loadMontserrat} from '@remotion/google-fonts/Montserrat';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';

const {fontFamily: montserratFamily} = loadMontserrat('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});

const {fontFamily: interFamily} = loadInter('normal', {
  weights: ['300', '400', '500', '600', '700'],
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
        ['--font-display' as string]: montserratFamily,
        ['--font-body' as string]: interFamily,
      }}
    >
      {children}
    </div>
  );
};
