import { copy } from '@/config/copy';

/** First focusable element on the page; jumps past the topbar and sidebar. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="fixed top-2 left-2 z-100 -translate-y-20 rounded-md bg-accent-solid px-3 py-2 font-medium text-on-solid focus:translate-y-0"
    >
      {copy.app.skipToContent}
    </a>
  );
}
