import sharp from 'sharp';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceImage = path.join(__dirname, '../src/assets/images/logoh.jpg');
const outputDir = path.join(__dirname, '../public');

const sizes = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'favicon-48x48.png', size: 48 },
  { name: 'favicon-96x96.png', size: 96 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'icon-192x192.png', size: 192 },
  { name: 'icon-512x512.png', size: 512 }
];

async function generateFavicons() {
  try {
    console.log('Generating favicons from:', sourceImage);

    // Remove the white border around the logo so it fills the square icon.
    const trimmed = await sharp(sourceImage).trim({ threshold: 10 }).toBuffer();

    for (const { name, size } of sizes) {
      const outputPath = path.join(outputDir, name);
      await sharp(trimmed)
        .resize(size, size, {
          fit: 'contain',
          position: 'centre',
          background: '#ffffff'
        })
        .png()
        .toFile(outputPath);
      console.log(`✓ Generated ${name} (${size}x${size})`);
    }

    const icoSizes = [16, 32, 48];
    const pngIcons = await Promise.all(
      icoSizes.map((size) => fs.readFile(path.join(outputDir, `favicon-${size}x${size}.png`)))
    );
    const icoHeader = Buffer.alloc(6 + pngIcons.length * 16);
    icoHeader.writeUInt16LE(0, 0);
    icoHeader.writeUInt16LE(1, 2);
    icoHeader.writeUInt16LE(pngIcons.length, 4);

    let imageOffset = icoHeader.length;
    pngIcons.forEach((png, index) => {
      const entryOffset = 6 + index * 16;
      const size = icoSizes[index];
      icoHeader.writeUInt8(size, entryOffset);
      icoHeader.writeUInt8(size, entryOffset + 1);
      icoHeader.writeUInt8(0, entryOffset + 2);
      icoHeader.writeUInt8(0, entryOffset + 3);
      icoHeader.writeUInt16LE(1, entryOffset + 4);
      icoHeader.writeUInt16LE(32, entryOffset + 6);
      icoHeader.writeUInt32LE(png.length, entryOffset + 8);
      icoHeader.writeUInt32LE(imageOffset, entryOffset + 12);
      imageOffset += png.length;
    });

    await fs.writeFile(path.join(outputDir, 'favicon.ico'), Buffer.concat([icoHeader, ...pngIcons]));
    console.log('✓ Generated favicon.ico (16x16, 32x32 and 48x48)');
    
    console.log('All favicons generated successfully!');
  } catch (error) {
    console.error('Error generating favicons:', error);
    process.exit(1);
  }
}

generateFavicons();
