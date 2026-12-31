# Property content brief

Fill in the right-hand column, then apply each answer to `index.html`. This
file is a checklist only: nothing reads it and nothing is generated from it.
All starting content is fictional.

## Property

| Detail | Your answer | Update in `index.html` |
| --- | --- | --- |
| Property name | | `<title>`, both `.wordmark` links, FAQ, demo notice |
| Region (not exact address) | | Meta description, hero eyebrow, `#location`, footer |
| Language and region code | | `<html lang>`; check headings at 320px |
| One-line description | | Meta description and hero paragraph |
| Property type and setting | | `#stay` intro paragraph |

## Capacity (keep identical everywhere)

| Detail | Your answer | Update in `index.html` |
| --- | --- | --- |
| Maximum guests | | `#stay` facts, intro, meta description, first house rule |
| Bedrooms | | `#stay` facts, intro, `#spaces` |
| Beds and bed sizes | | `#stay` facts ("Queen beds" label), `#spaces` |
| Bathrooms | | `#stay` facts, intro, `#spaces` |
| Steps and step-free access | | Intro, `#guide` access, FAQ |

## Spaces and amenities

| Detail | Your answer | Update in `index.html` |
| --- | --- | --- |
| Each indoor room and what's in it | | `#spaces` Indoors list |
| Outdoor areas and parking | | `#spaces` Outdoors list |
| Amenity groups and items | | `#amenities` lists; only items guests can rely on |
| Internet speed / TV / workspace | | "Connected" amenity group |

## Rates and policies

| Detail | Your answer | Update in `index.html` |
| --- | --- | --- |
| Currency and tax wording | | Rates caption |
| Seasons, nightly rates, minimum stays | | Rates table rows |
| Cleaning and other fees | | Note under the table |
| Check-in / check-out times | | `#guide` arrival list |
| Quiet hours | | `#guide` arrival list |
| Pets, smoking, events, capacity rules | | House rules and FAQ |

These must match your Airbnb, Vrbo and direct listings.

## Reservations

| Channel | Your URL or address | Notes |
| --- | --- | --- |
| Airbnb (`data-channel="airbnb"`) | | Delete the `<li>` if unused |
| Vrbo (`data-channel="vrbo"`) | | Delete the `<li>` if unused |
| Direct / other platform (`data-channel="direct"`) | | Relabel to name the platform |
| Host email (`data-channel="email"`) | | Also the footer email link |

## Area and experiences

| Detail | Your answer | Update in `index.html` |
| --- | --- | --- |
| Nearby attractions and seasons | | `#nearby` list; verify names and travel times |
| Drive times to city, airport, groceries | | `#location` list |
| Winter or road conditions | | `#guide` note and FAQ |

## Photos

| Photo | Your file and alt text | Notes |
| --- | --- | --- |
| Hero (`cabin-wide.jpg`) | | Wide 2:1, centered subject; loads first |
| Living room (`living.jpg`) | | Gallery, shown at 4:3 |
| Kitchen (`kitchen.jpg`) | | Gallery |
| Bedroom (`bedroom.jpg`) | | Gallery |
| Outdoor space (`deck.jpg`) | | Gallery |
| Nearby (`trail.jpg`) | | `#nearby` section |

Use recent photos of the actual property. Update `width`, `height` and
captions, and record each source in `IMAGE-SOURCES.md`.

## Before publishing

- Capacity numbers match in the facts, intro, rules and meta description.
- Every reservation button opens your real listing, or has been removed.
- No `example.com` or `hideaway.example` address remains.
- The demo notice and "Can I book this cabin?" FAQ are removed or rewritten.
- Every navigation link still points to an existing section `id`.
- `theme.json` is left as catalog metadata; do not copy property details into it.
