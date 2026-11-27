// Checks only the standalone static export; requires no npm dependencies.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..', 'web');
const pages = fs.readdirSync(root).filter(name => name.endsWith('.html'));
const errors = [];
if (!pages.includes('index.html')) errors.push('Missing index.html');
for (const name of pages) {
  const html = fs.readFileSync(path.join(root, name), 'utf8');
  if (!html.includes('静态演示')) errors.push(`${name}: missing demo label`);
  for (const match of html.matchAll(/(?:href|src)=["']([^"']+)["']/g)) {
    const url = match[1];
    if (/^(?:https?:|\/\/|data:|#|mailto:)/i.test(url)) continue;
    if (url.startsWith('/')) errors.push(`${name}: absolute path breaks project Pages: ${url}`);
    const target = path.resolve(root, url.split(/[?#]/)[0]);
    if (!target.startsWith(root + path.sep) || !fs.existsSync(target)) {
      errors.push(`${name}: missing or unsafe local reference ${url}`);
    }
  }
  if (/localhost|127\.0\.0\.1|trycloudflare\.com/.test(html)) errors.push(`${name}: temporary/local URL found`);
}
const script = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
new vm.Script(script, { filename: 'app.js' });
for (const match of script.matchAll(/['"]([\w-]+\.html)['"]/g)) {
  if (!fs.existsSync(path.join(root, match[1]))) errors.push(`Missing route: ${match[1]}`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`PASS: ${pages.length} static pages, local assets, demo labels, JavaScript and route targets.`);
