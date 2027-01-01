import { forwardRef, type ReactNode, type SVGProps } from 'react';

/**
 * Internal icon set. Every glyph shares one 24px grid, 1.75 stroke and round
 * caps so built-in affordances look like one family. Deliberately not exported:
 * consumers bring their own icons through props.
 */
export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

function icon(name: string, children: ReactNode) {
  const Glyph = forwardRef<SVGSVGElement, IconProps>(({ size = 16, ...rest }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  ));
  Glyph.displayName = name;
  return Glyph;
}

export const CheckIcon = icon('CheckIcon', <path d="M20 6 9 17l-5-5" />);
export const MinusIcon = icon('MinusIcon', <path d="M5 12h14" />);
export const PlusIcon = icon('PlusIcon', <path d="M5 12h14M12 5v14" />);
export const CloseIcon = icon('CloseIcon', <path d="M18 6 6 18M6 6l12 12" />);
export const ChevronDownIcon = icon('ChevronDownIcon', <path d="m6 9 6 6 6-6" />);
export const ChevronUpIcon = icon('ChevronUpIcon', <path d="m18 15-6-6-6 6" />);
export const ChevronLeftIcon = icon('ChevronLeftIcon', <path d="m15 18-6-6 6-6" />);
export const ChevronRightIcon = icon('ChevronRightIcon', <path d="m9 18 6-6-6-6" />);
export const ChevronsUpDownIcon = icon(
  'ChevronsUpDownIcon',
  <path d="m7 15 5 5 5-5M7 9l5-5 5 5" />,
);
export const ArrowUpIcon = icon('ArrowUpIcon', <path d="m5 12 7-7 7 7M12 19V5" />);
export const ArrowDownIcon = icon('ArrowDownIcon', <path d="M12 5v14M19 12l-7 7-7-7" />);
export const SearchIcon = icon(
  'SearchIcon',
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </>,
);
export const EyeIcon = icon(
  'EyeIcon',
  <>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </>,
);
export const EyeOffIcon = icon(
  'EyeOffIcon',
  <path d="M9.9 5.2A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.2 3.2M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M14.1 14.1a3 3 0 0 1-4.2-4.2M3 3l18 18" />,
);
export const UploadIcon = icon(
  'UploadIcon',
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />,
);
export const FileIcon = icon(
  'FileIcon',
  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6ZM14 2v6h6" />,
);
export const FolderIcon = icon(
  'FolderIcon',
  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />,
);
export const CalendarIcon = icon(
  'CalendarIcon',
  <>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </>,
);
export const InfoIcon = icon(
  'InfoIcon',
  <>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 16v-4.5M12 8h.01" />
  </>,
);
export const AlertCircleIcon = icon(
  'AlertCircleIcon',
  <>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 7.5V12.5M12 16h.01" />
  </>,
);
export const CheckCircleIcon = icon(
  'CheckCircleIcon',
  <>
    <circle cx="12" cy="12" r="9.5" />
    <path d="m8.5 12.2 2.4 2.4 4.6-4.9" />
  </>,
);
export const AlertTriangleIcon = icon(
  'AlertTriangleIcon',
  <path d="M10.3 3.9 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0ZM12 9v4M12 17h.01" />,
);
export const SunIcon = icon(
  'SunIcon',
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
  </>,
);
export const MoonIcon = icon('MoonIcon', <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />);
export const MonitorIcon = icon(
  'MonitorIcon',
  <>
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </>,
);
export const CopyIcon = icon(
  'CopyIcon',
  <>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </>,
);
export const StarIcon = icon(
  'StarIcon',
  <path d="m12 2.5 2.95 5.97 6.6.96-4.77 4.65 1.12 6.56L12 17.54l-5.9 3.1 1.12-6.56L2.45 9.43l6.6-.96L12 2.5Z" />,
);
export const GlobeIcon = icon(
  'GlobeIcon',
  <>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19Z" />
  </>,
);
export const InboxIcon = icon(
  'InboxIcon',
  <path d="M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1Z" />,
);
export const MoreIcon = icon(
  'MoreIcon',
  <path d="M5 12h.01M12 12h.01M19 12h.01" strokeWidth={2.5} />,
);
export const PauseIcon = icon('PauseIcon', <path d="M9 5v14M15 5v14" />);
export const PlayIcon = icon('PlayIcon', <path d="M8 5.5v13l10-6.5z" />);
