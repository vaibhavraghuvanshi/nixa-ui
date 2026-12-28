import type { HTMLAttributes } from 'react';
import type { SpaceToken } from '../../types/common';

export type SpacerProps = HTMLAttributes<HTMLDivElement> & {
  size?: SpaceToken;
  grow?: boolean;
  className?: string;
};
