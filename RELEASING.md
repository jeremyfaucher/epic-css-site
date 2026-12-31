# Epic CSS release and deployment

Develop and verify shared Sass in the workshop first. Release the package
before deploying a site or starter that needs the new version. These are
separate Git repositories. The website app version, the 11ty Theme version and
each static HTML theme's own version are not the framework version.

## Before approval

1. Stop or isolate local watchers. Check shared Sass against the package source
   and review package-owned Sass entry points, Node tools and tests independently.
   The npm changelog is authoritative; mirror it with `npm run changelog:sync`.
   A planned version stays under `Unreleased` until there is an actual UTC
   release date. Keep the framework package and lock root versions together.
2. Run package tests, build versioned CSS, and inspect `npm pack --dry-run` and
   the archive for the authoritative library-root ISC `LICENSE`. Verify that
   the notice is in the archive unchanged, then verify the locally packed tarball
   in clean disposable consumers on Node 22. Run site `npm run validate` and
   `npm run build`; check the starter's full/filter/site sequence and palettes
   with its intended Eleventy version. Reusing an existing `node_modules` is a
   compatibility check, not a clean-install gate. Review Quality's P0/P1
   decisions and evidence before publishing. If network policy blocks a clean
   install, leave the gate open and arrange verification in an approved
   environment; do not override the registry policy.
3. Verify any standalone HTML download with the build and ZIP checks in
   [THEMES.md](THEMES.md). `theme.json` is the source for compatibility, demo,
   and ZIP routing. Check that the download and hosted assets include the
   verified license notice for the bundled framework before publication.
   Keep a validated ZIP pinned to its tested framework; do not overwrite a
   versioned ZIP or update `epicCssVersion` without repackaging and testing.
   Do not infer the theme's version from the framework's version.
4. Record the current npm dist-tags, release SHAs, Netlify deploys, and ZIP
   hashes. Review the intended commit boundaries and `git status` in each repo.
   Confirm an approved registry path for consuming the public package after
   publication and have the maintainers verify GitHub release, npm trusted
   publisher and Netlify permissions. Obtain approval before any commit, push,
   tag, public release, upload, or deployment.

## Publication order

1. **Framework.** Finalize the dated library changelog, compare and tag links
   (`v1.0.1` for framework 1.0.1), and rerun the gates on the final source and
   package contents. Commit and push only approved changes to
   `jeremyfaucher/epic-css`. The authorized maintainer publishes the GitHub release for the
   reviewed commit. `.github/workflows/npm-publish.yml` runs Node 22 tests and
   then npm 11 publishing with OIDC. The configured trusted publisher must be
   `jeremyfaucher/epic-css`, workflow `npm-publish.yml`, with **Allow npm
   publish**, not staging-only permission. Verify both jobs and compare the
   public artifact's version, integrity and dist-tag in an approved environment.
   Do not use the installation mirror as a publish target or bypass registry
   controls if it has not caught up. Use the packed candidate for restricted
   workstation checks and approved hosted CI for public registry verification.
2. **Consumers.** From each consumer run `npm install epic-css@<version>
   --save-exact` against an approved registry that returns the public artifact.
   Commit the manifest and lockfile together only after a fresh `npm ci`
   verifies the expected version and integrity. Reject local `file:` or
   tarball-path dependencies in release commits. The starter repository's
   `published-package.yml` is a manual **verification** workflow: pass the
   explicit release version. It uploads `_site` for review; it does not deploy.
   Also verify the actual committed lock with a clean build. Check Harbor
   `.clr-primary` (`#4f9eea`) and `.clr-body-bg` (`#0f172a`), home, blog,
   categories and a post. The live starter demo is the Netlify site
   `epic-css-11ty-theme` linked to the starter repository. Confirm its production
   branch and dashboard build/publish settings before pushing; the checked-in
   starter config does not specify those settings. A starter tag/release uses
   the independently approved theme version, not the npm tag.
3. **CDN, if included.** The library's `build/<version>.css` and matching map
   are separate CDN artifacts, not included in the npm tarball. Do not add a
   version to the installation examples or a changelog `-cdn` link until the
   approved upload owner publishes it and CSS and map URLs are verified. No
   current upload workflow is tracked. An npm/site release can retain its
   existing versioned CDN examples without claiming a new CDN version.
4. **Website and HTML downloads.** Sync the final changelog and validate the
   exact site commit, with the verified npm lock and approved catalog/ZIPs.
   Production is Netlify `cdn-epic-css`, site ID
   `76ae57fc-00f3-460c-bf44-f2cc8458f1c4`, linked to
   `jeremyfaucher/epic-css-site` `main`, serving `https://epiccss.com/`. Netlify
   builds with Node 22, `npm run build`, and `_site`. Before pushing to `main`,
   confirm this automatic production trigger. Afterward run
   `npm run verify:production -- <full-site-commit>` and check the exact SHA,
   changelog, installation, 11ty Theme, catalog, product, demo, SEO/sitemap, and
   downloaded ZIP checksum and offline behavior. Record the website deploy ID
   and any independently approved release records.

## Stop and recover

- **npm:** An existing npm version cannot be replaced with new bytes. Stop
  downstream deployment if verification fails. If npm reports that a version
  was previously published, do not retry the same version or move its Git tag.
  Verify the existing public artifact's integrity, license, and dist-tag in an
  approved environment. Resume only if the existing artifact matches the
  reviewed package and is installable; otherwise agree on a new version.
  Roll back consumer pins if they already changed, and
  have the authorized npm maintainer evaluate restoring the previous dist-tag
  or deprecating the affected version. Use a new patch and revalidate a fix.
- **Starter and website:** Restore the previous verified Netlify deploy via the
  hosting owner. Reconcile Git with a reviewed revert or follow-up commit so the
  next build cannot redeploy the defect. Rerun the production gate with the
  recovered SHA and verify the previously published routes.
- **CDN and ZIP:** Leave immutable versioned artifacts intact. Restore the last
  verified installer/catalog links or redeploy the previous site. Approve a
  new artifact version if file content has to change; verify its checksum
  before updating links.

## Completed coordinated release: 1.0.1

The first stable Epic CSS npm release is **1.0.1**. The requested 1.0.0
GitHub release/tag remains, but npm rejected it because that version had
already been used; public CI confirmed it is not installable. Do not retry or
reuse 1.0.0.

- Framework commit `1b238cf0127133cd745523961940edd40682c406`; GitHub release
  [`v1.0.1`](https://github.com/jeremyfaucher/epic-css/releases/tag/v1.0.1).
  [Trusted npm publish workflow](https://github.com/jeremyfaucher/epic-css/actions/runs/52873794618)
  succeeded with OIDC provenance. Public package integrity:
  `sha512-SQW0k0q2oaSYPGyAIcBsR/hwJ+xnSzsmiB5JDJWce5vPVgr0x3OF330VaMbTkNxWu5zym1CkUVBXKpG9p8rzDw==`.
- Starter production `main`: `62d3e800bfbb82f0d68781a26e13b843b7947001`,
  with exact public package lock and Eleventy 3.2.0. Hosted clean install,
  Epic Build, Epic Light, production build, and Harbor palette checks passed.
- Website production `main` at release verification:
  `995f69d8e6b778e586d9253b9042eb8942d26208`. Hosted public-registry
  installation, validation, build, SEO, and sitemap checks passed. The licensed
  Artisan Bakery 1.0.0 ZIP is `475101` bytes with SHA-256
  `B810D6EE367EB2F784F4EE964887B314271F1E16F03F683FCBCC2E57083188E5`.
- Production routes for both Netlify sites and the Bakery download returned
  HTTP 200; the deployed ZIP matched the tested bytes. Netlify's authenticated
  site metadata API returned HTTP 401 in the verification environment, so
  deploy IDs and Netlify-reported commit SHAs could not be retrieved. The CDN
  1.0.1 CSS/map was not published; do not advertise those assets.
