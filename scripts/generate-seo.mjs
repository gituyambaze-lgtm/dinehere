import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found; run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
const origin = 'https://dinehere.rw';

const PUBLIC_ROUTES = [
  {
    route: '/',
    title: 'DineHere — Better dining starts here.',
    description:
      'Intelligent multi-tenant restaurant management and connected dining platform for Rwanda.',
    indexable: true,
  },
  {
    route: '/discover',
    title: 'Discover Restaurants in Rwanda | DineHere',
    description:
      'Find restaurants for dine-in, takeaway, and delivery across Kigali and Rwanda.',
    indexable: true,
  },
  {
    route: '/business',
    title: 'DineHere for Businesses — Restaurant Management Platform',
    description:
      'Digitize menus, smart table QR ordering, kitchen workflows, and multi-branch governance.',
    indexable: true,
  },
  {
    route: '/pricing',
    title: 'Pricing & Subscription Plans | DineHere',
    description:
      'Explore proposed per-branch RWF subscription plans and capabilities for DineHere.',
    indexable: true,
  },
  {
    route: '/about',
    title: 'About DineHere & How It Works',
    description:
      'Learn how DineHere connects diners, restaurant staff, and kitchens with smart QR context.',
    indexable: true,
  },
  {
    route: '/how-it-works',
    title: 'How DineHere Works | DineHere',
    description:
      'Scan QR, browse digital menus, order as a guest, and streamline restaurant operations.',
    indexable: true,
  },
  {
    route: '/partnerships',
    title: 'Partnerships & Demo Request | DineHere',
    description: 'Request a tailored DineHere restaurant demonstration or pilot onboarding inquiry.',
    indexable: true,
  },
  {
    route: '/legal',
    title: 'Legal Center — Terms, Policies & Privacy | DineHere',
    description:
      'Access DineHere terms of service, privacy disclosures, cookie policy, and data rights.',
    indexable: true,
  },
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

for (const entry of PUBLIC_ROUTES) {
  const canonicalUrl = `${origin}${entry.route}`;
  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(entry.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeAttr(entry.description)}" />`,
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${escapeAttr(entry.title)}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${escapeAttr(entry.description)}" />`,
    );

  if (entry.route !== '/') {
    const outDir = path.join(distDir, entry.route.replace(/^\//, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  } else {
    fs.writeFileSync(indexHtmlPath, html, 'utf8');
  }
}

const sitemapEntries = PUBLIC_ROUTES.filter((r) => r.indexable)
  .map(
    (r) =>
      `  <url>\n    <loc>${origin}${r.route}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`,
  )
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Generated static route SEO HTML shells (${PUBLIC_ROUTES.length}) and dist/sitemap.xml`);
