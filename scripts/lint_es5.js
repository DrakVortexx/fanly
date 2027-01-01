const fs = require('fs');
const acorn = require('acorn');
const files = ['public/app.js', 'public/polyfills.js'];
let ok = true;
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  try {
    acorn.parse(src, { ecmaVersion: 5, sourceType: 'script' });
    console.log('OK (ES5):', f);
  } catch (e) {
    console.error('ES5 parse error in', f + ':', e.message);
    ok = false;
  }
}
process.exit(ok ? 0 : 1);
