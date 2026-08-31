import type { GalleryImage, Maybe } from "@/content";
import { isPlaceholder } from "@/content";

/**
 * Illustrated stand-ins.
 *
 * The owner's photographs do not exist yet, and stock photography of somebody
 * else's hostel would be a lie. These drawings hold the exact shape the real
 * photo will occupy, in the site's own palette, so the layout is already
 * correct and the page does not look broken while it waits.
 *
 * Swapping in a real photo means setting `src` in content/gallery.ts. Nothing
 * else changes.
 */
type Motif = GalleryImage["motif"];

function MotifArt({ motif }: { motif: Motif }) {
  const shared = {
    viewBox: "0 0 400 300",
    className: "h-full w-full",
    preserveAspectRatio: "xMidYMid slice",
  } as const;

  switch (motif) {
    case "room":
      return (
        <svg {...shared} aria-hidden>
          <rect width="400" height="300" fill="var(--color-paper-200)" />
          <rect x="248" y="46" width="104" height="96" rx="6" fill="var(--color-marigold-100)" />
          <rect x="248" y="46" width="104" height="96" rx="6" fill="none" stroke="var(--color-moss-300)" strokeWidth="3" />
          <line x1="300" y1="46" x2="300" y2="142" stroke="var(--color-moss-300)" strokeWidth="3" />
          <circle cx="326" cy="74" r="13" fill="var(--color-marigold-400)" />
          <rect x="40" y="170" width="240" height="72" rx="10" fill="var(--color-moss-700)" />
          <rect x="40" y="150" width="70" height="92" rx="10" fill="var(--color-moss-800)" />
          <rect x="122" y="158" width="78" height="34" rx="9" fill="var(--color-paper-100)" />
          <rect x="40" y="196" width="240" height="14" fill="var(--color-marigold-500)" opacity="0.85" />
          <rect x="308" y="196" width="52" height="46" rx="6" fill="var(--color-moss-600)" />
          <circle cx="334" cy="176" r="15" fill="var(--color-marigold-300)" />
        </svg>
      );
    case "food":
      return (
        <svg {...shared} aria-hidden>
          <rect width="400" height="300" fill="var(--color-moss-800)" />
          <circle cx="200" cy="150" r="98" fill="var(--color-paper-100)" />
          <circle cx="200" cy="150" r="98" fill="none" stroke="var(--color-paper-300)" strokeWidth="4" />
          <circle cx="200" cy="176" r="42" fill="var(--color-marigold-300)" />
          <circle cx="152" cy="108" r="26" fill="var(--color-moss-400)" />
          <circle cx="248" cy="108" r="26" fill="var(--color-marigold-500)" />
          <circle cx="200" cy="176" r="20" fill="var(--color-marigold-500)" />
          <circle cx="60" cy="60" r="16" fill="var(--color-marigold-400)" opacity="0.5" />
          <circle cx="344" cy="238" r="20" fill="var(--color-moss-600)" opacity="0.6" />
        </svg>
      );
    case "dining":
      return (
        <svg {...shared} aria-hidden>
          <rect width="400" height="300" fill="var(--color-paper-300)" />
          <rect x="52" y="96" width="296" height="108" rx="14" fill="var(--color-moss-700)" />
          <circle cx="124" cy="150" r="27" fill="var(--color-paper-100)" />
          <circle cx="200" cy="150" r="27" fill="var(--color-paper-100)" />
          <circle cx="276" cy="150" r="27" fill="var(--color-paper-100)" />
          <circle cx="124" cy="150" r="11" fill="var(--color-marigold-300)" />
          <circle cx="200" cy="150" r="11" fill="var(--color-marigold-400)" />
          <circle cx="276" cy="150" r="11" fill="var(--color-marigold-300)" />
          <rect x="86" y="56" width="44" height="26" rx="8" fill="var(--color-moss-500)" />
          <rect x="270" y="56" width="44" height="26" rx="8" fill="var(--color-moss-500)" />
          <rect x="86" y="218" width="44" height="26" rx="8" fill="var(--color-moss-500)" />
          <rect x="270" y="218" width="44" height="26" rx="8" fill="var(--color-moss-500)" />
        </svg>
      );
    case "washroom":
      return (
        <svg {...shared} aria-hidden>
          <rect width="400" height="300" fill="var(--color-moss-100)" />
          <g stroke="var(--color-paper-100)" strokeWidth="3">
            <line x1="0" y1="75" x2="400" y2="75" />
            <line x1="0" y1="150" x2="400" y2="150" />
            <line x1="0" y1="225" x2="400" y2="225" />
            <line x1="100" y1="0" x2="100" y2="300" />
            <line x1="200" y1="0" x2="200" y2="300" />
            <line x1="300" y1="0" x2="300" y2="300" />
          </g>
          <rect x="168" y="52" width="64" height="16" rx="8" fill="var(--color-moss-600)" />
          <rect x="194" y="68" width="12" height="34" fill="var(--color-moss-600)" />
          <circle cx="200" cy="140" r="9" fill="var(--color-marigold-500)" />
          <circle cx="176" cy="176" r="7" fill="var(--color-marigold-400)" />
          <circle cx="224" cy="184" r="6" fill="var(--color-marigold-400)" />
          <rect x="130" y="216" width="140" height="46" rx="16" fill="var(--color-paper-50)" stroke="var(--color-moss-300)" strokeWidth="3" />
        </svg>
      );
    case "common":
      return (
        <svg {...shared} aria-hidden>
          <rect width="400" height="300" fill="var(--color-paper-200)" />
          <rect x="56" y="150" width="196" height="70" rx="16" fill="var(--color-moss-700)" />
          <rect x="56" y="122" width="196" height="42" rx="14" fill="var(--color-moss-600)" />
          <rect x="92" y="132" width="52" height="30" rx="8" fill="var(--color-marigold-300)" />
          <rect x="164" y="132" width="52" height="30" rx="8" fill="var(--color-paper-100)" />
          <path d="M312 220c-26 0-40-30-40-58s18-46 40-46 40 18 40 46-14 58-40 58z" fill="var(--color-moss-500)" />
          <rect x="304" y="214" width="18" height="34" rx="4" fill="var(--color-moss-800)" />
          <circle cx="312" cy="88" r="12" fill="var(--color-marigold-400)" />
        </svg>
      );
    case "exterior":
      return (
        <svg {...shared} aria-hidden>
          <rect width="400" height="300" fill="var(--color-moss-200)" />
          <circle cx="330" cy="62" r="30" fill="var(--color-marigold-300)" />
          <path d="M76 118 200 44l124 74v148H76z" fill="var(--color-paper-100)" />
          <path d="M64 122 200 34l136 88" fill="none" stroke="var(--color-moss-700)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="112" y="150" width="46" height="46" rx="5" fill="var(--color-marigold-200)" stroke="var(--color-moss-600)" strokeWidth="3" />
          <rect x="242" y="150" width="46" height="46" rx="5" fill="var(--color-marigold-200)" stroke="var(--color-moss-600)" strokeWidth="3" />
          <rect x="172" y="196" width="56" height="70" rx="6" fill="var(--color-moss-700)" />
          <circle cx="216" cy="232" r="5" fill="var(--color-marigold-400)" />
        </svg>
      );
  }
}

/**
 * Renders the owner's photograph when `src` is set, and the illustrated
 * stand-in until then.
 */
export function Media({
  src,
  alt,
  motif,
  className,
  loading = "lazy",
}: {
  src: Maybe<string>;
  alt: string;
  motif: Motif;
  className?: string;
  loading?: "lazy" | "eager";
}) {
  const wrapper = `relative overflow-hidden bg-paper-200 ${className ?? ""}`;

  if (isPlaceholder(src)) {
    return (
      <div className={wrapper} role="img" aria-label={`${alt} — photograph to be provided`}>
        <MotifArt motif={motif} />
        <span className="absolute bottom-2 left-2 rounded-md border border-dashed border-moss-500/50 bg-paper-50/90 px-2 py-0.5 text-[11px] font-medium text-moss-600">
          Photo to be added
        </span>
      </div>
    );
  }

  return (
    <div className={wrapper}>
      <img src={src} alt={alt} loading={loading} decoding="async" className="h-full w-full object-cover" />
    </div>
  );
}
