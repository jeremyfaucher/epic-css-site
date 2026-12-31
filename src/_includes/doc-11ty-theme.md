<section aria-labelledby="starter-customize">
<h2 class="fs-32 lh-32 mb-16" id="starter-customize">Customize the starter</h2>
<div class="grid grid-md-1fr-1fr gap-40">
<section aria-labelledby="starter-sass">
<h3 class="fs-20 lh-24 mb-8" id="starter-sass">Set up your styles</h3>

Edit `src/my-epic-css/_custom.scss` to change your Sass settings. The Sass entry point is `src/my-epic-css/index.scss`. If you move your source or stylesheet, update `epicConfig.js` in the project root:

```js
module.exports = {
  projectDir: './src',
  epicThemeDir: './src/my-epic-css',
  projectStyleDir: './src/_includes',
  outputFileName: 'style.css'
};
```

</section>
<section aria-labelledby="starter-build">
<h3 class="fs-20 lh-24 mb-8" id="starter-build">Build a smaller stylesheet</h3>

Use the full stylesheet during development. For an optional smaller production stylesheet, run these scripts from the project root:

```sh
npm run epic-build
npm run epic-light
```

`epic-build` compiles the full `pre-light.css`. `epic-light` scans your source and writes a filtered `style.css`. See the [Epic Light build guide](/docs/installation/#light-build) for details.

</section>
</div>
</section>
