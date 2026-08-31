# Editing the website content

Everything the owner may want to change lives in this folder. You do not need
to touch any component to change a price, a photo, a phone number or a menu.

## Where things are

| What you want to change | File |
|---|---|
| Room names, prices, occupants, descriptions | `rooms.ts` |
| Admission fee | `rooms.ts` |
| Whether prices are monthly / per semester | `rooms.ts` (`period`) |
| Weekly food menu | `food.ts` |
| High tea snacks | `food.ts` |
| Facilities ("Why Manika's") | `facilities.ts` |
| Gallery photos and categories | `gallery.ts` |
| Phone, WhatsApp, email, social links | `hostel.ts` |
| Address, nearby colleges, map | `hostel.ts` |
| Hostel name, tagline, About text | `hostel.ts` |
| FAQ questions | `faqs.ts` |
| Header / footer menu items | `navigation.ts` |

## Changing a price

Open `rooms.ts` and edit the number:

```ts
{
  id: "double-sharing",
  name: "Double Sharing Room",
  price: 14000,   // <- change this only
  ...
}
```

That one number drives the room card, the "rooms from" figure in the hero and
the FAQ answer. Prices are plain numbers, never pre-formatted strings, so they
cannot drift apart or be formatted two different ways.

## Adding a photograph

1. Put the file in `public/images/`, for example
   `public/images/rooms/double-01.jpg`
2. In `gallery.ts`, change that image's `src`:

```ts
// before
{ id: "room-1", src: todo("Photo of a double sharing room"), alt: "...", motif: "room" }

// after
{ id: "room-1", src: "/images/rooms/double-01.jpg", alt: "...", motif: "room" }
```

3. Check the `alt` text describes the actual photo — it is what screen-reader
   users and search engines read.

Until a real photo is set, the site draws an illustrated stand-in in the right
shape, so the layout never looks broken.

## Things marked "to be confirmed"

Anything wrapped in `todo(...)` is information nobody has supplied yet. It shows
on the site as a small dotted chip rather than being invented or left blank.

To find everything still outstanding:

```bash
grep -rn "todo(" src/content
```

To fill one in, replace the whole `todo(...)` call with the real value:

```ts
// before
phone: todo("Phone number", "The number residents and parents should call."),

// after
phone: "+977 98XXXXXXXX",
```

The chip disappears and, for contact details, the matching button starts
working — the Call, WhatsApp and email buttons only become real links once
their value is confirmed.

## What is deliberately NOT claimed

`facilities.ts` lists only what the owner confirmed. It does not claim 24/7
security, CCTV, security guards, biometric access, laundry, hot water or backup
power. Please do not add any of these until they are true — a hostel claim that
turns out to be wrong is the fastest way to lose a family's trust.

The weekly menu names dishes on four days only. Every other day says
"home-style meals", which is honest, rather than inventing a dish to fill the
grid.
