#!/usr/bin/env node
// Build sitemap.xml from the .html files in a folder (no dependencies).
// Usage: node make-sitemap.mjs <site-folder> https://www.example.com > <site-folder>/sitemap.xml
import { readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const [root = '.', base = 'https://www.example.com'] = process.argv.slice(2);
const SKIP = new Set(['node_modules', '.git', 'admin', 'private']);
const urls = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name) || name.startsWith('.')) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (name.endsWith('.html') && name !== '404.html') {
      let path = '/' + relative(root, p).split(sep).join('/');
      path = path.replace(/index\.html$/, '');
      urls.push({ loc: base.replace(/\/$/, '') + path, lastmod: st.mtime.toISOString().slice(0, 10) });
    }
  }
})(root);
urls.sort((a, b) => a.loc.localeCompare(b.loc));
console.log('<?xml version="1.0" encoding="UTF-8"?>');
console.log('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
for (const u of urls) console.log(`  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`);
console.log('</urlset>');
