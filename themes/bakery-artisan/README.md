# Artisan Bakery 1.0.0

Artisan Bakery is a static one-page theme built on Epic CSS 0.14.7. Open `index.html` directly or serve the directory from any static host. Keep `assets/` beside the page. The website uses no JavaScript, remote fonts, or runtime build tools. The included fictional business details and email and phone actions are examples to replace.

## Three customization levels

1. **Content.** Edit the labeled HTML sections, replace images and alt text, and update the hours, contact actions, title, and description. `CONTENT.md` is a brief you can fill in yourself or hand to an agent. `AGENTS.md` explains how to preserve the layout and accessibility.
2. **Design.** Use the classes already in `assets/css/epic.css` and the CSS variables and rules in `assets/css/theme.css`. Test contrast and reflow when making color or layout changes. These edits work without Sass.
3. **Development.** Install Epic CSS and Sass only if you need to change generated utilities, the framework palette settings, or the Epic CSS version. Use the pinned version in `theme.json` as the starting point.

```sh
npm install --no-save epic-css@0.14.7 sass@1.70.0
npx sass --load-path=node_modules --style=compressed --no-source-map theme.scss assets/css/epic.css
```

The supplied `epicConfig.js` recognizes this directory for an optional Epic Light pass. If desired, build `pre-light.css` using the same Sass command with that output name, then run `node node_modules/epic-css/src/epic-light.js`. The ZIP ships the full compiled utilities so level 2 can use more than the default page’s classes. Test the filtered output on all intended pages if you opt in.

## Deployment

Publish `index.html` and `assets/` from this directory. The Markdown, metadata, and Sass are authoring resources. Replace fictional contacts and the sample notice, add your own production canonical URL if appropriate, and verify the site on your actual host. The Epic CSS catalog demo adds its search directive outside this downloadable HTML.

Original image credits and generation notes are in `IMAGE-SOURCES.md`. Keep the [Epic CSS ISC license notice](assets/css/epic-css.LICENSE.txt) with the bundled stylesheet when redistributing it.
