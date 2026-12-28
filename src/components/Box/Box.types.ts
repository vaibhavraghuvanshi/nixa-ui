import type { ElementType, ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';
import type { SpaceToken } from '../../types/common';

export type BoxOwnProps = {
  as?: ElementType;
  p?: SpaceToken;
  px?: SpaceToken;
  py?: SpaceToken;
  pt?: SpaceToken;
  pr?: SpaceToken;
  pb?: SpaceToken;
  pl?: SpaceToken;
  m?: SpaceToken;
  mx?: SpaceToken;
  my?: SpaceToken;
  mt?: SpaceToken;
  mr?: SpaceToken;
  mb?: SpaceToken;
  ml?: SpaceToken;
  w?: CSSProperties['width'];
  h?: CSSProperties['height'];
  minW?: CSSProperties['minWidth'];
  minH?: CSSProperties['minHeight'];
  maxW?: CSSProperties['maxWidth'];
  maxH?: CSSProperties['maxHeight'];
  bg?: CSSProperties['backgroundColor'];
  color?: CSSProperties['color'];
  rounded?: boolean | string;
  border?: boolean | string;
  shadow?: boolean | 'sm' | 'md' | 'lg' | string;
  display?: CSSProperties['display'];
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export type BoxProps<E extends ElementType = 'div'> = BoxOwnProps &
  Omit<ComponentPropsWithoutRef<E>, keyof BoxOwnProps>;
