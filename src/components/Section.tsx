import type { ReactNode } from "react";

/**
 * One section of the page. Owns its own vertical rhythm so spacing cannot
 * drift between sections, and guarantees each has exactly one <h2> tied to the
 * section by aria-labelledby.
 */
export function Section({
  id,
  eyebrow,
  title,
  lede,
  children,
  tone = "paper",
  align = "left",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  lede?: string;
  children: ReactNode;
  tone?: "paper" | "sunken" | "dark";
  align?: "left" | "center";
}) {
  const tones = {
    paper: "bg-paper-100 text-moss-900",
    sunken: "bg-paper-200 text-moss-900",
    dark: "bg-moss-900 text-paper-100",
  } as const;

  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={`${tones[tone]} py-20 md:py-28`}>
      <div className="container-page">
        <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
          {eyebrow && (
            <p
              className={`mb-3 text-xs font-bold uppercase tracking-[0.18em] ${
                tone === "dark" ? "text-marigold-300" : "text-marigold-600"
              }`}
            >
              {eyebrow}
            </p>
          )}
          <h2 id={headingId} className="text-3xl font-semibold leading-[1.1] md:text-5xl">
            {title}
          </h2>
          {lede && (
            <p
              className={`mt-5 text-lg leading-relaxed ${
                tone === "dark" ? "text-moss-200" : "text-moss-600"
              }`}
            >
              {lede}
            </p>
          )}
        </div>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
