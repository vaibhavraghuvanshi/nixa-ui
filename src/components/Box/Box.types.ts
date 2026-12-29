import type { ElementType, ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';
import type { SpaceToken } from '../../types/common';

export type BoxOwnProps = {
  /** Element or component to render instead of the default. */
  as?: ElementType;
  /** Padding on every side, as a step of the spacing scale. */
  p?: SpaceToken;
  /** Padding at the left and right. */
  px?: SpaceToken;
  /** Padding at the top and bottom. */
  py?: SpaceToken;
  /** Padding at the top. */
  pt?: SpaceToken;
  /** Padding at the right. */
  pr?: SpaceToken;
  /** Padding at the bottom. */
  pb?: SpaceToken;
  /** Padding at the left. */
  pl?: SpaceToken;
  /** Margin on every side, as a step of the spacing scale. */
  m?: SpaceToken;
  /** Margin at the left and right. */
  mx?: SpaceToken;
  /** Margin at the top and bottom. */
  my?: SpaceToken;
  /** Margin at the top. */
  mt?: SpaceToken;
  /** Margin at the right. */
  mr?: SpaceToken;
  /** Margin at the bottom. */
  mb?: SpaceToken;
  /** Margin at the left. */
  ml?: SpaceToken;
  /** Width. */
  w?: CSSProperties['width'];
  /** Height. */
  h?: CSSProperties['height'];
  /** Minimum width. */
  minW?: CSSProperties['minWidth'];
  /** Minimum height. */
  minH?: CSSProperties['minHeight'];
  /** Maximum width. */
  maxW?: CSSProperties['maxWidth'];
  /** Maximum height. */
  maxH?: CSSProperties['maxHeight'];
  /** Background colour. */
  bg?: CSSProperties['backgroundColor'];
  /** Text colour. */
  color?: CSSProperties['color'];
  /** Corner radius. `true` uses the default radius. */
  rounded?: boolean | string;
  /** Border. `true` uses the default border. */
  border?: boolean | string;
  /** Shadow. `true` uses the default shadow. */
  shadow?: boolean | 'sm' | 'md' | 'lg' | string;
  /** CSS `display`. */
  display?: CSSProperties['display'];
  /** Extra classes for the outermost element. */
  className?: string;
  /** Inline styles for the outermost element. */
  style?: CSSProperties;
  children?: ReactNode;
};

export type BoxProps<E extends ElementType = 'div'> = BoxOwnProps &
  Omit<ComponentPropsWithoutRef<E>, keyof BoxOwnProps>;
