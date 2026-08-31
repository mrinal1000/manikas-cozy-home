import { ButtonLink } from "@/components/Button";
import { Media } from "@/components/Media";
import { FOOD, HOSTEL, PRICING, formatPrice, todo } from "@/content";

/**
 * The hero.
 *
 * The thesis is that this is a HOME, so the page opens on the warm ground with
 * a plain welcome rather than a stock photograph of a building. The one piece
 * of hard information sitting under it is the thing a student actually wants
 * first: what the cheapest room costs.
 */
const HIGHLIGHTS = [
  "Comfortable accommodation",
  "High-quality food",
  "Good Wi-Fi",
  "Clean washrooms",
  "Hygienic environment",
  "Safe and welcoming",
];

export function Hero() {
  const cheapest = PRICING.rooms.reduce((low, room) => (room.price < low.price ? room : low));
  const chickenDays = FOOD.weeklyMenu.filter((d) => d.specials.includes("Chicken")).length;

  return (
    <section id="home" aria-labelledby="hero-heading" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* A soft marigold wash behind the type — warmth without a gradient banner. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] size-[36rem] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-marigold-200), transparent 70%)" }}
      />

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="rise">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-moss-100 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-moss-700">
              <span aria-hidden className="size-1.5 rounded-full bg-marigold-500" />
              Hostel accommodation
            </p>

            <h1 id="hero-heading" className="text-[2.6rem] font-semibold leading-[1.05] text-moss-900 sm:text-6xl lg:text-[4.25rem]">
              Welcome to{" "}
              <span className="relative whitespace-nowrap">
                Manika&rsquo;s
                <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-3 w-full text-marigold-400">
                  <path d="M2 8c40-6 90-7 196-3" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>{" "}
              Cozy Home
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-moss-600 md:text-xl">
              {HOSTEL.tagline}
            </p>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm font-medium text-moss-700">
                  <span aria-hidden className="size-1.5 rounded-full bg-marigold-500" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="#rooms" size="lg">
                View rooms
              </ButtonLink>
              <ButtonLink href="#contact" size="lg" variant="secondary">
                Enquire now
              </ButtonLink>
            </div>
          </div>

          {/* The picture side. Two overlapping cards carrying real facts, so the
              space earns itself even before the owner's photographs arrive. */}
          <div className="rise relative" style={{ animationDelay: "120ms" }}>
            <Media
              src={todo("Hero photo of the hostel")}
              alt="Manika's Cozy Home"
              motif="exterior"
              loading="eager"
              className="aspect-[4/3] rounded-[1.75rem] shadow-xl ring-1 ring-paper-300"
            />

            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-moss-900 px-6 py-5 text-paper-100 shadow-xl sm:-left-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-marigold-300">
                Rooms from
              </p>
              <p className="mt-1 font-display text-3xl font-semibold">{formatPrice(cheapest.price)}</p>
            </div>

            <div className="absolute -top-5 -right-2 hidden rounded-2xl bg-paper-50 px-5 py-4 shadow-lg ring-1 ring-paper-300 sm:block">
              <p className="font-display text-2xl font-semibold text-moss-900">{chickenDays}×</p>
              <p className="text-xs font-medium text-moss-600">chicken days a week</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
