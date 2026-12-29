import type { ReactNode } from 'react';

const icon = (children: ReactNode) =>
  function SiteIcon() {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    );
  };

export const DesktopIcon = icon(<path d="M3 4h18v12H3zM8 20h8M12 16v4" />);
export const TabletIcon = icon(<path d="M5 3h14v18H5zM11 18h2" />);
export const PhoneIcon = icon(<path d="M7 3h10v18H7zM11 18h2" />);
export const MenuIcon = icon(<path d="M4 7h16M4 12h16M4 17h16" />);
export const ExternalIcon = icon(<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />);

export function Logo({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <path
        d="M8 25V7l16 18V7"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
