import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const SITE_URL = 'https://freeqrhub-project.vercel.app';

const pages = {
  'generator': { title: 'Free URL QR Code Generator | FreeQRHub', description: 'Generate a free URL QR code instantly. Create a customizable code to share any website.', canonical: '/url-qr-code-generator' },
  'url-qr-code-generator': { title: 'Free URL QR Code Generator | FreeQRHub', description: 'Generate a free URL QR code instantly. Create a customizable code to share any website.', canonical: '/url-qr-code-generator' },
  'text-qr-code-generator': { title: 'Free Text QR Code Generator | FreeQRHub', description: 'Create a free QR code that shares a text message when scanned. Simple and easy to use.', canonical: '/text-qr-code-generator' },
  'email-qr-code-generator': { title: 'Free Email QR Code Generator | FreeQRHub', description: 'Generate an email QR code with a pre-filled recipient, subject and message.', canonical: '/email-qr-code-generator' },
  'phone-qr-code-generator': { title: 'Free Phone QR Code Generator | FreeQRHub', description: 'Create a phone QR code so people can call you by scanning it with their smartphone.', canonical: '/phone-qr-code-generator' },
  'sms-qr-code-generator': { title: 'Free SMS QR Code Generator | FreeQRHub', description: 'Generate an SMS QR code with a pre-filled phone number and message.', canonical: '/sms-qr-code-generator' },
  'wifi-qr-code-generator': { title: 'Free WiFi QR Code Generator | FreeQRHub', description: 'Create a WiFi QR code so guests can connect without typing a network password.', canonical: '/wifi-qr-code-generator' },
  'vcard-qr-code-generator': { title: 'Free vCard QR Code Generator | FreeQRHub', description: 'Generate a vCard QR code to share contact details from a digital business card.', canonical: '/vcard-qr-code-generator' },
  'location-qr-code-generator': { title: 'Free Location QR Code Generator | FreeQRHub', description: 'Create a location QR code to share a place or map location with others.', canonical: '/location-qr-code-generator' },
  'instagram-qr-code-generator': { title: 'Free Instagram QR Code Generator | FreeQRHub', description: 'Create a free Instagram QR code to share your profile instantly. Customize your code and download it.', canonical: '/instagram-qr-code-generator' },
  'facebook-qr-code-generator': { title: 'Free Facebook QR Code Generator | FreeQRHub', description: 'Create a free Facebook QR code to share your profile instantly. Customize your code and download it.', canonical: '/facebook-qr-code-generator' },
  'whatsapp-qr-code-generator': { title: 'Free WhatsApp QR Code Generator | FreeQRHub', description: 'Create a free WhatsApp QR code so people can connect with you instantly.', canonical: '/whatsapp-qr-code-generator' },
  'youtube-qr-code-generator': { title: 'Free YouTube QR Code Generator | FreeQRHub', description: 'Create a free YouTube QR code to share your channel or video instantly.', canonical: '/youtube-qr-code-generator' },
  'tiktok-qr-code-generator': { title: 'Free TikTok QR Code Generator | FreeQRHub', description: 'Create a free TikTok QR code to share your profile instantly.', canonical: '/tiktok-qr-code-generator' },
  'linkedin-qr-code-generator': { title: 'Free LinkedIn QR Code Generator | FreeQRHub', description: 'Create a free LinkedIn QR code to share your professional profile instantly.', canonical: '/linkedin-qr-code-generator' },
  'twitter-qr-code-generator': { title: 'Free X Twitter QR Code Generator | FreeQRHub', description: 'Create a free X (Twitter) QR code to share your profile instantly.', canonical: '/twitter-qr-code-generator' },
  'pinterest-qr-code-generator': { title: 'Free Pinterest QR Code Generator | FreeQRHub', description: 'Create a free Pinterest QR code to share your profile instantly.', canonical: '/pinterest-qr-code-generator' },
  'payment-qr-code-generator': { title: 'Free Payment QR Code Generator | FreeQRHub', description: 'Create a payment QR code to share your payment link with customers.', canonical: '/payment-qr-code-generator' },
};

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

function upsertMeta(html, attribute, key, content) {
  const pattern = new RegExp('<meta[^>]*' + attribute + '="' + key + '"[^>]*>', 'i');
  const tag = '<meta ' + attribute + '="' + key + '" content="' + escapeAttribute(content) + '" />';
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace('</head>', '  ' + tag + '\n</head>');
}

function buildHtml(template, page) {
  const canonicalUrl = SITE_URL + page.canonical;
  let html = template.replace(/<title>.*?<\/title>/i, '<title>' + page.title + '</title>');
  html = upsertMeta(html, 'name', 'description', page.description);
  html = upsertMeta(html, 'property', 'og:title', page.title);
  html = upsertMeta(html, 'property', 'og:description', page.description);
  html = upsertMeta(html, 'property', 'og:url', canonicalUrl);
  html = upsertMeta(html, 'name', 'twitter:title', page.title);
  html = upsertMeta(html, 'name', 'twitter:description', page.description);

  const canonicalTag = '<link rel="canonical" href="' + canonicalUrl + '" />';
  const canonicalPattern = /<link[^>]*rel="canonical"[^>]*>/i;
  html = canonicalPattern.test(html)
    ? html.replace(canonicalPattern, canonicalTag)
    : html.replace('</head>', '  ' + canonicalTag + '\n</head>');

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: page.title.replace(' | FreeQRHub', ''),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    url: canonicalUrl,
  };
  const schemaTag = '<script type="application/ld+json" id="route-software-schema">' +
    JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>';
  html = html.replace('</head>', '  ' + schemaTag + '\n</head>');
  return html;
}

const template = await readFile(path.join(DIST_DIR, 'index.html'), 'utf8');

for (const [route, page] of Object.entries(pages)) {
  const routeDir = path.join(DIST_DIR, route);
  await mkdir(routeDir, { recursive: true });
  await writeFile(path.join(routeDir, 'index.html'), buildHtml(template, page), 'utf8');
}

console.log('Generated route-specific SEO HTML for ' + Object.keys(pages).length + ' generator routes.');
