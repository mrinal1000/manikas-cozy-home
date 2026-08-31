# Manika's Cozy Home

A front-end-only website for a home-style hostel. Static, no backend, no
database, no accounts, no payments.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # static site -> dist/
npm run preview  # serve the built site locally
```

`dist/` is plain HTML, CSS and JS. It needs no server, no environment
variables and no database — drop it on Netlify, Vercel, GitHub Pages, Cloudflare
Pages or any web host.

## Project structure

```
src/
├── content/       ← ALL editable content. Start here. See content/README.md
│   ├── types.ts       the shape of every piece of content (the future API contract)
│   ├── hostel.ts      name, tagline, contact details, location
│   ├── rooms.ts       room types, prices, admission fee
│   ├── food.ts        weekly menu, high tea snacks
│   ├── facilities.ts  the six confirmed facilities
│   ├── gallery.ts     photo categories and images
│   ├── faqs.ts        FAQ, generated from rooms.ts + food.ts
│   ├── navigation.ts  header and footer menus
│   └── index.ts       one import for everything
│
├── components/    ← reusable pieces used by more than one section
│   ├── Button.tsx      button and link-as-button
│   ├── Section.tsx     section shell: heading, spacing, tone
│   ├── Media.tsx       photo, or an illustrated stand-in until one exists
│   ├── Placeholder.tsx renders "to be confirmed" content honestly
│   ├── EnquiryActions.tsx  call / WhatsApp / email
│   ├── Reveal.tsx      the entrance animation
│   └── Icon.tsx        icon lookup by name
│
├── sections/      ← one file per part of the page
│   ├── Header.tsx      sticky nav + mobile menu
│   ├── Hero.tsx
│   ├── Rooms.tsx       rooms & pricing
│   ├── Food.tsx        weekly menu rail + high tea snacks
│   ├── Facilities.tsx  why Manika's + about
│   ├── Gallery.tsx     filterable gallery
│   ├── Contact.tsx     location + enquiry
│   ├── Faq.tsx
│   └── Footer.tsx
│
├── styles/
│   └── globals.css   design tokens: colour, type, spacing, motion
│
└── App.tsx        the page, assembled from sections

public/
└── images/        ← put the owner's photographs here
```

No component holds content of its own. Every section reads from `@/content`.
That separation is what makes the next step possible without a rewrite.

## Connecting a CMS or admin panel later

The site is built so content can move from files to an API without redesigning
anything.

**Today**

```
components  →  src/content/*.ts  (plain data)
```

**Later**

```
components  →  src/content/*     →  CMS / API / database
```

The path:

1. **The types are already the contract.** `content/types.ts` defines `Room`,
   `Food`, `GalleryImage`, `Faq` and the rest. Model the CMS collections on
   these interfaces and the shape matches on both sides from day one.

2. **Swap what is behind the barrel.** Every component imports from
   `@/content`, never from `@/content/rooms` directly. Change those modules to
   fetch from an API and return the same shapes, and no component changes.

3. **Choose how it is rendered.** For a static site, fetch at build time and
   keep deploying a static `dist/` — the fastest and cheapest option, and the
   owner still edits in a CMS. If live updates are needed, move the fetch into
   the components or migrate to a framework with server rendering; the content
   layer is unchanged either way.

4. **Admin panel.** Any headless CMS (Sanity, Strapi, Payload, Directus) gives
   the owner a login and forms for these fields. The `Placeholder` mechanism
   maps to "field not yet filled in", so the honest "to be confirmed" chips keep
   working while the owner completes their content.

Because prices are numbers, the FAQ is generated from the same data as the room
cards, and images are referenced by path, none of that migration touches layout
or styling.

## What this site does not do

Stated plainly, because the site does not pretend otherwise:

- **No booking system.** Enquiries go to phone, WhatsApp or email. There is no
  form that silently discards a message.
- **No online payments.** No card handling, no eSewa, no Khalti.
- **No availability or room-status data.** Nothing claims a room is free.
- **No accounts or admin login.**

## Outstanding content

The address, phone number, WhatsApp number, email, social links, map, all
photographs, and whether prices are monthly or per semester have not been
supplied. They render as visible "to be confirmed" chips rather than being
invented. Run this to list them:

```bash
grep -rn "todo(" src/content
```

See `src/content/README.md` for how to fill each one in.
