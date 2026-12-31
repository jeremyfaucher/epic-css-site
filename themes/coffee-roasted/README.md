# Roasted Coffee 1.0.0

**Edit by hand or with AI. Deploy anywhere. No build required to get started.**

Roasted Coffee is a one-page website for an independent coffee shop, built on
Epic CSS 1.0.1. Open `index.html` directly in a browser or upload `index.html`
and `assets/` to any static host. There is no JavaScript, remote font, package
or build step. The café, address, phone, email and prices are fictional.

## What's in the folder

| File | Purpose | Published? |
| --- | --- | --- |
| `index.html` | The website. All content lives here. | Yes |
| `assets/css/epic.css` | Compiled Epic CSS 1.0.1 utilities | Yes |
| `assets/css/theme.css` | Brand tokens and theme-only styles | Yes |
| `assets/css/epic-css.LICENSE.txt` | Epic CSS ISC license notice; keep with `epic.css` | Yes |
| `assets/images/` | Five local photos | Yes |
| `CONTENT.md` | Fill-in brief for your café's details | No |
| `AGENTS.md` | Rules for AI assistants editing the theme | No |
| `IMAGE-SOURCES.md` | Photo provenance and replacement record | No |
| `theme.json` | Epic CSS catalog metadata (see below) | No |
| `theme.scss`, `epicConfig.js` | Optional Sass rebuild and Epic Light config | No |

## Customize in three levels

1. **Content.** Fill in [CONTENT.md](CONTENT.md), then edit `index.html`.
   Each section starts with an HTML comment naming its purpose.
2. **Design.** Change the brand tokens in `assets/css/theme.css` and use the
   utility classes already in `epic.css`. No Sass required.
3. **Development.** Rebuild `epic.css` with Sass only when you need classes
   that are not in the compiled file (see "Optional Sass rebuild").

## Brand tokens

Edit the first block of `assets/css/theme.css`. The Epic CSS roles underneath
read from these, so buttons, links and hover states follow automatically.

| Token | Default | Controls | Epic CSS role it feeds |
| --- | --- | --- | --- |
| `--paper` | `#f5eee2` | Page background | `--clr-body-bg` |
| `--ink` | `#2e2119` | Body text, secondary buttons | `--clr-body`, `--clr-secondary` |
| `--accent` | `#3e4e36` | Primary buttons, labels, prices, nav hover | `--btn-primary-bg`, `--clr-primary` |
| `--on-accent` | `#fffaf1` | Text on primary buttons | `--clr-white` |
| `--soft` | `#e4e8d9` | Hero, story and footer bands | — |
| `--crema` | `#ecdfcb` | Menu band and seasonal card | — |
| `--line` | `#aa9683` | Menu rules and borders | — |
| `--focus` | `#8a421e` | Keyboard focus outline | — |

After changing colors, check that text on every background keeps at least
4.5:1 contrast and that the focus outline is visible. Update
`<meta name="theme-color">` in `index.html` to match `--paper`.

Typography uses Georgia for headings and the system sans-serif for text, so no
font files are downloaded. To use a self-hosted font, add the files under
`assets/fonts/` with an `@font-face` rule in `theme.css`.

## Menus, prices and seasonal offerings

- **Signature drinks** (`#signature`): three featured drinks with a price in
  `<span class="price">`. The same drinks also appear in the menu; keep names
  and prices identical in both places.
- **Menu** (`#menu`): each category is a `<section>` with an `<h3>` and a
  `<dl class="menu-list">`. Each item is a `<dt>` name followed by a `<dd>`
  price. Add or remove pairs freely; keep every `<dt>` paired with one `<dd>`.
  Add a category by copying a whole `<section>` and giving its heading a new
  unique `id`. The grid shows one, two or three columns depending on width.
- **Currency**: prices are plain text. Change the symbol in every `<dd>` and
  `.price`, and update the "Sample prices in USD" note.
- **Pastries and seasonal** (`#seasonal`): the pastry list uses the same
  name/price pairs. The `.seasonal-card` holds the limited-time offer: update
  the eyebrow (season and end date), heading and description each season, or
  delete the card when there is no seasonal item.
- Add allergen or dietary notes as plain text near the item. Do not claim
  "allergen-free" unless your kitchen can guarantee it.

## Navigation, contact and calls to action

- Navigation links point to section `id`s (`#signature`, `#menu`, `#story`,
  `#visit`). If you rename, add or remove a section, update the header and
  footer links to match. Each `id` must be unique.
- The phone number appears as visible text and in `tel:` links (the address
  section and "Call to order" button). Use the international format in
  `href`, for example `tel:+12535550134`.
- The email appears as visible text and in `mailto:` links; the "Email an
  order" link also has a URL-encoded subject (`%20` for spaces).
- If you take online orders, replace the "Email an order" `href` with your
  ordering page URL and change the label to say where it goes.
- Remove the "fictional café" sentence in `#visit` and the footer only after
  all details are real.

## Replacing photos

Keep photos local in `assets/images/` and use files you have the rights to use.
For each replacement, update `src`, `alt` (describe what is shown),
`width`/`height` (the file's real pixel size) and any caption. The hero image
loads immediately; all other photos use `loading="lazy"`. Export JPEGs around
1000–1600 px on the long edge at quality 70–80. Record sources and licenses
in `IMAGE-SOURCES.md`.

## Theme metadata vs. your business

`theme.json` describes this theme in the Epic CSS catalog (its id, version,
demo and download URLs). It is not read by the website and should not hold your
café's details. You can delete it from your deployment or leave it unpublished.

## Optional Sass rebuild

Content, color and photo changes do not need Sass. Rebuild only to generate
utilities that are missing from `epic.css`, to change Sass settings in
`theme.scss`, or to update the Epic CSS version:

```sh
npm install --no-save epic-css@1.0.1 sass@1.70.0
npx sass --load-path=node_modules --style=compressed --no-source-map theme.scss assets/css/epic.css
```

The download ships the full utilities so no-build edits always have classes to
use. To try Epic Light filtering, use a separate scratch folder containing only
your final HTML, the supplied `epicConfig.js` and a compiled `pre-light.css`,
then run the installed `epic-light.js` by absolute path. Test the filtered file
on every page before adopting it.

## License

The theme and its included images are available under the [ISC license](assets/LICENSE.txt).
Keep the bundled [Epic CSS ISC notice](assets/css/epic-css.LICENSE.txt) next
to `epic.css` whenever you redistribute it. Photo provenance is in
[IMAGE-SOURCES.md](IMAGE-SOURCES.md).
