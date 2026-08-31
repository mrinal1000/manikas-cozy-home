import { Mail, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "./Button";
import { Editable } from "./Placeholder";
import { emailLink, ENQUIRY_MESSAGE, HOSTEL, telLink, whatsappLink } from "@/content";

/**
 * The enquiry actions, in one place.
 *
 * This site has no booking system and does not pretend to: every path ends in
 * a real conversation with a real person. Each action links out only when its
 * contact detail is confirmed — an unconfirmed one renders as a visible chip
 * rather than a button that goes nowhere.
 */
export function EnquiryActions({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const tel = telLink();
  const wa = whatsappLink(ENQUIRY_MESSAGE);
  const mail = emailLink("Room enquiry — Manika's Cozy Home");
  const buttonVariant = variant === "dark" ? "onDark" : "secondary";

  return (
    <div className={`flex flex-wrap gap-3 ${className ?? ""}`}>
      {tel ? (
        <ButtonLink href={tel} variant="primary">
          <Phone aria-hidden className="size-4" strokeWidth={2} />
          Call now
        </ButtonLink>
      ) : (
        <PendingAction label="Call now" value={HOSTEL.contact.phone} />
      )}

      {wa ? (
        <ButtonLink href={wa} variant={buttonVariant} target="_blank" rel="noopener noreferrer">
          <MessageCircle aria-hidden className="size-4" strokeWidth={2} />
          WhatsApp
        </ButtonLink>
      ) : (
        <PendingAction label="WhatsApp" value={HOSTEL.contact.whatsappNumber} />
      )}

      {mail ? (
        <ButtonLink href={mail} variant={buttonVariant}>
          <Mail aria-hidden className="size-4" strokeWidth={2} />
          Send email
        </ButtonLink>
      ) : (
        <PendingAction label="Send email" value={HOSTEL.contact.email} />
      )}
    </div>
  );
}

/** An action that cannot work yet, shown honestly rather than hidden. */
function PendingAction({
  label,
  value,
}: {
  label: string;
  value: Parameters<typeof Editable>[0]["value"];
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-moss-400/70 px-5 py-2.5 text-sm font-semibold text-moss-500">
      {label}
      <Editable value={value} />
    </span>
  );
}
