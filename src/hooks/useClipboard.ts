import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseClipboardOptions {
  /** How long `copied` stays true, in ms. */
  timeout?: number;
}

export interface UseClipboardReturn {
  copied: boolean;
  /** Resolves to whether the text reached the clipboard. */
  copy: (text: string) => Promise<boolean>;
}

/** Copies text and reports success for a moment, for "Copied" feedback. */
export function useClipboard({ timeout = 2000 }: UseClipboardOptions = {}): UseClipboardReturn {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        // Unavailable (insecure origin) or denied: report it rather than pretend
        setCopied(false);
        return false;
      }
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), timeout);
      return true;
    },
    [timeout],
  );

  return { copied, copy };
}
