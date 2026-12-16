#!/usr/bin/env node
// Ask FRIDAY from the terminal:  npm run ask -- "who is doctor doom"
// With no question, starts an interactive chat.
const readline = require("readline");
const loadKB = require("./load-kb");
const { Engine } = require("../public/js/engine.js");
const eng = new Engine(loadKB());
const toText = (html) => html.replace(/<li>/g, "\n  • ").replace(/<\/(p|h3|div|ul|ol)>/g, "\n").replace(/<[^>]+>/g, "")
  .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\n\s*\n+/g, "\n").trim();
let ctx = {};
function reply(q) {
  const r = eng.answer(q, ctx);
  if (r.entityId) ctx = { lastId: r.entityId };
  console.log("\n" + toText(r.html) + (r.quiz ? "\n" + r.quiz.options.map((o, i) => `  ${i + 1}. ${o}`).join("\n") + `\n  (answer: ${r.quiz.answer + 1})` : "") + "\n");
}
const q = process.argv.slice(2).join(" ");
if (q) reply(q);
else {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, prompt: "you › " });
  console.log("FRIDAY here 💚 Ask me anything Marvel (Ctrl+C to quit).");
  rl.prompt();
  rl.on("line", (l) => { if (l.trim()) reply(l); rl.prompt(); });
}
