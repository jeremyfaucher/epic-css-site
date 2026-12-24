# Epic CSS 1.0 readiness backlog

Forms is the scope of the 0.14.7 work. These tasks come from the local Sass, UI library, and Epic Light audit.

| Area | Observed gap | Follow-up for 1.0 |
| --- | --- | --- |
| Spacing and sizing | `$spacers` maps both `16` and `18` to `1rem`. A few widths and heights are standalone helpers, while templates also use inline reading-width caps. | Document the supported scale and common sizing recipes. Decide which historical names warrant aliases before changing output. |
| Overflow | `.overflow-x-auto` and `.scrollbar-none` serve horizontal scrollers. The base `pre` rule separately uses `overflow: auto`. | Inventory actual vertical, clipping, and wrapping needs. Document keyboard access and preserving a scroll affordance. |
| Positioning | `.position-relative` and `.position-absolute` exist. Component code sets its own insets. | Document current anchors and decide whether sticky positioning or a small set of logical inset utilities are warranted. |
| Visibility | Existing controls use native `hidden` with local selectors where a display utility can win. The shared files lack a visually hidden utility. | Document visual hiding versus accessibility-tree visibility and test any proposed visually hidden helper with keyboard focus. |
| Borders | The shared scale has `border-r-4`, `border-r-16`, `border-r-24`, and `border-none`. Several components set their own border and radius values. | Inventory recurring border and radius combinations, then document the public scale before adding utilities. |
| Responsive modifiers | Grid and flex share breakpoints, but only selected grid patterns and certain responsive utility variants are emitted. Names and availability vary by utility family. | Publish a breakpoint and class matrix. Check migration coverage for renamed responsive flex-direction classes. |
| Navigation | Mobile navigation is already optional. It currently documents one disclosure pattern, while breadcrumbs and category links have separate guidance. | Audit navigation keyboard behavior and publish examples for current-page links, disclosure, and breadcrumbs. |
| Feedback | Forms supports local field messages. The UI library lacks shared guidance for page-level errors, asynchronous status, and alerts. | Define the smallest feedback patterns and when to use status or alert announcements. |
| Utility documentation | Individual docs explain selected families. Some helpers in `_base.scss` and `_grid.scss` are easier to discover in source than in the docs. | Build an index of shipped classes with responsive availability, examples, and migration notes. |
| Epic Light | The filter scans literal classes in `.html`, `.njk`, and `.md`, uses substring matches, moves matching media blocks, and has no configurable safelist. | Define a safelist contract and add fixtures for dynamic classes, exact selector matching, media ordering, and nested at-rules. |

See [Installation](src/docs/installation/index.njk) for the current filtering behavior and [Forms](src/ui/forms/index.njk) for the implemented component.
