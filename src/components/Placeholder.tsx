import type { Maybe } from "@/content";
import { isPlaceholder } from "@/content";

/**
 * Renders content that may not exist yet.
 *
 * A gap is shown as a visible dotted chip naming what goes there, so a missing
 * phone number reads as "to be confirmed" rather than as blank space that
 * looks like a bug — and so nobody mistakes an invented value for a real one.
 */
export function Editable({
  value,
  className,
}: {
  value: Maybe<string>;
  className?: string;
}) {
  if (!isPlaceholder(value)) return <span className={className}>{value}</span>;

  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-md border border-dashed border-moss-400/60",
        "bg-moss-50/70 px-2 py-0.5 text-[0.8em] font-medium text-moss-600",
        className ?? "",
      ].join(" ")}
      title={value.note ? `${value.label} — ${value.note}` : value.label}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-marigold-500" />
      {value.label}
      <span className="sr-only"> — to be confirmed by the owner</span>
    </span>
  );
}

/** Renders a list that may not be confirmed yet. */
export function EditableList({ value }: { value: Maybe<string[]> }) {
  if (isPlaceholder(value)) return <Editable value={value} />;
  return (
    <ul className="space-y-1.5">
      {value.map((item) => (
        <li key={item} className="flex gap-2 text-moss-700">
          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-marigold-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
