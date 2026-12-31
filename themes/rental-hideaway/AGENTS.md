# Instructions for AI assistants editing The Hideaway

Read `README.md` and the completed `CONTENT.md` before editing. Edit
`index.html` and `assets/css/theme.css` directly. Do not add a build step,
framework, templating system, runtime JavaScript, remote font, tracking script,
booking engine, payment form or third-party embed unless the owner explicitly
asks.

## Keep in sync

Some content appears in more than one place. When you change it, change every
copy in the same edit:

- Property name: `<title>`, both `.wordmark` links, FAQ and demo notice.
- Capacity (guests, bedrooms, beds, bathrooms): `#stay` facts, intro
  paragraph, meta description and first house rule.
- Accessibility (steps, step-free access): intro, `#guide` access row, FAQ.
- Pets, smoking and party rules: house rules and FAQ.
- Rates, fees and currency: the rates table, caption and fee note.
- Host email: `#reserve` button and footer link (visible text and `mailto:`).
- Section `id`s: header nav, footer nav and every in-page link.

## Reservation links

- Only use URLs the owner provides. Never guess or invent listing URLs.
- Delete the whole `<li>` for any channel the owner doesn't use; never leave an
  `example.com` link live.
- Keep `data-channel` on each link so owners can find them.
- Do not add text suggesting real-time availability, instant booking,
  verified reviews, ratings or guaranteed prices.

## Preserve

- One `<h1>`, then `<h2>` per section and `<h3>` inside sections. Do not skip levels.
- The skip link as the first focusable element, `<main id="main">`, `<header>`, `<nav aria-label>` and `<footer>`.
- `aria-labelledby` on each section pointing to its heading `id`.
- The rates `<table>` with `<caption>`, `<th scope="col">` and `<th scope="row">`.
- FAQ as native `<details>`/`<summary>`.
- Gallery as a list of `<figure>` elements with captions.
- Descriptive `alt` text and correct `width`/`height` on every image.
- Visible focus outlines and at least 4.5:1 text contrast on light and dark sections.
- The Epic CSS license file next to `epic.css`.

## Styling

Use the utilities already in `assets/css/epic.css` first. Put theme-only rules
in `theme.css` and change colors through the tokens at its top. Do not edit
`epic.css` by hand; rebuild it with Sass only when a needed utility is missing
(see `README.md`).

## Honesty and privacy

Do not invent reviews, awards, availability or amenities. Keep or replace the
demo notice until the owner confirms all details and links are real. Do not
publish the exact address or door codes. `theme.json` is catalog metadata; do not
put property details in it.

## Check before finishing

Open `index.html` from disk at 320px, 768px and 1440px widths. Confirm that no
content overflows horizontally (the rates table may scroll inside its box), all
images load, every reservation link opens the intended destination, and Tab moves
through the page with a visible focus outline.
