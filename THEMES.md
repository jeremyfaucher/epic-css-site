# Maintain the HTML theme catalog

Put each static theme in `themes/<id>/`. Its `index.html` and `assets/` are the deployable site. Use relative paths and add `CONTENT.md`, `AGENTS.md`, `README.md`, image attribution, Sass entry, `epicConfig.js`, and `theme.json`. Runtime JavaScript is optional. Keep authoring files out of the hosted demo's public assets.

`theme.json` is the registry record. Record `id`, `name`, `description`, `category` and `style` as `{id,name}` pairs, `epicCssVersion`, independent theme `version`, `features`, `preview` with local `file` and `alt`, `demo` as `/themes/demos/<id>/`, and `download` as a versioned ZIP path. Eleventy builds product and demo routes from those records. Add category pages only when there is useful category-specific content. The demo inherits its HTML from the static source and receives `noindex` while the site product appears in the sitemap.

For previews that differ from the original 800 × 1000 image format, record the
intrinsic `width` and `height` in `preview`. Keep demo content and real business
details out of the registry; the registry describes the catalog product.

Confirm redistribution terms for the theme and its bundled images before
publication. Include their approved notices under `assets/` so they ship in
both the download and the hosted demo, separately from the Epic CSS notice.

The website's npm dependency does not change a theme's bundled CSS. Keep
`epicCssVersion` on the tested bundle until a replacement is rebuilt and passes
the same offline, hosted, and customization checks. If a published download
needs new bytes, use a separately approved theme version and ZIP URL. The
prior published ZIP remains the recovery point. See [RELEASING.md](RELEASING.md).

## Build and verify

1. Build the site and confirm that the catalog, product, preview and demo all resolve. Run the public paths against a static file server.
2. Compile the theme stylesheet from its declared Epic CSS version using its README. The first package was compiled from module revision `61a1555` for 0.14.7. Recheck before changing any compatibility declaration.
3. Copy the library's verified ISC `LICENSE` to `assets/css/epic-css.LICENSE.txt` so it ships with the compiled CSS in both the ZIP and the hosted demo. Confirm the notice applies to the bundled framework version. A README reference to ISC is not the notice itself. Hold downloads missing the verified notice.
4. Package all files from the theme directory, with `index.html` at the ZIP root. Exclude developer caches, `node_modules`, `pre-light.css`, and unrelated files. An unpublished draft can be rebuilt in a disposable location before replacing the local ZIP. Never replace a ZIP already published at a versioned URL. For Artisan Bakery, from the site folder on Windows, set `$version` to the independently approved theme version:

   ```powershell
   Compress-Archive -Path themes\bakery-artisan\* -DestinationPath "src\assets\downloads\bakery-artisan-$version.zip"
   ```

   On systems with `zip`, from the theme folder, use a previously unused destination path:

   ```sh
   zip -r "../../src/assets/downloads/bakery-artisan-$version.zip" index.html assets CONTENT.md AGENTS.md README.md IMAGE-SOURCES.md theme.json theme.scss epicConfig.js
   ```

5. From the workspace root, run `node quality/checks/themes.cjs`. Use the extracted site for browser checks, record the results in Quality, and resolve theme issues before approving publication. Review dependency and framework compatibility explicitly on each upgrade. Follow the existing publishing workflow only after approval.
