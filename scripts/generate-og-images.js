import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { servicePages } from '../src/data/servicePages.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const ogDir = path.join(publicDir, 'og');
const brandDir = path.join(publicDir, 'brand');

fs.mkdirSync(ogDir, { recursive: true });
fs.mkdirSync(brandDir, { recursive: true });

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

async function makeOgImage(sourceRelative, outputName) {
  const source = path.join(publicDir, sourceRelative.replace(/^\//, ''));
  if (!fs.existsSync(source)) {
    throw new Error(`Missing source image: ${source}`);
  }

  await sharp(source)
    .resize(OG_WIDTH, OG_HEIGHT, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 82, progressive: true, mozjpeg: true })
    .toFile(path.join(ogDir, outputName));

  console.log(`OG image: public/og/${outputName}`);
}

await makeOgImage(
  '/real/tents-marquees/44-stretch-tent-and-reception-setup.webp',
  'bafethu-events-hire-gweru.jpg'
);

for (const page of servicePages) {
  await makeOgImage(page.hero.src, `${page.slug}.jpg`);
}

const logoSrc = path.join(rootDir, 'src/assets/images/logoh.jpg');
const meta = await sharp(logoSrc).metadata();
console.log(`Logo source: ${meta.width}x${meta.height}`);

for (const width of [320, 640]) {
  await sharp(logoSrc)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 88, effort: 6 })
    .toFile(path.join(brandDir, `logo-${width}.webp`));
  console.log(`Logo: public/brand/logo-${width}.webp`);
}

console.log('Asset generation complete.');
