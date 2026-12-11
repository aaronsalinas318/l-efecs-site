import type { CSSProperties, ReactElement } from 'react';

export type GradientASCIIShape = 'horizon' | 'pinch' | 'rise' | 'eclipse';
export type GradientASCIIClickEffect = 'wave' | 'burst' | 'none';

export interface GradientASCIIProps {
  colors?: string[];
  shape?: GradientASCIIShape;
  characters?: string;
  cellSize?: number;
  density?: number;
  glyphOpacity?: number;
  glow?: number;
  depthOfField?: number;
  flicker?: number;
  softness?: number;
  scale?: number;
  flow?: number;
  speed?: number;
  gradientOpacity?: number;
  grain?: number;
  variation?: number;
  mouseInteraction?: boolean;
  scrambleRadius?: number;
  clickEffect?: GradientASCIIClickEffect;
  intro?: boolean;
  lightMode?: boolean;
  fontFamily?: string;
  dpr?: number;
  className?: string;
  style?: CSSProperties;
}

declare function GradientASCII(props: GradientASCIIProps): ReactElement;
export default GradientASCII;
