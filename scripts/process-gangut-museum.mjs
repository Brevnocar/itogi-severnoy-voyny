// Process real museum/archive materials used by the Gangut map.
// Originals live locally in _downloads/museum/ (not shipped); compressed WebP
// assets are written to src/assets/gangut/ and bundled by Vite.
//
// Sources:
//  - Maurice Baquoy, "Zeeslag bij Hangö, 1714" (RP-P-1965-388), Rijksmuseum, CC0
//  - Jacob Hägg, "Lavering: Elefanten" (1910, 1978:31:5), Sjöhistoriska museet, PD
//
// Usage: node scripts/process-gangut-museum.mjs
import { mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SRC = resolve(ROOT, '_downloads', 'museum');
const OUT = resolve(ROOT, 'src', 'assets', 'gangut');
mkdirSync(OUT, { recursive: true });

const engraving = resolve(SRC, 'zeeslag-hango-1714-rijksmuseum.jpg');
const elefanten = resolve(SRC, 'lavering-elefanten-1910.jpg');

for (const [label, file] of [
  ['Rijksmuseum engraving', engraving],
  ['Sjöhistoriska Elefanten drawing', elefanten],
]) {
  if (!existsSync(file)) {
    console.error(`Missing ${label}: ${file}`);
    console.error('Download the originals into _downloads/museum/ first.');
    process.exit(1);
  }
}

// Full period engraving: 1600px wide is enough for the scheme card/modal.
await sharp(engraving)
  .resize({ width: 1600, withoutEnlargement: true })
  .webp({ quality: 82, effort: 5 })
  .toFile(resolve(OUT, 'engraving-baquo.webp'));

// Enlarged fragments of the same engraving for the fleet key / close-ups.
await sharp(engraving)
  .extract({ left: 900, top: 3000, width: 2400, height: 1080 })
  .resize({ width: 1100 })
  .webp({ quality: 84, effort: 5 })
  .toFile(resolve(OUT, 'detail-galleys.webp'));

await sharp(engraving)
  .extract({ left: 2600, top: 1200, width: 1600, height: 1500 })
  .resize({ width: 950 })
  .webp({ quality: 84, effort: 5 })
  .toFile(resolve(OUT, 'detail-swedish.webp'));

// 1910 museum wash drawing: pram "Elefanten" surrounded by Russian galleys.
await sharp(elefanten)
  .resize({ width: 1200, withoutEnlargement: true })
  .webp({ quality: 82, effort: 5 })
  .toFile(resolve(OUT, 'lavering-elefanten.webp'));

console.log('Done -> src/assets/gangut (museum assets)');
