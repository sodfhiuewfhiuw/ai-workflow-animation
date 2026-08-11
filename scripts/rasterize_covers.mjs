import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const dirUrl = new URL('../public/covers/', import.meta.url);
const dir = fileURLToPath(dirUrl);
const names = (await readdir(dir)).filter((name) => name.endsWith('.svg'));
for (const name of names) {
  const input = join(dir, name);
  const output = join(dir, name.replace(/\.svg$/, '.webp'));
  await sharp(input, { density: 160 }).resize(1400, 820).webp({ quality: 90 }).toFile(output);
}
console.log(`converted=${names.length}`);
