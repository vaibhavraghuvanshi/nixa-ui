import type { AppProps } from 'next/app';
import { ThemeProvider } from 'nixa-ui';
import 'nixa-ui/styles.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider persist defaultTheme="system">
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
