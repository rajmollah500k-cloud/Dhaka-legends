const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'www');
const dest = path.join(__dirname, '..', 'dist');
fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(dest, { recursive: true });

function copyDir(s, d) {
  fs.mkdirSync(d, { recursive: true });
  for (const name of fs.readdirSync(s)) {
    const sp = path.join(s, name);
    const dp = path.join(d, name);
    const st = fs.statSync(sp);
    if (st.isDirectory()) copyDir(sp, dp);
    else fs.copyFileSync(sp, dp);
  }
}
copyDir(src, dest);
console.log('Build complete: dist/ ready (static web assets).');
