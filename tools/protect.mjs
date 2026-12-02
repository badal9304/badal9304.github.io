// Encrypts a built case study so it can only be read with an access code.
//
// Usage (after `npm run build`, while the case study's plain text is present):
//   ACCESS_CODE=YOUR-CODE node tools/protect.mjs pil-invoicing
//
// It reads dist/work/<slug>/index.html, takes the case study body, embeds its
// images, encrypts it with AES-GCM (key from the code via PBKDF2) and writes
// public/protected/<slug>.json. The page then shows the request-access form
// until someone enters the code. Never commit the plain text or images.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';

const slug = process.argv[2];
const code = (process.env.ACCESS_CODE || '').trim().toUpperCase();
if (!slug || !code) {
  console.error('Usage: ACCESS_CODE=CODE node tools/protect.mjs <slug>');
  process.exit(1);
}

const html = readFileSync(`dist/work/${slug}/index.html`, 'utf8');
const start = html.indexOf('<div class="case-body');
const end = html.indexOf('<nav class="next"');
if (start < 0 || end < 0) throw new Error('Could not find the case study body in the built page.');
let body = html.slice(start, end).trim();

// Full-size links become a click-to-zoom on the image itself.
body = body.replace(/<a href="[^"]+" target="_blank" rel="noopener" aria-label="Open full-size screen">(<img[^>]+>)<\/a>/g, (_, img) =>
  img.replace('<img ', '<img data-zoom ')
);

// Embed every local image so nothing readable is left as a public file.
const types = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', svg: 'image/svg+xml' };
body = body.replace(/src="(\/images\/[^"]+)"/g, (_, path) => {
  const ext = path.split('.').pop().toLowerCase();
  const data = readFileSync(`public${path}`).toString('base64');
  return `src="data:${types[ext]};base64,${data}"`;
});
if (/src="\/images\//.test(body)) throw new Error('An image was left unembedded.');

const enc = new TextEncoder();
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', salt, iterations: 250000, hash: 'SHA-256' },
  base,
  { name: 'AES-GCM', length: 256 },
  false,
  ['encrypt']
);
const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(body)));
const b64 = (u8) => Buffer.from(u8).toString('base64');

mkdirSync('public/protected', { recursive: true });
writeFileSync(
  `public/protected/${slug}.json`,
  JSON.stringify({ v: 1, iterations: 250000, salt: b64(salt), iv: b64(iv), data: b64(cipher) })
);
console.log(`Encrypted ${slug}: ${(cipher.length / 1024).toFixed(0)} KB`);
