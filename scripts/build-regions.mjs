// Builds the UAE version of the page (index-ae.html) from index.html.
// Run by scripts/netlify-build.sh on every deploy; you can also run it locally
// with `node scripts/build-regions.mjs` to preview index-ae.html.
// The text swaps live in scripts/region-ae.mjs. This never stops a deploy: if a
// swap can't find its India text it logs it and carries on.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AE, AE_SWAPS } from './region-ae.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let out = src, missing = 0;
const log = m => console.log('[region] ' + m);

for (const [from, to] of AE) {
  if (!out.includes(from)) { missing++; log('UAE: India text not found, left as is: ' + from.slice(0, 90)); continue; }
  out = out.split(from).join(to);
}
for (const [start, a, b] of AE_SWAPS) {
  const ia = out.indexOf(a), ib = out.indexOf(b);
  if (ia < 0 || ib < 0 || ib < ia) { missing++; log('UAE: could not reorder ' + a); continue; }
  const sa = out.lastIndexOf(start, ia), ea = out.indexOf('</li>', ia) + 5;
  const sb = out.lastIndexOf(start, ib), eb = out.indexOf('</li>', ib) + 5;
  if (sa < 0 || sb < ea) { missing++; log('UAE: could not reorder ' + a); continue; }
  out = out.slice(0, sa) + out.slice(sb, eb) + out.slice(ea, sb) + out.slice(sa, ea) + out.slice(eb);
}
out = out.replace('<html lang="en"', '<html lang="en" data-region="ae"');
fs.writeFileSync(path.join(root, 'index-ae.html'), out);
log('index-ae.html written (' + (AE.length + AE_SWAPS.length - missing) + ' of ' + (AE.length + AE_SWAPS.length) + ' UAE changes applied)');
