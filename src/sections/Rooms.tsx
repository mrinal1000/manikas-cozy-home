import { Check, Users } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Editable } from "@/components/Placeholder";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { PRICING, formatPrice, isPlaceholder } from "@/content";

/**
 * Rooms and pricing.
 *
 * Every number here comes from content/rooms.ts. Whether the price is monthly
 * or per semester has not been confirmed, so no period is claimed — the label
 * beside the price stays a visible placeholder until the owner says.
 */
export function Rooms() {
  const { rooms, admissionFee, period, notes } = PRICING;

  return (
    <Section
      id="rooms"
      eyebrow="Rooms & pricing"
      title="Three ways to live here"
      lede="Pick the room that suits how you like to live and what you want to spend. Every room has study space, storage for each resident and good Wi-Fi."
      tone="sunken"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {rooms.map((room, index) => (
          <Reveal key={room.id} delay={index * 90}>
            <article className="flex h-full flex-col rounded-[var(--radius-card)] bg-surface-raised p-7 shadow-sm ring-1 ring-paper-300 transition-shadow duration-300 hover:shadow-lg">
              <div className="flex items-center gap-2 text-moss-500">
                <Users aria-hidden className="size-4" strokeWidth={2} />
                <span className="text-xs font-bold uppercase tracking-[0.14em]">
                  {room.occupants} residents
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-moss-900">{room.name}</h3>

              <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-display text-4xl font-semibold text-moss-900">
                  {formatPrice(room.price)}
                </span>
                {isPlaceholder(period) ? (
                  <Editable value={period} />
                ) : (
                  <span className="text-sm font-medium text-moss-500">{period}</span>
                )}
              </div>

              <p className="mt-4 leading-relaxed text-moss-600">{room.description}</p>

              <ul className="mt-6 space-y-2.5 border-t border-paper-200 pt-6">
                {room.facilities.map((facility) => (
                  <li key={facility} className="flex items-start gap-2.5 text-sm text-moss-700">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-marigold-600" strokeWidth={2.5} />
                    {facility}
                  </li>
                ))}
              </ul>

              <ButtonLink
                href="#contact"
                variant={room.id === "double-sharing" ? "primary" : "secondary"}
                className="mt-7 w-full"
                aria-label={`Enquire now about the ${room.name}`}
              >
                Enquire now
              </ButtonLink>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Admission fee — a separate, one-time cost, so it gets its own row
          rather than hiding in the small print of a card. */}
      <Reveal delay={260}>
        <div className="mt-8 flex flex-col gap-5 rounded-[var(--radius-card)] bg-moss-900 p-7 text-paper-100 sm:flex-row sm:items-center sm:justify-between md:px-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-marigold-300">
              Admission fee
            </p>
            <p className="mt-2 font-display text-3xl font-semibold">{formatPrice(admissionFee)}</p>
          </div>
          <p className="max-w-md text-moss-200">
            A one-time fee paid when you join, separate from the room price.
          </p>
        </div>
      </Reveal>

      {isPlaceholder(notes) ? (
        <p className="mt-6 text-sm text-moss-500">
          Further pricing details: <Editable value={notes} />
        </p>
      ) : (
        <ul className="mt-6 space-y-1.5 text-sm text-moss-600">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}
    </Section>
  );
}
