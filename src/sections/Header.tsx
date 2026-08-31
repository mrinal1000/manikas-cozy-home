import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/Button";
import { HOSTEL, NAV_LINKS } from "@/content";

/**
 * Sticky header with a full-screen mobile menu.
 *
 * The menu is a real dialog for keyboard users: Escape closes it, background
 * scrolling is locked while it is open, and the toggle reports its state to
 * screen readers.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-paper-300 bg-paper-100/95 backdrop-blur-sm"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <a href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <Mark />
          <span className="font-display text-lg font-semibold leading-tight text-moss-900 md:text-xl">
            {HOSTEL.name}
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-moss-700 transition-colors hover:bg-moss-100 hover:text-moss-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* The wrapper — not the button — carries the responsive visibility.
              Putting `hidden` on the button itself does nothing: Button's own
              `inline-flex` is the same CSS property and wins on stylesheet
              order, so the button stayed visible at 375px and pushed the
              wordmark onto two lines. */}
          <span className="hidden sm:block">
            <ButtonLink href="#contact">Enquire now</ButtonLink>
          </span>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-full text-moss-900 transition-colors hover:bg-moss-100 lg:hidden"
          >
            {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-paper-300 bg-paper-100 lg:hidden">
          <nav aria-label="Mobile" className="container-page flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-paper-200 py-4 text-lg font-medium text-moss-800 last:border-0"
              >
                {link.label}
              </a>
            ))}
            <ButtonLink href="#contact" size="lg" className="mt-5" onClick={() => setOpen(false)}>
              Enquire now
            </ButtonLink>
          </nav>
        </div>
      )}
    </header>
  );
}

/**
 * The brand mark: a house whose roof is a marigold arc. Drawn rather than
 * lettered, so it still reads at 32px next to the wordmark. Replace with the
 * owner's logo if one exists.
 */
function Mark() {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-moss-900">
      <svg viewBox="0 0 32 32" className="size-6" aria-hidden>
        <path d="M6 15 16 7l10 8" fill="none" stroke="var(--color-marigold-400)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 15v9h14v-9" fill="none" stroke="var(--color-paper-100)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="19.5" r="2.5" fill="var(--color-marigold-400)" />
      </svg>
    </span>
  );
}
