# Site Content and Image Update

Updated: 30 November 2026

## Completed

- Restored the original catalogue image assets from the supplied ZIP and placed the matching visual in all six category cards, all six detailed product sections, and all twelve existing size/type cards.
- Replaced all eight remaining company-photo placeholders with relevant yard, freight-terminal, and truck photos from the archive. Removed the delivery-placeholder sentence from How We Work.
- Added a two-question contextual FAQ to each of the 12 non-FAQ public pages; the main FAQ page retains its full FAQ list.
- Added return-to-home links on the admin sign-in screen and signed-in dashboard.
- Updated public email references and config/site.json to info@ultimatecontainerinc.com. Quote notification recipient defaults to this address.
- Configured page canonicals, social URLs, sitemap.xml, robots.txt, and config/site.json for https://ultimatecontainerinc.com.
- Kept the SMS button and Tawk.to integration, then added one green circular WhatsApp button to each of the 13 public pages. The WhatsApp link uses the number already configured in the project.

## Files changed in this update round

- Public pages: about.html, contact.html, containers.html, cookie-policy.html, faq.html, how-we-work.html, index.html, privacy-policy.html, returns-cancellation-policy.html, reviews.html, shipping-policy.html, terms-and-conditions.html, and why-choose-us.html.
- Shared styling: css/style.css.
- Restored catalogue assets: all 19 files under assets/images/containers/catalogue/.
- Image and test notes: CATALOGUE-IMAGE-UPDATE-REPORT.md, IMAGE-ATTRIBUTION.md, IMAGE-CHECK.md, TEST-REPORT.md, README.md, and UPGRADE-REPORT.md.

Earlier rounds also updated admin-ui/index.html, admin-ui/admin.css, .env.example, config/site.json, routes/public.js, and scripts/configure-seo.js. Those updates remain in this package.

## Email setup status

The quote notification recipient is configured to info@ultimatecontainerinc.com. Outbound mail still requires an SMTP host, authorized sender, and provider credentials in the hosting environment. These settings were not provided and were not fabricated. Quote enquiries continue to be saved in the database if SMTP is not configured. Do not commit production SMTP credentials to GitHub.

## Image source and usage

The catalogue images are original files from the supplied project archive and are used as product examples. The operation photos from that archive are general industry photos and do not establish company ownership of depicted sites or vehicles. The archive did not include license records; confirm public-use rights before release.

## Privacy and Tawk.to

The Tawk.to script and hidden-widget behavior remain. Its existing Live Chat consent gate is preserved: visitors who decline that optional category will not start a Tawk.to session.

## Publishing

No GitHub push or live-site deployment was performed. The ZIP is prepared for your review and upload.
