const { DateTime } = require("luxon");
// Import Nunjucks   
//const Nunjucks = require("nunjucks");
// excerpt of my .eleventy.js config file
const CleanCSS = require("clean-css");
const { minify } = require("terser");
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const markdownIt = require("markdown-it");
const sass = require("sass");
const fs = require('node:fs');
const path = require('node:path');
const themeRegistry = require('./src/_data/themes');
const site = require('./src/_data/site.json');
const highlightCode = require("./scripts/highlight-code.cjs");
const isIndexablePage = item => item.url && item.outputPath &&
  item.outputPath.endsWith('.html') && item.url !== '/404.html' &&
  item.data.sitemap !== false && item.data.noindex !== true;
module.exports = function(eleventyConfig) {
  eleventyConfig.addCollection('indexablePages', collectionApi =>
    collectionApi.getAll().filter(isIndexablePage).sort((a, b) => a.url.localeCompare(b.url)));
  // Derive footer navigation from public HTML pages, rather than a second URL list.
  eleventyConfig.addCollection("footerSitemap", collectionApi => {
    const groups = [
      { title: "Site", pages: [] },
      { title: "Documentation", pages: [] },
      { title: "UI library", pages: [] },
      { title: "Themes", pages: [] }
    ];
    for (const item of collectionApi.getAll()) {
      if (!isIndexablePage(item)) continue;
      const title = item.url === "/" ? "Home" :
        item.url === "/ui/" ? "UI library" :
        item.data.title || item.url.split("/").filter(Boolean).pop().replaceAll("-", " ");
      const group = item.url.startsWith("/docs/") ? groups[1] :
        item.url.startsWith("/ui/") ? groups[2] :
        item.url.startsWith('/themes/') || item.url === "/11ty-theme/" ? groups[3] : groups[0];
      group.pages.push({ url: item.url, title });
    }
    for (const group of groups) {
      group.pages.sort((a, b) => {
        const landing = url => ["/", "/docs/", "/ui/"].includes(url);
        return Number(landing(b.url)) - Number(landing(a.url)) || a.title.localeCompare(b.title);
      });
    }
    return groups.filter(group => group.pages.length);
  });
  // Render site-only documentation CSS independently of the portable library.
  eleventyConfig.addShortcode("docsStyles", () =>
    new CleanCSS({}).minify(sass.compile("src/site-styles/index.scss").css).styles);
  eleventyConfig.addShortcode("codeStyles", () =>
    new CleanCSS({}).minify(sass.compile("src/site-styles/_code.scss").css).styles);
  for (const theme of themeRegistry()) {
    eleventyConfig.addPassthroughCopy({ [`themes/${theme.id}/assets`]: `${theme.demo.slice(1)}assets` });
  }
  eleventyConfig.addWatchTarget('./themes/');
  eleventyConfig.addShortcode('themeDemo', theme => {
    const html = fs.readFileSync(path.join(__dirname, 'themes', theme.id, 'index.html'), 'utf8');
    return html.replace('</head>', `  <meta name="robots" content="noindex">\n  <link rel="canonical" href="${site.url}${theme.demo}">\n</head>`);
  });
  eleventyConfig.addTransform("highlightCode", function(content) {
    return this.outputPath && this.outputPath.endsWith(".html") ? highlightCode(content) : content;
  });
  eleventyConfig.addWatchTarget("./src/site-styles/");
  eleventyConfig.addWatchTarget("./src/my-epic-css/_custom.scss");
  eleventyConfig.addWatchTarget("./src/my-epic-css/_variables.scss");
  // The changelog page reads this copy of the library CHANGELOG.md.
  eleventyConfig.addWatchTarget("./CHANGELOG.md");
  // Add plugins
  eleventyConfig.addPlugin(syntaxHighlight, { lineSeparator: "\n" });
  // e.g. Use syntax highlighters in njk and md Eleventy templates (not liquid)
  templateFormats: ["html", "md"];
    // Add markdown filter
  const md = new markdownIt({
    html: true,
		breaks: true,
		linkify: true,
  });

  eleventyConfig.addPairedShortcode("markdown", (content) => {
    return md.render(content);
  });
  templateFormats: ["html", "md", "njk"],
  //Pass through files
	eleventyConfig.addPassthroughCopy('./src/assets');
  eleventyConfig.addPassthroughCopy('./src/.well-known');
  eleventyConfig.addPassthroughCopy('./robots.txt');
  eleventyConfig.addPassthroughCopy("./interactive-demo");
  eleventyConfig.addPassthroughCopy({
    "src/_includes/style.css": "assets/css/site.css",
    "src/_includes/theme-init.js": "assets/js/theme-init.js",
  });

  //Date Clean up
  eleventyConfig.addFilter("postDate", (dateObj) => {
    return DateTime.fromJSDate(dateObj).toLocaleString(DateTime.DATE_MED);
  });
  //Latests Summary Limit
  eleventyConfig.addFilter("limit_latest", function (arr, limit) {
    return arr.slice(0, limit);
  });
  //Post Summary Limit
  eleventyConfig.addFilter("limit", function (arr, limit) {
    return arr.slice(1, limit);
  });
  // remove snippet from build
  eleventyConfig.setBrowserSyncConfig({
    snippet: false,
  });
// minify css in build
eleventyConfig.addFilter("cssmin", function(code) {
  return new CleanCSS({}).minify(code).styles;
});
// minify js on build
eleventyConfig.addNunjucksAsyncFilter("jsmin", async function (
  code,
  callback
  ) {
  try {
    const minified = await minify(code);
    callback(null, minified.code);
  } catch (err) {
    console.error("Terser error: ", err);
    // Fail gracefully.
    callback(null, code);
  }
});

//https://stackoverflow.com/questions/32138820/remove-div-tags-and-replace-some-of-them-by-br-tag
// excerpt filter
eleventyConfig.addFilter("excerpt", (post) => {
  let text = post;
  let result = text.replace(/<figure>.*<\/figure>/s, "");
//return result;
  let content = result.replace(/(<([^>]+)>)/gi, "");
  return content.substr(0, content.lastIndexOf(" ", 184));
});

  // Return your Object options:
  return {
    dir: {
      input: "src",
      output: "_site",
    }
  }
}; 
