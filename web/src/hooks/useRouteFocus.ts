import { useEffect, useRef, type RefObject } from 'react';
import { useLocation } from 'react-router-dom';

/** Moves focus to `ref` after client-side navigation so keyboard and screen reader users land on the new page. */
export function useRouteFocus(ref: RefObject<HTMLElement | null>): void {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current === pathname) return; // initial load, or a StrictMode re-run
    previous.current = pathname;
    ref.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [pathname, ref]);
}
