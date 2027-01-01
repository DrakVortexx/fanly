const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');
const esbuild = require('esbuild');

const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'public', 'app.src.js'), 'utf8');
const out = babel.transformSync(src, {
  filename: 'app.src.js',
  sourceType: 'script',
  presets: [['@babel/preset-env', { targets: { chrome: '30', android: '4.4' } }]]
});
fs.writeFileSync(path.join(root, 'public', 'app.js'), out.code, 'utf8');
console.log('app.js built', out.code.length);

esbuild.buildSync({
  entryPoints: [path.join(root, 'scripts', 'polyfills.entry.js')],
  bundle: true,
  minify: true,
  target: ['chrome30'],
  outfile: path.join(root, 'public', 'polyfills.js'),
  platform: 'browser'
});
console.log('polyfills.js built');
