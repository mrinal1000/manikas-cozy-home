import { Facebook, Instagram, Mail, MapPin, MessageCircle, Music2, Phone } from "lucide-react";
import { Editable } from "@/components/Placeholder";
import { FOOTER_LINKS, HOSTEL, isPlaceholder } from "@/content";

/**
 * Footer. Contact details and social links come from content/hostel.ts, so the
 * footer and the contact section can never show different numbers.
 */
export function Footer() {
  const { contact, location } = HOSTEL;
  const year = new Date().getFullYear();

  const socials = [
    { key: "facebook", label: "Facebook", value: contact.social.facebook, Icon: Facebook },
    { key: "instagram", label: "Instagram", value: contact.social.instagram, Icon: Instagram },
    { key: "tiktok", label: "TikTok", value: contact.social.tiktok, Icon: Music2 },
  ] as const;

  return (
    <footer className="bg-moss-950 text-paper-100">
      <div className="container-page py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          <div className="md:col-span-1">
            <h2 className="font-display text-2xl font-semibold">{HOSTEL.name}</h2>
            <p className="mt-4 max-w-xs leading-relaxed text-moss-300">
              A clean, comfortable, hygienic and safe home away from home.
            </p>

            <ul className="mt-7 flex gap-3">
              {socials.map(({ key, label, value, Icon }) =>
                typeof value === "string" ? (
                  <li key={key}>
                    <a
                      href={value}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid size-11 place-items-center rounded-full bg-moss-800 text-paper-100 transition-colors hover:bg-marigold-500 hover:text-moss-900"
                    >
                      <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                    </a>
                  </li>
                ) : (
                  <li
                    key={key}
                    title={`${label} link to be provided`}
                    className="grid size-11 place-items-center rounded-full border border-dashed border-moss-600 text-moss-500"
                  >
                    <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                    <span className="sr-only">{label} link to be confirmed</span>
                  </li>
                ),
              )}
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-marigold-300">
              Explore
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-moss-200 transition-colors hover:text-marigold-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-marigold-300">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-4 text-moss-200">
              <ContactRow Icon={MapPin} value={location.address} />
              <ContactRow Icon={Phone} value={contact.phone} href={(v) => `tel:${v.replace(/[^\d+]/g, "")}`} />
              <ContactRow Icon={MessageCircle} value={contact.whatsappNumber} href={(v) => `https://wa.me/${v}`} />
              <ContactRow Icon={Mail} value={contact.email} href={(v) => `mailto:${v}`} />
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-moss-800 pt-7 text-sm text-moss-400">
          <p>
            &copy; {year} {HOSTEL.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function ContactRow({
  Icon,
  value,
  href,
}: {
  Icon: typeof Phone;
  value: Parameters<typeof Editable>[0]["value"];
  href?: (value: string) => string;
}) {
  return (
    <li className="flex items-start gap-3">
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-moss-400" strokeWidth={1.75} />
      {isPlaceholder(value) || !href ? (
        <Editable value={value} />
      ) : (
        <a href={href(value)} className="transition-colors hover:text-marigold-300">
          {value}
        </a>
      )}
    </li>
  );
}
