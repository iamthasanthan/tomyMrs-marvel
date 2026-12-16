#!/usr/bin/env node
// Checks the knowledge base is consistent, then quizzes FRIDAY's brain with real questions.
const loadKB = require("./load-kb");
const { Engine } = require("../public/js/engine.js");

const kb = loadKB();
const eng = new Engine(kb, { userName: "Babe" });
let fails = 0;
const fail = (m) => { fails++; console.log("  ✗ " + m); };

// ---- 1. data integrity ----
const ids = new Map();
for (const group of ["characters", "movies", "series", "concepts"]) {
  for (const x of kb[group]) {
    if (ids.has(x.id)) fail(`duplicate id ${x.id}`);
    ids.set(x.id, group);
  }
}
for (const c of kb.characters) {
  for (const [id] of c.rels || []) if (!ids.has(id)) fail(`${c.id} rel -> missing ${id}`);
  for (const f of ["name", "actor", "bio", "powers", "status", "first"]) if (!c[f]) fail(`${c.id} missing ${f}`);
}
for (const m of [...kb.movies, ...kb.series]) for (const id of m.cast || []) if (!ids.has(id)) fail(`${m.id} cast -> missing ${id}`);
for (const c of kb.concepts) for (const id of c.related || []) if (!ids.has(id)) fail(`${c.id} related -> missing ${id}`);
for (const t of kb.doomsday.teams) for (const id of t.members) if (!ids.has(id)) fail(`team ${t.name} -> missing ${id}`);
for (const id of [...kb.doomsday.essentials, ...kb.doomsday.speedRun]) if (!ids.has(id)) fail(`watchlist -> missing ${id}`);
for (const q of kb.quiz) if (!(q.answer >= 0 && q.answer < q.options.length)) fail(`bad quiz answer: ${q.q}`);
console.log(`Knowledge base: ${kb.characters.length} characters, ${kb.movies.length} movies, ${kb.series.length} shows, ${kb.concepts.length} concepts, ${kb.doomsday.faq.length} Doomsday FAQs, ${kb.quiz.length} quiz questions.`);

// ---- 2. question answering ----
// [question, expected entity id (or null), text that must appear in the answer (optional)]
const CASES = [
  ["who is doctor doom", "doctor-doom"],
  ["Who's Doom??", "doctor-doom"],
  ["why does doom look like tony stark", null, "Robert Downey Jr."],
  ["is yelena in doomsday", "yelena-belova", "confirmed"],
  ["who plays gambit", "gambit", "Channing Tatum"],
  ["what are wanda's powers", "wanda-maximoff", "Chaos magic"],
  ["is bucky alive", "bucky-barnes", "Congressman"],
  ["is natasha dead", "natasha-romanoff", "Endgame"],
  ["how is loki related to thor", null, "adopted brother"],
  ["what happens in endgame", "avengers-endgame"],
  ["post credits of thunderbolts*", "thunderbolts", "Fantastic Four"],
  ["what is an incursion", null, "collide"],
  ["what is the tva", "tva"],
  ["who's in doomsday", null, "X-Men"],
  ["what should i watch before doomsday", null, "speed run"],
  ["chronological order", null, "First Avenger"],
  ["thor vs hulk", null, "vs"],
  ["who is the strongest", null, "heavy hitters"],
  ["who is the sentry", "bob-reynolds"],
  ["who is shuri", "shuri"],
  ["tell me about thanos", "thanos"],
  ["who is wolverine", "wolverine"],
  ["whos professer x", "professor-x"],
  ["who is thanoss", "thanos"],
  ["wakanda forever plot", "black-panther-wakanda-forever"],
  ["what happens in the iron man movie", "iron-man"],
  ["who is iron man", "tony-stark"],
  ["who are the new avengers", null, "Yelena"],
  ["who is the guy with the eyepatch", "nick-fury"],
  ["where is spider man", null, "Brand New Day"],
  ["what are the infinity stones", "infinity-stones"],
  ["who is franklin richards", "franklin-richards"],
  ["who is love", "love"],
  ["what is the void", "the-void"],
  ["who is reed richards", "reed-richards"],
  ["quiz me", null, "Quiz time"],
  ["hi", null, "FRIDAY"],
  ["who is mephisto", "mephisto"],
  ["first appearance of yelena", "yelena-belova", "Black Widow (2021)"],
  ["is steve rogers in doomsday", "steve-rogers", "Teased"],
  ["who is cyclops", "cyclops"],
  ["what is wakanda", "wakanda"],
  ["what happened to kang", null, "Majors"],
  ["who plays sue storm", "sue-storm", "Vanessa Kirby"],
  ["is pepper in doomsday", "pepper-potts", "Not in the officially announced cast"],
  ["xyzzy plugh", null, null, "low"],
  ["if the avengers had a bake sale what would each of them bring", null, null, "open"],
  ["why did thanos want the stones", null, null, "open"],
  ["who is thor", "thor", null, "high"]
];
let ok = 0;
let ctx = {};
for (const [q, id, text, conf] of CASES) {
  const r = eng.answer(q, ctx);
  const plain = r.html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&quot;/g, "'");
  const errs = [];
  if (id && r.entityId !== id) errs.push(`entity ${r.entityId} != ${id}`);
  if (text && !plain.toLowerCase().includes(text.toLowerCase())) errs.push(`missing "${text}"`);
  if (conf && r.confidence !== conf) errs.push(`confidence ${r.confidence} != ${conf}`);
  if (errs.length) fail(`"${q}": ${errs.join("; ")}`); else ok++;
  if (r.entityId) ctx = { lastId: r.entityId };
}
// follow-up pronouns
ctx = {};
const r1 = eng.answer("who is bucky", ctx);
const r2 = eng.answer("is he alive?", { lastId: r1.entityId });
if (r2.entityId === "bucky-barnes") ok++; else fail(`pronoun follow-up gave ${r2.entityId}`);

const r3 = eng.answer("who's that blue guy with the tail?", {});
const r4 = eng.answer("is he in doomsday", { lastId: r3.entityId });
if (r3.entityId === "nightcrawler" && r4.entityId === "nightcrawler" && /confirmed/i.test(r4.html)) ok++; else fail(`follow-up doomsday gave ${r3.entityId} -> ${r4.entityId}`);
const total = CASES.length + 2;
console.log(`Question answering: ${ok}/${total} correct (${((100 * ok) / total).toFixed(0)}%).`);
if (fails) { console.log(`${fails} problem(s).`); process.exit(1); }
console.log("All good ✅");
