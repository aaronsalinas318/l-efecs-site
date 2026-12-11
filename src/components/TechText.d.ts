import type { CSSProperties, ReactElement } from 'react';

export type TechTextReveal = 'area' | 'letter' | 'off';
export type TechTextIntro = 'none' | 'type' | 'assemble' | 'metrics';
export type TechTextAlign = 'left' | 'center' | 'right';
export type TechTextLineStyle = 'dashed' | 'solid';

export interface TechTextProps {
  text?: string;
  fontFamily?: string;
  fontWeight?: number;
  fontSize?: number;
  letterSpacing?: number;
  color?: string;
  /** Substring whose glyphs render in `highlightColor` (fill + dashed outline). */
  highlight?: string;
  highlightColor?: string;
  accentColor?: string;
  align?: TechTextAlign;
  reach?: number;
  softness?: number;
  dashLength?: number;
  dashGap?: number;
  strokeWidth?: number;
  lineStyle?: TechTextLineStyle;
  reveal?: TechTextReveal;
  specks?: number;
  selection?: boolean;
  labels?: boolean;
  draggable?: boolean;
  bounce?: number;
  sweep?: boolean;
  speed?: number;
  clickKick?: boolean;
  intro?: TechTextIntro;
  introDuration?: number;
  guides?: boolean;
  className?: string;
  style?: CSSProperties;
}

declare function TechText(props: TechTextProps): ReactElement;
export default TechText;
