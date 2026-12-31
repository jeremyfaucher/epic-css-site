<div class="wrapper mb-100">
<article class="container">
<section class="mb-100">
<p class="text-center fs-96 lh-96 fw-700 mb-24">Epic CSS</p>
<h1 class="text-center mb-24">Simple utilities. Your design. A smaller build.</h1>

<div class="flex-md gap-40">
<div class="flex-2">
<p>Epic CSS is a lightweight, flexible CSS and UI foundation. Its simple, unopinionated utilities handle layout, spacing, typography, and color, and the <a href="/ui/">UI library</a> provides copyable components. Combine them in your markup and bring your own visual design.</p>

<p><strong>Why ship the whole library when your project uses only a fraction?</strong> Epic Light scans HTML, Nunjucks, and Markdown files in your configured project directory for utility classes, then filters the full compiled CSS into a smaller stylesheet. It keeps base styles and matching responsive blocks alongside the utilities it finds.</p>

<p>Start with <code>npm install epic-css</code> and follow the <a href="/docs/installation/">installation guide</a>. It covers Sass setup and the optional <a href="/docs/installation/#light-build">Epic Light build</a>.</p>
</div>
<div class="flex-1">
{% include "npm-downloads.njk" %}
</div>
</div>
</section>
{% include "theme-offerings.njk" %}
</article>

<iframe
  src="/interactive-demo/index.html"
  title="Epic CSS Interactive Demo"
  width="100%"
  height="1008"
  loading="lazy"
  data-interactive-tour
  style="display: block; border: 0; border-radius: 12px;"
></iframe>
</div>
