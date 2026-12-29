import type { HTMLAttributes, ImgHTMLAttributes, ReactNode } from 'react';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export type AvatarRounded = 'full' | 'md';

export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';

export type AvatarProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** Address of the photo. Falls back to initials when it fails to load. */
  src?: string;
  /** Description of the photo. Defaults to `name`. */
  alt?: string;
  /** Full name, for the initials and the accessible name. */
  name?: string;
  /** Width and height. */
  size?: AvatarSize;
  /** Circle or rounded square. */
  rounded?: AvatarRounded;
  className?: string;
  /** Presence dot, also read out with the name. */
  status?: AvatarStatus;
  /** More attributes for the `<img>`, such as `loading`. */
  imgProps?: Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'>;
};

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** How many avatars to show before collapsing the rest into "+N". */
  max?: number;
  /** Real total, when only some avatars are passed as children. */
  total?: number;
  /** Size of the overflow counter; match the avatars. */
  size?: AvatarSize;
  children?: ReactNode;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  // Spread by character: indexing a string can cut an emoji in half
  const first = [...parts[0]];
  if (parts.length === 1) return first.slice(0, 2).join('').toUpperCase();
  return `${first[0]}${[...parts[parts.length - 1]][0]}`.toUpperCase();
}
