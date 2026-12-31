# The Hideaway 1.0.0

**Edit by hand or with AI. Deploy anywhere. No build required to get started.**

The Hideaway is a one-page website for a vacation rental, cabin or small
guesthouse, built on Epic CSS 1.0.1. Open `index.html` directly in a browser or
upload `index.html` and `assets/` to any static host. There is no JavaScript,
remote font, package or build step.

The property, rates, address, email and reservation links are fictional. The
site does not check availability, take payments or store bookings; it sends
guests to the listings and inbox you already use.

## What's in the folder

| File | Purpose | Published? |
| --- | --- | --- |
| `index.html` | The website. All content lives here. | Yes |
| `assets/css/epic.css` | Compiled Epic CSS 1.0.1 utilities | Yes |
| `assets/css/theme.css` | Brand tokens and theme-only styles | Yes |
| `assets/css/epic-css.LICENSE.txt` | Epic CSS ISC license notice; keep with `epic.css` | Yes |
| `assets/images/` | Six local photos | Yes |
| `CONTENT.md` | Fill-in brief for your property's details | No |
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

## Connect your reservation platforms

The `#reserve` section has one button per booking channel. Each link has a
`data-channel` attribute so you can find it quickly:

| `data-channel` | Default label | Replace `href` with |
| --- | --- | --- |
| `airbnb` | View on Airbnb | Your public Airbnb listing URL (from **Share** on the listing) |
| `vrbo` | View on Vrbo | Your public Vrbo listing URL |
| `direct` | Book direct | Your booking page (Lodgify, Hostaway, OwnerRez, Hospitable, your own site, …) |
| `email` | Email the host | `mailto:you@yourdomain.com?subject=Stay%20inquiry` |

1. Paste each real URL in place of the `https://example.com/…` placeholder.
   Open each link to confirm it shows the correct listing.
2. **Delete the whole `<li>` for any channel you don't use.** Do not leave a
   placeholder link live. Relabel a button if you use another platform, such as
   "Book on Booking.com".
3. Replace `stay@hideaway.example` everywhere it appears: the `#reserve`
   button and the footer link. Encode spaces in the subject as `%20`.
4. Delete or rewrite the "Demo notice" under the buttons and the "Can I book
   this cabin?" FAQ once the links are real.

To embed a platform's calendar or booking widget, follow that platform's
instructions and test it for keyboard access. Widgets add third-party scripts,
so the theme ships with links instead.

## Brand tokens

Edit the first block of `assets/css/theme.css`:

| Token | Default | Controls | Epic CSS role it feeds |
| --- | --- | --- | --- |
| `--paper` | `#f5f0e7` | Page background | `--clr-body-bg` |
| `--ink` | `#282d25` | Body text, secondary buttons | `--clr-body`, `--clr-secondary` |
| `--forest` | `#263a31` | Hero, reservation and footer bands; primary buttons; nav hover | `--btn-primary-bg`, `--clr-primary` |
| `--on-forest` | `#fffbf2` | Text on forest, and button color inside dark bands | `--clr-white` |
| `--accent` | `#55422c` | Labels, numbers and captions | — |
| `--soft` | `#e6e9df` | Gallery, amenities and FAQ bands | — |
| `--line` | `#9c9b8b` | Rules and borders | — |
| `--focus` | `#a64b18` | Focus outline on light sections | — |

Dark sections (`.hero`, `.reserve`) automatically reverse button and focus
colors. After changing colors, check that all text keeps at least 4.5:1 contrast
and focus outlines remain visible on both light and dark sections. Update
`<meta name="theme-color">` to match `--forest`.

Headings use Georgia and text uses the system sans-serif, so no font files
are downloaded.

## Property details

- **Capacity** appears in four places: the "at a glance" numbers in `#stay`,
  the intro paragraph, the meta description and the first house rule. Update
  all of them together.
- **Spaces** (`#spaces`): each room is a `<dt>` name + `<dd>` description pair.
  Add bedrooms or bathrooms by adding pairs.
- **Amenities** (`#amenities`): four groups of short lists. Only list
  amenities guests can rely on, and keep accessibility statements accurate.
- **Rates** (`#rates`): a real `<table>`. Change the caption's currency, each
  row and the fee note. Add a season by copying a `<tr>` (keep the
  `<th scope="row">`). Keep rates matching your booking platforms, or replace the
  table with "Rates vary by season — see current prices on our listing."
- **Guest guide** (`#guide`): check-in/out times, quiet hours, access notes and
  house rules. Keep pet, smoking and capacity rules identical to your listings.
- **FAQ** (`#faq`): native `<details>`/`<summary>` (no JavaScript). Copy a
  `<details>` to add a question.
- **Location** (`#location`): general area and drive times only. Share the
  exact address with confirmed guests, not on the public page.

## Replacing photos

Real, recent photos of the property sell the stay and set honest
expectations. Keep photos local in `assets/images/` and only use images you
have rights to use. For each:

- Update `src`, `alt` (describe what guests will see), `width`/`height` (the
  file's real pixel size) and the caption.
- The hero (`cabin-wide.jpg`, about 2:1) loads immediately; keep the focal
  point centered because it is cropped on phones. All other photos use
  `loading="lazy"`.
- Gallery photos are shown at 4:3. To add a photo, copy a whole `<li>` in
  `.gallery`; the grid shows two per row on tablets and up.
- Export JPEGs around 1200–1600 px on the long edge at quality 70–80, and
  record the source in `IMAGE-SOURCES.md`.

## Theme metadata vs. your property

`theme.json` describes this theme in the Epic CSS catalog (id, version, demo and
download URLs). It is not read by the website and should not hold your
property's details. Delete it or leave it unpublished.

## Optional Sass rebuild

Content, color, photo and link changes do not need Sass. Rebuild only to
generate utilities missing from `epic.css`, to change Sass settings in
`theme.scss`, or to update the Epic CSS version:

```sh
npm install --no-save epic-css@1.0.1 sass@1.70.0
npx sass --load-path=node_modules --style=compressed --no-source-map theme.scss assets/css/epic.css
```

The download ships the full utilities so no-build edits always have classes to
use. To try Epic Light filtering, use a separate scratch folder containing only
your final HTML, the supplied `epicConfig.js` and a compiled `pre-light.css`,
then run the installed `epic-light.js` by absolute path. Test the result
before adopting it.

## License

The theme and its included images are available under the [ISC license](assets/LICENSE.txt).
Keep the bundled [Epic CSS ISC notice](assets/css/epic-css.LICENSE.txt) next
to `epic.css` whenever you redistribute it. Photo provenance is in
[IMAGE-SOURCES.md](IMAGE-SOURCES.md). Airbnb and Vrbo are trademarks of their
owners; this theme is not affiliated with them.
