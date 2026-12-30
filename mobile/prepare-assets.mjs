import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const here=dirname(fileURLToPath(import.meta.url)),root=resolve(here,'..'),out=resolve(here,'www');
const allow=[
 'index.html',
 'games/fish-camp/Frontier Works.html',
 'games/goldworks/Goldworks.html',
 'games/lane-lab/Lane Lab.html'
];
// Intentionally package only the executable original games. No public site,
// network service, analytics, API keys, private files, test data or Git metadata.
const assets=new Map();
for (const name of allow) {
 const bytes=await readFile(resolve(root,name));
 const html=bytes.toString('utf8');
 if (/<(?:script|iframe)[^>]*\bsrc\s*=\s*["']https?:/i.test(html)||/<link[^>]*\bhref\s*=\s*["']https?:/i.test(html)||/\b(?:fetch|WebSocket|XMLHttpRequest)\s*\(/.test(html))
  throw Error('Unexpected network dependency in '+name);
 for (const match of html.matchAll(/(?:href|src|path)\s*[:=]\s*["']([^"']+\.html)["']/g)) {
  const target=relative(root,resolve(dirname(resolve(root,name)),decodeURIComponent(match[1]))).replaceAll('\\','/');
  if (!allow.includes(target)) throw Error('Missing packaged navigation: '+name+' -> '+target);
 }
 assets.set(name,bytes);
}
await rm(out,{recursive:true,force:true});
const manifest=[];
for (const [name,bytes] of assets) {
 const dest=resolve(out,name);
 await mkdir(dirname(dest),{recursive:true});await writeFile(dest,bytes);
 manifest.push({path:name,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')});
}
await writeFile(resolve(out,'asset-manifest.json'),JSON.stringify({version:1,files:manifest},null,2)+'\n');
console.log('Prepared '+manifest.length+' offline game assets ('+manifest.reduce((n,x)=>n+x.bytes,0)+' bytes). No external resources.');
