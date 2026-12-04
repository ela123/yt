import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../../config/brand';
import {cinematicSpring, clampInterpolate, staggeredDelay} from '../../utils/animationHelpers';

interface KineticTextProps {
  text: string;
  delay?: number;
  fontSize?: number;
  letterSpacing?: string;
  color?: string;
  serif?: boolean;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  delay = 0,
  fontSize = 64,
  letterSpacing = '0.08em',
  color = BRAND.colors.pureWhite,
  serif = true,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '0.28em',
        fontFamily: serif ? BRAND.fonts.display : BRAND.fonts.body,
        fontSize,
        fontWeight: serif ? 500 : 400,
        letterSpacing,
        color,
      }}
    >
      {words.map((word, i) => {
        const wordDelay = staggeredDelay(i, 4, delay);
        const progress = cinematicSpring(frame, fps, wordDelay, 'gentle');
        const opacity = clampInterpolate(frame, [wordDelay, wordDelay + 14], [0, 1]);
        const translateY = (1 - progress) * 22;

        return (
          <span
            key={`${word}-${i}`}
            style={{
              display: 'inline-block',
              opacity,
              transform: `translateY(${translateY}px)`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
