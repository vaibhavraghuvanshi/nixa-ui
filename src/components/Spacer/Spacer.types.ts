import type { HTMLAttributes } from 'react';
import type { SpaceToken } from '../../types/common';

export type SpacerProps = HTMLAttributes<HTMLDivElement> & {
  /** A fixed step of the spacing scale. */
  size?: SpaceToken;
  /** Take up all the free space. */
  grow?: boolean;
  className?: string;
};
