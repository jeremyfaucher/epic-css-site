# Customize Artisan Bakery

Use `CONTENT.md` as the brief and `index.html` as the runtime source. Update both when business details change. Work within the labeled sections for navigation, hero, featured products, story, visit details, and footer. Preserve heading order, landmarks, the skip link, unique anchor IDs, and meaningful image alt text. Keep mail, phone, and visual business details in agreement.

Start with existing Epic CSS grid, flex, container, spacing, and button utilities. Use `assets/css/theme.css` for theme-only styles and keep the established colors, typography, and spacing unless the brief changes them. Keep all links and assets relative where possible. Avoid adding runtime libraries or an AI dependency.

Text, images, and styling with the shipped CSS need no build. Recompile Epic CSS only when Sass tokens, generated utilities, or the framework version change. Follow `README.md` and record any version change in `theme.json`. Keep the unminified authoring CSS separate from the generated stylesheet.

Before completing a customization, open the static site at a narrow width and on desktop. Test Tab, the skip link, visible focus, all navigation links, images, contact actions, and reflow. Verify contrast if colors change. Ensure the downloaded page remains indexable, and replace every sample business detail and the title and description before public deployment.
