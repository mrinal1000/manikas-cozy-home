import { Icon } from "@/components/Icon";
import { Media } from "@/components/Media";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { FACILITIES, HOSTEL, todo } from "@/content";

/**
 * Why choose Manika's Cozy Home.
 *
 * Only the six things the owner confirmed. Nothing here claims 24/7 security,
 * CCTV, guards or biometric access — see the note in content/facilities.ts.
 */
export function Facilities() {
  return (
    <Section
      id="facilities"
      eyebrow="Why Manika's"
      title="What you get when you live here"
      lede="Six things we hold ourselves to, every day, for every resident."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FACILITIES.map((facility, index) => (
          <Reveal key={facility.id} delay={index * 70}>
            <article className="h-full rounded-[var(--radius-card)] bg-surface-raised p-7 shadow-sm ring-1 ring-paper-300 transition-shadow duration-300 hover:shadow-md">
              <span className="mb-5 grid size-12 place-items-center rounded-xl bg-marigold-100 text-marigold-700">
                <Icon name={facility.icon} className="size-6" />
              </span>
              <h3 className="font-display text-xl font-semibold text-moss-900">{facility.title}</h3>
              <p className="mt-3 leading-relaxed text-moss-600">{facility.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/**
 * About. Warm and specific about how the place is run — and silent on history,
 * founding year and owner story, none of which have been provided.
 */
export function About() {
  return (
    <Section id="about" eyebrow="About" title="A home away from home">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Media
            src={todo("Photo of a common area or the entrance")}
            alt="A shared living space at Manika's Cozy Home"
            motif="common"
            className="aspect-[4/3] rounded-[1.75rem] shadow-lg ring-1 ring-paper-300"
          />
        </Reveal>

        <Reveal delay={120}>
          <p className="font-display text-2xl leading-snug text-moss-900 md:text-[1.75rem]">
            {HOSTEL.description}
          </p>

          <div className="mt-9 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {[
              "Cleanliness kept up daily",
              "Hygiene throughout the building",
              "Good food, cooked here",
              "Comfortable rooms",
              "Good Wi-Fi for study and work",
              "Clean washrooms",
              "A safe place to live",
              "Friendly, home-like atmosphere",
            ].map((item) => (
              <p key={item} className="flex items-start gap-2.5 text-moss-700">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-marigold-500" />
                {item}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
