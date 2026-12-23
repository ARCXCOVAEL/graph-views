// SPDX-License-Identifier: MPL-2.0
// Local deterministic build. No dependency download or installed state reads.
'use strict';
const fs = require('node:fs'),
  path = require('node:path'),
  crypto = require('node:crypto'),
  community = process.argv.length === 3 && process.argv[2] === '--community',
  out = community ? __dirname : process.argv[2];
if (!community) {
  if (!out || !path.isAbsolute(out) || fs.existsSync(out))
    throw Error('Use a new absolute output directory');
  fs.mkdirSync(out, { recursive: true });
}
// Community installs receive the bundle and manifest without the manual ZIP's guide.
const guidePath = path.join(__dirname, 'GUIDE.md'),
  stat = fs.lstatSync(guidePath);
if (!stat.isFile() || stat.isSymbolicLink() || stat.size > 100000)
  throw Error('Guide file refused');
const guide = fs.readFileSync(guidePath, 'utf8');
const modules = ['projection', 'config', 'storage', 'runtime', 'ui', 'main'],
  body = modules
    .map(
      (n) =>
        JSON.stringify('./' + n + '.cjs') +
        ':function(module,exports,require){\n' +
        fs.readFileSync(path.join(__dirname, n + '.cjs'), 'utf8') +
        '\n}',
    )
    .join(',\n'),
  bundle =
    "'use strict';const factories={\n" +
    '"./GUIDE.md":function(module){module.exports=' + JSON.stringify(guide) + ';},\n' +
    body +
    "\n},cache={};function local(id){if(!Object.hasOwn(factories,id))return require(id);if(cache[id])return cache[id].exports;const m={exports:{}};cache[id]=m;factories[id](m,m.exports,local);return m.exports;}module.exports=local('./main.cjs');\n";
fs.writeFileSync(path.join(out, 'main.js'), bundle, { flag: 'wx' });
// A clean Community build needs only the bundle beside the existing manifest.
if (community) return;
for (const n of ['manifest.json', 'README.md', 'GUIDE.md', 'LICENSE', 'THIRD_PARTY_NOTICES.md'])
  fs.copyFileSync(path.join(__dirname, n), path.join(out, n));
const sums = fs
  .readdirSync(out)
  .sort()
  .map(
    (n) =>
      crypto
        .createHash('sha256')
        .update(fs.readFileSync(path.join(out, n)))
        .digest('hex') +
      '  ' +
      n,
  );
fs.writeFileSync(path.join(out, 'SHA256SUMS.txt'), sums.join('\n') + '\n');
console.log(
  JSON.stringify({
    files: fs.readdirSync(out),
    bundleSHA256: crypto.createHash('sha256').update(bundle).digest('hex'),
  }),
);
