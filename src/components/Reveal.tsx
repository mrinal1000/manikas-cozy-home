import type { ReactNode } from "react";

/**
 * A short rise-and-fade, staggered by `delay`.
 *
 * This deliberately does NOT use IntersectionObserver.
 *
 * The first version did: every wrapper started at `opacity: 0` and waited for
 * the observer to clear it. When the observer failed to fire, entire sections
 * of the page stayed permanently invisible — the text was in the DOM, correct
 * and accessible to a screen reader, and impossible to actually see. A
 * decorative animation must never be the thing that decides whether content
 * can be read, and scroll-triggered reveals are the most common way that
 * happens.
 *
 * So the animation simply runs on mount. It always completes, within
 * `delay + 600ms` of the component appearing, and the end state is plain
 * visible content. Nothing can leave it stuck. Anyone who has asked their OS
 * to reduce motion has the animation removed by the media query in
 * globals.css, and still sees everything.
 *
 * The trade-off — elements below the fold finish animating before they are
 * scrolled to — is invisible to the reader, and worth it.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{ animation: `rise 0.6s cubic-bezier(0.22,1,0.36,1) ${Math.min(delay, 400)}ms both` }}
    >
      {children}
    </div>
  );
}
