# Instructions for AI assistants editing Roasted Coffee

Read `README.md` and the completed `CONTENT.md` before editing. Edit
`index.html` and `assets/css/theme.css` directly. Do not add a build step,
framework, templating system, runtime JavaScript, remote font, tracking script
or third-party embed unless the owner explicitly asks.

## Keep in sync

Some content appears in more than one place. When you change it, change every
copy in the same edit:

- Café name: `<title>`, both `.wordmark` links, `#visit` address, footer.
- Signature drinks: names and prices in `#signature` and in `#menu`.
- Currency: every `<dd>`, every `.price`, the menu note.
- Phone: visible text and every `tel:` `href`.
- Email: visible text and every `mailto:` `href` (encode spaces in subjects as `%20`).
- Section `id`s: header nav, footer nav and any in-page links.
- Meta description and hero text: same neighborhood and offer.

## Preserve

- One `<h1>`, then `<h2>` per section and `<h3>` inside sections. Do not skip levels.
- The skip link as the first focusable element, `<main id="main">`, `<header>`, `<nav aria-label>` and `<footer>`.
- `aria-labelledby` on each section pointing to its heading `id`.
- Menu items as `<dt>` name + `<dd>` price pairs inside `.menu-list`.
- Descriptive `alt` text and correct `width`/`height` on every image.
- Visible focus outlines and at least 4.5:1 text contrast.
- The Epic CSS license file next to `epic.css`.

## Styling

Use the utilities already in `assets/css/epic.css` first (grid, flex, gap,
margin and padding classes). Put theme-only rules in `theme.css` and change
colors through the tokens at its top, not by hard-coding colors in rules. Do
not edit `epic.css` by hand. Rebuild it with Sass only when a needed utility is
missing (see `README.md`).

## Honesty

Do not invent reviews, awards, certifications, sourcing claims or allergen
guarantees. Keep or replace the fictional notices until the owner confirms the
details are real. `theme.json` is catalog metadata; do not put business details
in it.

## Check before finishing

Open `index.html` from disk at 320px, 768px and 1440px widths. Confirm that no
content overflows horizontally, all images load, every link and anchor works,
and Tab moves through the page with a visible focus outline.
