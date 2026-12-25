import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const wwwDir = path.join(root, 'www');

fs.rmSync(wwwDir, { recursive: true, force: true });
fs.mkdirSync(wwwDir, { recursive: true });

const filesToCopy = [
  'index.html',
  'styles.css',
  'app.js',
  'effects.js',
  'admob-bridge.js',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'signs.js',
  'content.js',
  'extra_content.js'
];

for (const file of filesToCopy) {
  const src = path.join(root, file);
  const dest = path.join(wwwDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
  }
}

console.log('www/ klasoru Android paketi icin hazirlandi.');
