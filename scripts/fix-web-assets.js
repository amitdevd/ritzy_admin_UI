/**
 * Netlify (and some other hosts) skip folders named "node_modules" when uploading.
 * Expo puts icon fonts and images under dist/assets/node_modules/..., so after export
 * we rename that folder to dist/assets/vendor and update every reference to it.
 */
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const from = path.join(dist, 'assets', 'node_modules');
const to = path.join(dist, 'assets', 'vendor');

if (!fs.existsSync(from)) {
  console.log('fix-web-assets: nothing to do');
  process.exit(0);
}
fs.rmSync(to, { recursive: true, force: true });
fs.renameSync(from, to);

let changed = 0;
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (/\.(js|html|json|css|map)$/.test(entry.name)) {
      const text = fs.readFileSync(p, 'utf8');
      const next = text.split('/assets/node_modules/').join('/assets/vendor/');
      if (next !== text) {
        fs.writeFileSync(p, next);
        changed++;
      }
    }
  }
})(dist);
console.log(`fix-web-assets: moved assets/node_modules -> assets/vendor, updated ${changed} file(s)`);
