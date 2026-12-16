#!/usr/bin/env node
// GhostOS build — assembles src/ into the single playable index.html.
//
//   node build.js          write index.html
//   node build.js --check  exit 1 if index.html is not up to date with src/
//
// The template src/index.template.html contains include lines:
//   /* @include style.css */      a file, path relative to src/
//   // @include js/*.js           every .js file of a folder, in name order
// Each include line is replaced by the file contents. The JS modules are
// plain scripts sharing the global scope, so their order matters: they are
// numbered (01-, 02-...) and concatenated in that order.

'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'index.html');

const read = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');

function expand(pattern) {
  if (!pattern.includes('*')) return [pattern];
  const dir = path.posix.dirname(pattern);
  const ext = path.posix.extname(pattern);
  return fs.readdirSync(path.join(SRC, dir))
    .filter((f) => f.endsWith(ext))
    .sort()
    .map((f) => path.posix.join(dir, f));
}

function build() {
  const INCLUDE = /^[ \t]*(?:\/\*|\/\/|<!--)\s*@include\s+(\S+)\s*(?:\*\/|-->)?[ \t]*$/;
  const out = [];
  for (const line of read(path.join(SRC, 'index.template.html')).split('\n')) {
    const m = line.match(INCLUDE);
    if (!m) { out.push(line + '\n'); continue; }
    const files = expand(m[1]);
    if (!files.length) throw new Error(`@include ${m[1]}: no file matches`);
    for (const f of files) {
      const txt = read(path.join(SRC, f));
      out.push(txt.endsWith('\n') ? txt : txt + '\n');
    }
  }
  // The template ends with a newline, so split() leaves one extra empty line.
  return out.join('').replace(/\n\n$/, '\n');
}

const html = build();

if (process.argv.includes('--check')) {
  const cur = fs.existsSync(OUT) ? read(OUT) : '';
  if (cur !== html) {
    console.error('index.html is out of date: run "node build.js".');
    process.exit(1);
  }
  console.log('index.html is up to date.');
} else {
  fs.writeFileSync(OUT, html);
  const kb = (Buffer.byteLength(html) / 1024).toFixed(0);
  console.log(`index.html written (${kb} KB).`);
}
