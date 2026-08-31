import { Media } from "@/components/Media";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { FOOD, todo } from "@/content";

/**
 * Food — the strongest selling point, so it gets the strongest device.
 *
 * THE WEEK RAIL. All seven days are shown, not just the four with a confirmed
 * special. That is deliberate on two counts: a week that skips Tuesday reads as
 * broken, and showing every day makes the four highlighted ones land as the
 * events they are. Days without a confirmed dish say "home-style meals" — true,
 * and no dish is invented to fill the gap.
 *
 * The rail is driven entirely by content/food.ts. Add a dish to Tuesday and
 * Tuesday lights up on its own.
 */
export function Food() {
  return (
    <Section
      id="food"
      eyebrow="Food & dining"
      title="High-quality food, every day"
      lede="Meals are cooked fresh in the kitchen here, the way they would be at home. Four days a week there is something special on the plate."
      tone="dark"
    >
      <Reveal>
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {FOOD.weeklyMenu.map((entry) => {
            const isSpecial = entry.specials.length > 0;
            return (
              <li
                key={entry.day}
                className={`flex min-h-36 flex-col justify-between rounded-2xl p-4 transition-transform duration-300 ${
                  isSpecial
                    ? "bg-marigold-500 text-moss-900 shadow-lg lg:hover:-translate-y-1"
                    : "bg-moss-800 text-moss-300 ring-1 ring-inset ring-moss-700"
                }`}
              >
                <p
                  className={`text-xs font-bold uppercase tracking-[0.14em] ${
                    isSpecial ? "text-moss-700" : "text-moss-400"
                  }`}
                >
                  {entry.day.slice(0, 3)}
                </p>

                {isSpecial ? (
                  <p className="mt-4 font-display text-xl leading-tight font-semibold">
                    {entry.specials.join(", ")}
                  </p>
                ) : (
                  <p className="mt-4 text-sm leading-snug">Home-style meals</p>
                )}
              </li>
            );
          })}
        </ol>
      </Reveal>

      <Reveal delay={140}>
        <p className="mt-6 text-sm text-moss-300">
          Highlighted days show the dishes confirmed by the kitchen. Every other day still serves
          full home-style meals.
        </p>
      </Reveal>

      <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Media
            src={todo("Photo of a meal being served")}
            alt="A home-style meal served at Manika's Cozy Home"
            motif="food"
            className="aspect-[5/4] rounded-[1.75rem] ring-1 ring-moss-700"
          />
        </Reveal>
        <Reveal delay={120}>
          <h3 className="font-display text-2xl font-semibold text-paper-100 md:text-3xl">
            Cooked here, not brought in
          </h3>
          <p className="mt-5 leading-relaxed text-moss-200">
            Food is the thing residents notice every single day, and it is the thing families ask
            about first. Meals at Manika&rsquo;s are home-style: cooked fresh in the kitchen, served
            hot, and made to be eaten every day rather than to photograph well once.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

/**
 * High tea and snacks.
 *
 * The owner named five snacks and said there are many more. The list therefore
 * ends with an honest "and many more varieties" chip rather than a padded list
 * of invented items, and no claim is made about which day anything appears.
 */
export function Snacks() {
  return (
    <Section
      id="snacks"
      eyebrow="High tea"
      title="Delicious high tea & snacks"
      lede="Enjoy a variety of tasty high-tea snacks alongside your stay."
    >
      <Reveal>
        <ul className="flex flex-wrap gap-3">
          {FOOD.snacks.map((snack, index) => (
            <li
              key={snack}
              className="rounded-full bg-surface-raised px-6 py-3.5 font-display text-lg font-medium text-moss-900 shadow-sm ring-1 ring-paper-300 transition-transform duration-200 hover:-translate-y-0.5"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              {snack}
            </li>
          ))}
          {FOOD.snacksArePartial && (
            <li className="rounded-full bg-moss-900 px-6 py-3.5 font-display text-lg font-medium text-paper-100">
              and many more varieties
            </li>
          )}
        </ul>
      </Reveal>

      <Reveal delay={140}>
        <p className="mt-8 max-w-2xl text-moss-600">
          The selection changes through the week. Ask us what is being served if there is something
          in particular you are hoping for.
        </p>
      </Reveal>
    </Section>
  );
}
