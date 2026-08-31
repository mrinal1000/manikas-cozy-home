import { Bus, GraduationCap, MapPin, Navigation } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { EnquiryActions } from "@/components/EnquiryActions";
import { Editable, EditableList } from "@/components/Placeholder";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { HOSTEL, isPlaceholder } from "@/content";

/**
 * Location.
 *
 * Nothing about where the hostel is has been supplied, and a hostel address is
 * not something to guess at. Every field renders as a visible placeholder until
 * content/hostel.ts is filled in; the layout is already built around real
 * content, so nothing needs redesigning when it arrives.
 */
export function Location() {
  const { location } = HOSTEL;
  const mapsUrl = location.mapsUrl;

  return (
    <Section
      id="location"
      eyebrow="Location"
      title="Where you will be living"
      lede="Close to where you study, and easy to reach."
      tone="sunken"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        <Reveal>
          <div className="space-y-7 rounded-[var(--radius-card)] bg-surface-raised p-7 shadow-sm ring-1 ring-paper-300 md:p-9">
            <Detail icon={<MapPin aria-hidden className="size-5" strokeWidth={1.75} />} title="Address">
              <p className="text-moss-700">
                <Editable value={location.address} />
              </p>
              <p className="mt-2 text-moss-700">
                <Editable value={location.city} />
              </p>
            </Detail>

            <Detail icon={<GraduationCap aria-hidden className="size-5" strokeWidth={1.75} />} title="Nearby colleges">
              <EditableList value={location.nearbyInstitutions} />
            </Detail>

            <Detail icon={<Navigation aria-hidden className="size-5" strokeWidth={1.75} />} title="Landmarks">
              <EditableList value={location.landmarks} />
            </Detail>

            <Detail icon={<Bus aria-hidden className="size-5" strokeWidth={1.75} />} title="Getting here">
              <EditableList value={location.transport} />
            </Detail>

            {typeof mapsUrl === "string" ? (
              <ButtonLink href={mapsUrl} target="_blank" rel="noopener noreferrer">
                <Navigation aria-hidden className="size-4" strokeWidth={2} />
                Get directions
              </ButtonLink>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-moss-400/70 px-5 py-2.5 text-sm font-semibold text-moss-500">
                Get directions
                <Editable value={mapsUrl} />
              </span>
            )}
          </div>
        </Reveal>

        <Reveal delay={120}>
          {isPlaceholder(location.mapEmbedUrl) ? (
            <div className="flex h-full min-h-80 flex-col items-center justify-center rounded-[var(--radius-card)] border border-dashed border-moss-300 bg-moss-50 p-8 text-center">
              <MapPin aria-hidden className="size-9 text-moss-400" strokeWidth={1.5} />
              <p className="mt-4 font-display text-xl font-semibold text-moss-800">Map goes here</p>
              <p className="mt-2 max-w-xs text-sm text-moss-600">
                Paste the Google Maps embed link into{" "}
                <code className="rounded bg-moss-100 px-1.5 py-0.5 text-[0.85em]">
                  content/hostel.ts
                </code>{" "}
                and the live map replaces this panel.
              </p>
            </div>
          ) : (
            <iframe
              title="Map showing the location of Manika's Cozy Home"
              src={location.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-80 w-full rounded-[var(--radius-card)] ring-1 ring-paper-300"
            />
          )}
        </Reveal>
      </div>
    </Section>
  );
}

function Detail({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-marigold-100 text-marigold-700">
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="font-display text-lg font-semibold text-moss-900">{title}</h3>
        <div className="mt-1.5">{children}</div>
      </div>
    </div>
  );
}

/**
 * Contact / enquiry.
 *
 * There is no booking form, because there is no backend to receive one and a
 * form that silently discards an enquiry is worse than no form at all. Every
 * route here opens a real conversation instead.
 */
export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Enquire"
      title="Come and see the place"
      lede="Tell us which room you are interested in and when you would like to move in. The quickest answer comes by phone or WhatsApp."
      tone="dark"
      align="center"
    >
      <Reveal>
        <div className="mx-auto max-w-2xl rounded-[var(--radius-card)] bg-moss-800 p-8 ring-1 ring-moss-700 md:p-10">
          <EnquiryActions variant="dark" className="justify-center" />

          <p className="mt-8 border-t border-moss-700 pt-6 text-sm leading-relaxed text-moss-300">
            Visits are welcome — seeing the rooms, the kitchen and the washrooms in person tells you
            more than any website can.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
