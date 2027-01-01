import type { ReactNode } from 'react';
import { ThemeProvider } from 'nixa-ui';
import { getThemeScript } from 'nixa-ui/server';
import 'nixa-ui/styles.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: getThemeScript() }} />
      </head>
      <body>
        <ThemeProvider persist defaultTheme="system">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
