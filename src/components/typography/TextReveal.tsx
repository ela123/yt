import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BRAND} from '../../config/brand';
import {clampInterpolate} from '../../utils/animationHelpers';

interface TextRevealProps {
  text: string;
  delay?: number;
  duration?: number;
  fontSize?: number;
  color?: string;
  serif?: boolean;
  italic?: boolean;
  letterSpacing?: string;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  delay = 0,
  duration = 28,
  fontSize = 26,
  color = BRAND.colors.softSilver,
  serif = false,
  italic = false,
  letterSpacing = '0.18em',
}) => {
  const frame = useCurrentFrame();
  const opacity = clampInterpolate(frame, [delay, delay + duration], [0, 1]);
  const translateY = clampInterpolate(frame, [delay, delay + duration], [16, 0]);
  const clipProgress = clampInterpolate(frame, [delay, delay + duration], [100, 0]);

  return (
    <div style={{overflow: 'hidden', padding: '4px 0'}}>
      <div
        style={{
          fontFamily: serif ? BRAND.fonts.display : BRAND.fonts.body,
          fontSize,
          fontWeight: serif ? 500 : 300,
          fontStyle: italic ? 'italic' : 'normal',
          letterSpacing,
          color,
          opacity,
          transform: `translateY(${translateY}px)`,
          clipPath: `inset(0 0 ${clipProgress}% 0)`,
        }}
      >
        {text}
      </div>
    </div>
  );
};
