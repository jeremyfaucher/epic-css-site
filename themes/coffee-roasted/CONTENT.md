# Café content brief

Fill in the right-hand column, then apply each answer to `index.html`. This
file is a checklist only: nothing reads it, and nothing is generated from it.
All starting content is fictional.

## Business

| Detail | Your answer | Update in `index.html` |
| --- | --- | --- |
| Café name | | `<title>`, both `.wordmark` links, `#visit` address, footer © |
| Neighborhood and city | | `<title>`, meta description, hero text, hero caption |
| Language and region | | `<html lang>`; check longer headings at 320px |
| One-line description | | Meta description and hero paragraph |
| Year founded (optional) | | Hero eyebrow; delete if not wanted |

## Menu and prices

| Detail | Your answer | Update in `index.html` |
| --- | --- | --- |
| Currency | | Every `<dd>`, every `.price`, menu note |
| Three signature drinks, prices and descriptions | | `#signature` **and** the matching `#menu` items |
| Menu categories | | `#menu` `<h3>` headings (unique `id` each) |
| Items and prices per category | | `<dt>`/`<dd>` pairs in each `.menu-list` |
| Milk / dietary options | | Menu note |
| Pastries and prices | | `#seasonal` list |
| Seasonal offer, price and end date | | `.seasonal-card` eyebrow, heading and text |
| Allergen guidance | | Near affected items; only claims you can guarantee |

## Coffee story

| Detail | Your answer | Update in `index.html` |
| --- | --- | --- |
| Where your coffee comes from | | `#story` paragraph |
| Roaster size and roast days (or partner roaster) | | `#story` paragraph and roaster caption |
| Three-step process | | `.steps` list |

## Space and community

| Detail | Your answer | Update in `index.html` |
| --- | --- | --- |
| Seating and atmosphere | | `#space` paragraph |
| Facilities (Wi-Fi, access, pets, events) | | `.features` list; describe access accurately |

## Visit and contact

| Detail | Your answer | Update in `index.html` |
| --- | --- | --- |
| Street address | | `#visit` `<address>` |
| Opening hours and holiday exceptions | | `#visit` hours list |
| Phone | | Visible number **and** every `tel:` link |
| Email | | Visible address **and** every `mailto:` link |
| Ordering method (phone, email, or online URL) | | "Order ahead" text, button labels and `href`s |
| Parking and transit | | Note under the address |

## Photos

| Photo | Your file and alt text | Notes |
| --- | --- | --- |
| Hero (`bar.jpg`) | | Loads first; keep `fetchpriority="high"` |
| Signature drink (`cappuccino.jpg`) | | Portrait crop |
| Roasting (`roaster.jpg`) | | Landscape |
| Pastries (`pastry.jpg`) | | Cropped to 5:4 |
| Interior (`window.jpg`) | | Portrait crop |

Update `width` and `height` to the real pixel size and record each photo's
source in `IMAGE-SOURCES.md`.

## Before publishing

- Every navigation link still points to an existing section `id`.
- Signature drink names and prices match the menu.
- Phone and email match between visible text and links.
- The fictional notices in `#visit` and the footer are removed or replaced.
- `theme.json` is left as catalog metadata; do not copy business details into it.
