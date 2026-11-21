// compress-images.mjs  — run once: node compress-images.mjs
import sharp from 'sharp';
import { readdirSync, statSync, mkdirSync } from 'fs';
import { join, extname, basename } from 'path';

const SRC = './public/images';
const OUT = './public/images'; // overwrite in-place with optimised versions

const configs = {
  'hero-couple.jpg': { width: 1920, quality: 82 },
  'bride-portrait.jpg': { width: 800, quality: 82 },
  'groom-portrait.jpg': { width: 800, quality: 82 },
  'couple-1.jpg': { width: 1200, quality: 80 },
  'couple-2.jpg': { width: 1000, quality: 80 },
  'couple-3.jpg': { width: 1200, quality: 80 },
  'couple-4.jpg': { width: 1000, quality: 80 },
  'couple-5.jpg': { width: 1200, quality: 80 },
  'bride-1.jpg': { width: 900, quality: 82 },
  'bride-2.jpg': { width: 900, quality: 82 },
  'groom-1.jpg': { width: 900, quality: 82 },
  'groom-2.jpg': { width: 900, quality: 82 },
  'bride-family.jpg': { width: 1200, quality: 80 },
  'groom-family.jpg': { width: 1200, quality: 80 },
  'haldi.jpg': { width: 900, quality: 83 },
  'mehendhi_sangeet.jpg': { width: 900, quality: 83 },
};

let totalSaved = 0;

for (const [file, cfg] of Object.entries(configs)) {
  const src = join(SRC, file);
  const tmp = join(SRC, '__tmp_' + file);
  try {
    const before = statSync(src).size;
    await sharp(src)
      .resize({ width: cfg.width, withoutEnlargement: true })
      .jpeg({ quality: cfg.quality, mozjpeg: true, progressive: true })
      .toFile(tmp);
    const after = statSync(tmp).size;
    // replace original
    const { renameSync } = await import('fs');
    renameSync(tmp, src);
    const saved = ((before - after) / 1024 / 1024).toFixed(1);
    totalSaved += (before - after);
    console.log(`✅ ${file.padEnd(28)} ${(before / 1024 / 1024).toFixed(1)}MB → ${(after / 1024 / 1024).toFixed(1)}MB  (saved ${saved}MB)`);
  } catch (e) {
    console.warn(`⚠️  Skipped ${file}: ${e.message}`);
  }
}

console.log(`\n🎉 Total saved: ${(totalSaved / 1024 / 1024).toFixed(1)} MB`);
