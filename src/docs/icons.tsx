import type { SVGProps } from 'react';

/* Icons for the docs only. In an app, use any set, such as Lucide or Phosphor. */
const icon = (name: string, path: string) => {
  const DocsIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={path} />
    </svg>
  );
  DocsIcon.displayName = name;
  return DocsIcon;
};

export const HomeIcon = icon(
  'HomeIcon',
  'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
);
export const MailIcon = icon(
  'MailIcon',
  'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3.5 6.5 12 13l8.5-6.5',
);
export const UserIcon = icon('UserIcon', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0');
export const SettingsIcon = icon(
  'SettingsIcon',
  'M4 7h9M17 7h3M4 17h3M11 17h9M15 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM9 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
);
export const ChartIcon = icon('ChartIcon', 'M4 20V10M10 20V4M16 20v-7M22 20H2');
export const LayersIcon = icon('LayersIcon', 'm12 3 9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5');
export const CursorIcon = icon('CursorIcon', 'M5 4l14 6-6 2.5L10.5 19z');
export const FormIcon = icon('FormIcon', 'M4 5h16v5H4zM4 14h10M4 18h6');
export const CompassIcon = icon(
  'CompassIcon',
  'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z',
);
export const CardIcon = icon(
  'CardIcon',
  'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3 10h18',
);
export const BellIcon = icon(
  'BellIcon',
  'M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0',
);
export const TableIcon = icon('TableIcon', 'M4 4h16v16H4zM4 10h16M10 4v16');
export const SparkleIcon = icon(
  'SparkleIcon',
  'M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8zM19 16v5M16.5 18.5h5',
);
export const ToolIcon = icon(
  'ToolIcon',
  'M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.500-6.500a4 4 0 0 0 5-5L15 12l-3-3z',
);
