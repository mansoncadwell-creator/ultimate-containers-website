'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const raw = process.argv[2] || '';
let parsed;
try { parsed = new URL(raw); } catch { console.error('Usage: npm run seo:configure -- https://your-real-domain.com'); process.exit(1); }
if (parsed.protocol !== 'https:' || parsed.username || parsed.password || parsed.pathname !== '/' || parsed.search || parsed.hash) { console.error('Provide the production HTTPS origin only, for example https://www.example.com'); process.exit(1); }
const origin = parsed.origin;
const pages = ['index.html','about.html','containers.html','how-we-work.html','why-choose-us.html','faq.html','contact.html','reviews.html','cookie-policy.html','privacy-policy.html','terms-and-conditions.html','shipping-policy.html','returns-cancellation-policy.html'];
const socialImage = origin + '/assets/images/hero/ultimate-containers-hero.jpeg';
for (const page of pages) {
  const file = path.join(root, page); let html = fs.readFileSync(file, 'utf8');
  const pageUrl = origin + (page === 'index.html' ? '/' : '/' + page);
  html = html.replace(/\s*<link\s+rel=[\"']canonical[\"'][^>]*>/gi, '').replace(/\s*<meta\s+property=[\"']og:url[\"'][^>]*>/gi, '').replace(/\s*<meta\s+(?:property=[\"']og:image[\"']|name=[\"']twitter:image[\"'])[^>]*>/gi, '');
  const canonical = '<link rel=\"canonical\" href=\"' + pageUrl + '\">';
  const ogUrl = '<meta property=\"og:url\" content=\"' + pageUrl + '\">';
  const ogImage = '<meta property=\"og:image\" content=\"' + socialImage + '\">';
  const twImage = '<meta name=\"twitter:image\" content=\"' + socialImage + '\">';
  html = html.replace('</head>', '  ' + canonical + '\n  ' + ogUrl + '\n  ' + ogImage + '\n  ' + twImage + '\n</head>');
  fs.writeFileSync(file, html, 'utf8');
}
const configFile = path.join(root, 'config', 'site.json'); const config = JSON.parse(fs.readFileSync(configFile, 'utf8')); config.site_url = origin; fs.writeFileSync(configFile, JSON.stringify(config, null, 2) + '\n', 'utf8');
const urls = pages.map(page => { const loc = origin + (page === 'index.html' ? '/' : '/' + page); return '  <url><loc>' + loc + '</loc></url>'; }).join('\n');
fs.writeFileSync(path.join(root, 'sitemap.xml'), '<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n' + urls + '\n</urlset>\n', 'utf8');
fs.writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\nAllow: /\n\nDisallow: /admin/\nDisallow: /data/\nSitemap: ' + origin + '/sitemap.xml\n', 'utf8');
console.log('Canonical URLs, social metadata, sitemap and robots.txt configured for ' + origin);
