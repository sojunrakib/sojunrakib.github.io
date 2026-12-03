# AI / R&D Personal Portfolio

Responsive, static one-page portfolio based on the supplied LinkedIn branding banner.

## What's included
- `index.html` — complete page content / accessible markup
- `assets/styles.css` — all styling, including phone/tablet layouts
- `assets/main.js` — mobile navigation and configurable contact links
- `assets/portrait.jpg` — cropped from the user's uploaded banner for consistent branding

## How to run
Open `index.html` in any browser or upload the contents of this folder to the hosting document root (`public_html` on cPanel). No database, build tool, npm, PHP, or framework is needed.

## Personalize before publishing
1. Change the brand/name text `AI/R&D` in `index.html` if desired.
2. Replace the three **project placeholders** under Work with actual projects, including links and verifiable descriptions. They are deliberately *not* fabricated success stories.
3. Add your real email, LinkedIn, and GitHub URLs in the `portfolio` object at the top of `assets/main.js`. The website disables unconfigured links.
4. Replace `assets/portrait.jpg` with your preferred photograph if needed.
5. Adjust SEO title and description in `<head>` of `index.html`.

## Theme palette
- Off-white: `#f8faef`
- White: `#fffefa`
- Lime: `#c8fb4d`
- Text ink: `#121521`
- Dark panel: `#141b20`

## Notes
Works as a standalone static site on cPanel, VPS, CloudPanel, or any web host. All visual assets are included locally, so the design does not depend on Google Fonts, stock photos, or third-party JavaScript libraries.
