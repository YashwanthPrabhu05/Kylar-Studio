import { useEffect, useRef, useState } from 'react';

/**
 * Text field state that commits to an external source (e.g. the URL) after a pause in typing.
 * Typing stays instant; external changes (like "Clear filters") flow back into the field.
 */
export function useDebouncedField(external: string, onCommit: (value: string) => void, delayMs = 250) {
  const [text, setText] = useState(external);
  const committed = useRef(external);
  const commit = useRef(onCommit);
  commit.current = onCommit;

  useEffect(() => {
    if (external !== committed.current) {
      committed.current = external;
      setText(external);
    }
  }, [external]);

  useEffect(() => {
    if (text === committed.current) return;
    const id = setTimeout(() => {
      committed.current = text;
      commit.current(text);
    }, delayMs);
    return () => clearTimeout(id);
  }, [text, delayMs]);

  return [text, setText] as const;
}
