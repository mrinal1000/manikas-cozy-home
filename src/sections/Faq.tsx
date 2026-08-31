import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { FAQS } from "@/content";

/**
 * FAQ.
 *
 * Built on <details>/<summary>, so it opens and closes with no JavaScript, is
 * keyboard operable for free, and is readable by search engines. Answers are
 * generated from the pricing and food data in content/, so an answer can never
 * quietly disagree with a room card.
 */
export function Faq() {
  return (
    <Section
      id="faq"
      eyebrow="Questions"
      title="Things people ask before moving in"
      lede="If your question is not here, call or message us — we would rather answer it properly."
    >
      <div className="mx-auto max-w-3xl divide-y divide-paper-300 border-y border-paper-300">
        {FAQS.map((faq, index) => (
          <Reveal key={faq.id} delay={Math.min(index * 40, 240)}>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left">
                <h3 className="font-display text-lg font-semibold text-moss-900 md:text-xl">
                  {faq.question}
                </h3>
                <ChevronDown
                  aria-hidden
                  className="size-5 shrink-0 text-moss-500 transition-transform duration-300 group-open:rotate-180"
                  strokeWidth={2}
                />
              </summary>
              <p className="pb-6 pr-10 leading-relaxed text-moss-600">{faq.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
