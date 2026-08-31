import { useState } from "react";
import { Media } from "@/components/Media";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { GALLERY } from "@/content";

/**
 * Gallery, grouped by category with a filter.
 *
 * Categories and images come from content/gallery.ts. Adding a photograph is
 * one line there; the grid picks it up with no change here. Until a real photo
 * is set, each tile draws its illustrated stand-in, so the layout is already
 * final and swapping in photography changes nothing structural.
 */
export function Gallery() {
  const [active, setActive] = useState<string>("all");

  const categories = GALLERY;
  const visible = active === "all" ? categories : categories.filter((c) => c.id === active);
  const totalPhotos = categories.reduce((sum, c) => sum + c.images.length, 0);

  return (
    <Section
      id="gallery"
      eyebrow="Gallery"
      title="Have a look around"
      lede="Rooms, food, dining, washrooms, common areas and the building itself."
      tone="sunken"
    >
      <div role="group" aria-label="Filter gallery by category" className="mb-10 flex flex-wrap gap-2.5">
        <FilterChip label={`All (${totalPhotos})`} active={active === "all"} onClick={() => setActive("all")} />
        {categories.map((category) => (
          <FilterChip
            key={category.id}
            label={`${category.title} (${category.images.length})`}
            active={active === category.id}
            onClick={() => setActive(category.id)}
          />
        ))}
      </div>

      <div className="space-y-14">
        {visible.map((category) => (
          <div key={category.id}>
            <div className="mb-5">
              <h3 className="font-display text-2xl font-semibold text-moss-900">{category.title}</h3>
              <p className="mt-1.5 text-moss-600">{category.description}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {category.images.map((image, index) => (
                <Reveal key={image.id} delay={index * 70}>
                  <Media
                    src={image.src}
                    alt={image.alt}
                    motif={image.motif}
                    className="aspect-[4/3] rounded-2xl shadow-sm ring-1 ring-paper-300"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
        active
          ? "bg-moss-900 text-paper-100"
          : "bg-surface-raised text-moss-700 ring-1 ring-paper-300 hover:bg-moss-50"
      }`}
    >
      {label}
    </button>
  );
}
