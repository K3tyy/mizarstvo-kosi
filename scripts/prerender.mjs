// Runs after `vite build` + `vite build --ssr entry-server.tsx`.
// Writes a static, fully rendered HTML file for every page so search engines
// and AI crawlers (which often do not run JavaScript) can read the content.
// Also writes sitemap.xml, llms.txt and 404.html.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const ssr = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const { render, getRouteMeta, SERVICES, GALLERY_IMAGES, imagesForService, CONTACTS, FAQ, SITE_URL, SITE_NAME } = ssr;

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
const HERO_PRELOAD = /\s*<!-- Hero image[^\n]*\n\s*<link rel="preload" as="image"[^>]*>/;
const today = new Date().toISOString().slice(0, 10);
const BUSINESS_ID = `${SITE_URL}#podjetje`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (rel) => new URL(rel, SITE_URL).href;
const jsonld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

const routes = [
  { page: 'domov', serviceId: null },
  { page: 'o-nas', serviceId: null },
  { page: 'storitve', serviceId: null },
  ...SERVICES.map((s) => ({ page: 'storitve', serviceId: s.id })),
  { page: 'galerija', serviceId: null },
  { page: 'kontakt', serviceId: null },
];

const crumbNames = { 'o-nas': 'O nas', storitve: 'Storitve', galerija: 'Galerija', kontakt: 'Kontakt' };

function pageJsonLd(route, meta) {
  const blocks = [];
  if (route.page !== 'domov') {
    const items = [{ name: 'Domov', url: SITE_URL }, { name: crumbNames[route.page], url: abs(`${route.page}/`) }];
    const service = SERVICES.find((s) => s.id === route.serviceId);
    if (service) items.push({ name: service.title, url: abs(meta.path) });
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
    });
  }

  const service = SERVICES.find((s) => s.id === route.serviceId);
  if (service) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      serviceType: service.title,
      description: service.fullDescription || service.description,
      url: abs(meta.path),
      image: abs(service.image),
      provider: { '@id': BUSINESS_ID },
      areaServed: ['Ormož', 'Ptuj', 'Ljutomer', 'Prlekija', 'Štajerska'],
      ...(service.subcategories && {
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: service.title,
          itemListElement: service.subcategories.map((sub) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: sub.title, description: sub.description },
          })),
        },
      }),
    });
  }

  if (route.page === 'storitve' && !service) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Mizarske storitve',
      itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: abs(`storitve/${s.id}/`) })),
    });
  }

  if (route.page === 'galerija') {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      name: 'Galerija izdelkov MK Mizarstvo Kristjan Kosi',
      url: abs(meta.path),
      author: { '@id': BUSINESS_ID },
      associatedMedia: GALLERY_IMAGES.map((img) => ({
        '@type': 'ImageObject',
        contentUrl: abs(img.url),
        name: img.title,
        creator: { '@id': BUSINESS_ID },
      })),
    });
  }

  if (route.page === 'kontakt') {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  }
  return blocks.map(jsonld).join('\n    ');
}

function setHead(html, meta) {
  const url = abs(meta.path);
  const rep = (re, value) => {
    if (!re.test(html)) throw new Error(`prerender: head tag not found: ${re}`);
    html = html.replace(re, value);
  };
  rep(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  rep(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(meta.description)}"`);
  rep(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`);
  rep(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${esc(meta.title)}"`);
  rep(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(meta.description)}"`);
  rep(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`);
  if (meta.image) {
    rep(/<meta property="og:image" content="[^"]*" \/>\s*<meta property="og:image:width" content="\d+" \/>\s*<meta property="og:image:height" content="\d+" \/>/,
      `<meta property="og:image" content="${abs(meta.image)}" />`);
  }
  return html;
}

function write(rel, content) {
  const file = path.join(dist, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

for (const route of routes) {
  const meta = getRouteMeta(route);
  let html = setHead(template, meta);
  if (route.page !== 'domov') html = html.replace(HERO_PRELOAD, ''); // hero image is only on the home page
  html = html.replace('<!--page-jsonld-->', pageJsonLd(route, meta));
  html = html.replace('<!--app-html-->', render(meta.path));
  write(path.join(meta.path, 'index.html'), html);
  console.log(`prerendered /${meta.path}`);
}

// 404: GitHub Pages serves this for unknown URLs; the app renders client-side.
write('404.html', template
  .replace(HERO_PRELOAD, '')
  .replace('<meta name="robots" content="index, follow, max-image-preview:large" />', '<meta name="robots" content="noindex" />')
  .replace('<!--page-jsonld-->', '')
  .replace('<!--app-html-->', ''));

// sitemap.xml (with image entries for Google Images)
const imagesFor = (route) => {
  if (route.serviceId) return imagesForService(route.serviceId);
  if (route.page === 'galerija') return GALLERY_IMAGES;
  return [];
};
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes.map((route) => {
  const meta = getRouteMeta(route);
  const imgs = imagesFor(route).map((i) => `\n    <image:image><image:loc>${esc(abs(i.url))}</image:loc></image:image>`).join('');
  return `  <url>\n    <loc>${abs(meta.path)}</loc>\n    <lastmod>${today}</lastmod>${imgs}\n  </url>`;
}).join('\n')}
</urlset>
`;
write('sitemap.xml', sitemap);

// llms.txt – plain-language summary for AI assistants (https://llmstxt.org)
const llms = `# ${SITE_NAME}

> Družinsko mizarstvo iz Ormoža (Slovenija), ustanovljeno leta 2024. Izdelujemo pohištvo po meri – kuhinje, omare, vrata, lesena okna, stopnice in mize – od pogovora, izmere in 3D izrisa do lastne izdelave in strokovne montaže. Delamo v Ormožu, Prlekiji, na Ptuju, v Ljutomeru in okolici.

- Podjetje: ${SITE_NAME} (kratica MKK)
- Lastnik in direktor: Kristjan Kosi (znanje pridobil v očetovi mizarski delavnici)
- Naslov: Kolodvorska cesta 4, 2270 Ormož, Slovenija
${CONTACTS.map((c) => `- ${c.name}: tel. ${c.phone}, ${c.email}`).join('\n')}
- Davčna številka: SI 65933281
- Facebook: https://www.facebook.com/kristjan.kosi
- Instagram: https://www.instagram.com/mkk_mizarstvo/
- Spletna stran: ${SITE_URL}

## Storitve

${SERVICES.map((s) => {
  const subs = s.subcategories ? `\n${s.subcategories.map((sub) => `  - ${sub.title}: ${sub.description}`).join('\n')}` : '';
  const benefits = s.benefits ? `\n${s.benefits.map((b) => `  - ${b}`).join('\n')}` : '';
  return `- [${s.title}](${abs(`storitve/${s.id}/`)}): ${s.fullDescription || s.description}${subs}${benefits}`;
}).join('\n')}

## Pogosta vprašanja

${FAQ.map(({ q, a }) => `- **${q}** ${a}`).join('\n')}

## Strani

- [Domov](${SITE_URL})
- [O nas](${abs('o-nas/')}): zgodba podjetja
- [Storitve](${abs('storitve/')})
- [Galerija](${abs('galerija/')}): fotografije izdelanih kuhinj, omar, vrat, stopnic in miz
- [Kontakt](${abs('kontakt/')})
`;
write('llms.txt', llms);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log('sitemap.xml, llms.txt, 404.html written');
