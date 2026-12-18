import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const SITE_URL = 'https://freeqrhub-project.vercel.app';

const pages = {
  'url-qr-code-generator': {
    title: 'Free URL QR Code Generator | FreeQRHub',
    description: 'Generate free URL QR codes instantly. Create customizable QR codes for websites and download in PNG, SVG or PDF.',
    canonical: '/url-qr-code-generator',
  },
  'generator': {
    title: 'Free URL QR Code Generator | FreeQRHub',
    description: 'Generate free URL QR codes instantly. Create customizable QR codes for websites and download in PNG, SVG or PDF.',
    canonical: '/url-qr-code-generator',
  },
  'text-qr-code-generator': {
    title: 'Free Text QR Code Generator | FreeQRHub',
    description: 'Create QR codes for plain text messages. Free, customizable and downloadable in PNG, SVG and PDF.',
    canonical: '/text-qr-code-generator',
  },
  'email-qr-code-generator': {
    title: 'Free Email QR Code Generator | FreeQRHub',
    description: 'Generate email QR codes with pre-filled recipient, subject and message. Free and easy to use.',
    canonical: '/email-qr-code-generator',
  },
  'phone-qr-code-generator': {
    title: 'Free Phone QR Code Generator | FreeQRHub',
    description: 'Create click-to-call phone QR codes instantly. Download high-quality PNG, SVG and PDF files.',
    canonical: '/phone-qr-code-generator',
  },
  'sms-qr-code-generator': {
    title: 'Free SMS QR Code Generator | FreeQRHub',
    description: 'Generate SMS QR codes with pre-filled phone numbers and messages. Fast, free and secure.',
    canonical: '/sms-qr-code-generator',
  },
  'wifi-qr-code-generator': {
    title: 'Free WiFi QR Code Generator | FreeQRHub',
    description: 'Create WiFi QR codes so users can connect instantly without typing passwords.',
    canonical: '/wifi-qr-code-generator',
  },
  'vcard-qr-code-generator': {
    title: 'Free vCard QR Code Generator | FreeQRHub',
    description: 'Generate professional vCard QR codes for business cards and contact sharing.',
    canonical: '/vcard-qr-code-generator',
  },
  'location-qr-code-generator': {
    title: 'Free Location QR Code Generator | FreeQRHub',
    description: 'Create GPS location QR codes for Google Maps and navigation.',
    canonical: '/location-qr-code-generator',
  },
  'instagram-qr-code-generator': {
    title: 'Free Instagram QR Code Generator | FreeQRHub',
    description: 'Create a free Instagram QR code to share your profile instantly. Generate customizable Instagram QR codes and download them in PNG, SVG or PDF.',
    canonical: '/instagram-qr-code-generator',
  },
  'facebook-qr-code-generator': {
    title: 'Free Facebook QR Code Generator | FreeQRHub',
    description: 'Create a free Facebook QR code to share your profile instantly. Generate customizable Facebook QR codes and download them in PNG, SVG or PDF.',
    canonical: '/facebook-qr-code-generator',
  },
  'whatsapp-qr-code-generator': {
    title: 'Free WhatsApp QR Code Generator | FreeQRHub',
    description: 'Create a free WhatsApp QR code to let people connect with you instantly. Generate customizable WhatsApp QR codes and download them in PNG, SVG or PDF.',
    canonical: '/whatsapp-qr-code-generator',
  },
  'youtube-qr-code-generator': {
    title: 'Free YouTube QR Code Generator | FreeQRHub',
    description: 'Create a free YouTube QR code to share your channel instantly. Generate customizable YouTube QR codes and download them in PNG, SVG or PDF.',
    canonical: '/youtube-qr-code-generator',
  },
  'tiktok-qr-code-generator': {
    title: 'Free TikTok QR Code Generator | FreeQRHub',
    description: 'Create a free TikTok QR code to share your profile instantly. Generate customizable TikTok QR codes and download them in PNG, SVG or PDF.',
    canonical: '/tiktok-qr-code-generator',
  },
  'linkedin-qr-code-generator': {
    title: 'Free LinkedIn QR Code Generator | FreeQRHub',
    description: 'Create a free LinkedIn QR code to share your professional profile instantly. Generate customizable LinkedIn QR codes and download them in PNG, SVG or PDF.',
    canonical: '/linkedin-qr-code-generator',
  },
  'twitter-qr-code-generator': {
    title: 'Free X Twitter QR Code Generator | FreeQRHub',
    description: 'Create a free X Twitter QR code to share your profile instantly. Generate customizable X Twitter QR codes and download them in PNG, SVG or PDF.',
    canonical: '/twitter-qr-code-generator',
  },
  'pinterest-qr-code-generator': {
    title: 'Free Pinterest QR Code Generator | FreeQRHub',
    description: 'Create a free Pinterest QR code to share your profile instantly. Generate customizable Pinterest QR codes and download them in PNG, SVG or PDF.',
    canonical: '/pinterest-qr-code-generator',
  },
  'payment-qr-code-generator': {
    title: 'Free Payment QR Code Generator | FreeQRHub',
    description: 'Create a free payment QR code for your payment link. Generate customizable payment QR codes and download them in PNG, SVG or PDF.',
    canonical: '/payment-qr-code-generator',
  },
};

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

function upsertMeta(html, attribute, key, content) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const tagPattern = new RegExp(`<meta\\s+[^>]*${attribute}=["']${escapedKey}["'][^>]*>`, 'i');
  const tag = `<meta ${attribute}="${escapeAttribute(key)}" content="${escapeAttribute(content)}" />`;
  if (tagPattern.test(html)) return html.replace(tagPattern, tag);
  return html.replace('</head>', `  ${tag}\\n  </head>`);
}

function buildHtml(template, page) {
  const canonicalUrl = `${SITE_URL}${page.canonical}`;
  let html = template.replace(/<title>[\\s\\S]*?<\\/title>/i, `<title>${page.title}</title>`);
  html = upsertMeta(html, 'name', 'description', page.description);
  html = upsertMeta(html, 'property', 'og:title', page.title);
  html = upsertMeta(html, 'property', 'og:description', page.description);
  html = upsertMeta(html, 'property', 'og:url', canonicalUrl);
  html = upsertMeta(html, 'name', 'twitter:title', page.title);
  html = upsertMeta(html, 'name', 'twitter:description', page.description);

  const canonicalTag = `<link rel="canonical" href="${canonicalUrl}" />`;
  const canonicalPattern = /<link\\s+[^>]*rel=["']canonical["'][^>]*>/i;
  if (canonicalPattern.test(html)) html = html.replace(canonicalPattern, canonicalTag);
  else html = html.replace('</head>', `  ${canonicalTag}\\n  </head>`);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: page.title.replace(' | FreeQRHub', ''),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    url: canonicalUrl,
  };
  const schemaTag = `<script type="application/ld+json" id="route-software-schema">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`;
  html = html.replace('</head>', `  ${schemaTag}\\n  </head>`);
  return html;
}

const template = await readFile(path.join(DIST_DIR, 'index.html'), 'utf8');

for (const [route, page] of Object.entries(pages)) {
  const routeDir = path.join(DIST_DIR, route);
  await mkdir(routeDir, { recursive: true });
  await writeFile(path.join(routeDir, 'index.html'), buildHtml(template, page), 'utf8');
}

console.log(`Generated route-specific SEO HTML for ${Object.keys(pages).length} generator routes.`);
