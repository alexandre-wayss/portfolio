"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Copies text to the clipboard and reports success for a short moment.
 * Only flips to "copied" when the write actually succeeded.
 */
export function useCopy(resetAfterMs = 2000): [boolean, (text: string) => void] {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(
    (text: string) => {
      const write = navigator.clipboard?.writeText(text);
      if (!write) return;
      write
        .then(() => {
          setCopied(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setCopied(false), resetAfterMs);
        })
        .catch(() => {});
    },
    [resetAfterMs]
  );

  return [copied, copy];
}
