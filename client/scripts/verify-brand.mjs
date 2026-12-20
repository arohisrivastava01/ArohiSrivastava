import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

const publicLogo = resolve('public', 'brand-logo.png');
const distLogo = resolve('dist', 'brand-logo.png');
const sourceLogo = resolve('src', 'assets', 'brand-logo.png');

if (!existsSync(publicLogo)) throw new Error('Missing public brand-logo.png');
if (!existsSync(distLogo)) throw new Error('Missing dist brand-logo.png');
if (!existsSync(sourceLogo)) throw new Error('Missing src assets brand-logo.png');

const hash = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');
const publicHash = hash(publicLogo);
const distHash = hash(distLogo);
if (publicHash !== distHash) throw new Error('dist brand-logo.png differs from public brand-logo.png');
if (publicHash !== hash(sourceLogo)) throw new Error('src brand-logo.png differs from public brand-logo.png');

for (const file of ['public/logo.svg', 'public/favicon.svg', 'public/social-preview.svg']) {
  if (existsSync(resolve(file))) throw new Error(`Deprecated logo asset remains: ${file}`);
}

const sourceFiles = ['index.html', 'src/components/Logo.jsx', 'public/site.webmanifest'];
const forbidden = ['<svg', '<path', '<text', 'logo.svg', 'favicon.svg', 'data:image/svg+xml', 'AA'];
for (const file of sourceFiles) {
  const content = readFileSync(resolve(file), 'utf8');
  for (const marker of forbidden) {
    if (file !== 'src/components/Logo.jsx' || marker !== 'AA') {
      if (content.includes(marker)) throw new Error(`Forbidden logo marker "${marker}" in ${file}`);
    }
  }
}

console.log('Brand logo verification passed.');
