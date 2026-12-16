#!/usr/bin/env node
/* Builds one self-contained HTML file (CSS, data and scripts inlined) into dist/.
   Open it anywhere with a double-click: the offline brain works without a server. */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "public");
let html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
// keep inlined code from closing its own tag early
const safe = (code) => code.replace(/<\/(script|style)/gi, "<\\/$1");

html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, href) => `<style>\n${safe(read(href))}\n</style>`);
html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, src) => `<script>\n${safe(read(src))}\n</script>`);
if (/<script src=|<link rel="stylesheet" href="(?!https)/.test(html)) throw new Error("Something was not inlined");

const out = path.join(__dirname, "..", "dist", "love-you-3000.html");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log(`Exported ${path.relative(process.cwd(), out)} (${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
