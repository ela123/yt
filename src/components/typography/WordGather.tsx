import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../../config/brand';
import {cinematicSpring, clampInterpolate} from '../../utils/animationHelpers';

interface WordGatherProps {
  text: string;
  delay?: number;
  fontSize?: number;
  color?: string;
}

export const WordGather: React.FC<WordGatherProps> = ({
  text,
  delay = 0,
  fontSize = 54,
  color = BRAND.colors.pureWhite,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = cinematicSpring(frame, fps, delay, 'cinematic');
  const opacity = clampInterpolate(frame, [delay, delay + 20], [0, 1]);
  const letterSpacingEm = 0.55 - progress * 0.37; // Gathers from 0.55em to 0.18em

  return (
    <div
      style={{
        fontFamily: BRAND.fonts.display,
        fontSize,
        fontWeight: 500,
        color,
        opacity,
        letterSpacing: `${letterSpacingEm}em`,
        paddingLeft: `${letterSpacingEm}em`,
        textAlign: 'center',
      }}
    >
      {text}
    </div>
  );
};
