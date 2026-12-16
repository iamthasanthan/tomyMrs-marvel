/*
 * FRIDAY's offline brain.
 * Works in the browser (window.FridayEngine) and in Node (require).
 *
 * Pipeline for every question:
 *   1. normalize text  ->  2. find entities (aliases, n-grams, typo-tolerant)
 *   3. detect intent (hand-written rules first, trained Naive Bayes as backup)
 *   4. build an answer from the structured knowledge base
 *   5. if nothing fits, BM25 search over every fact; if still weak, say so
 *      (low confidence) so the app can ask an AI brain, if one is connected.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.FridayEngine = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // ---------- text helpers ----------
  const STOP = new Set(("a an the is are was were be been being am do does did doing have has had i me my you your we our he she him her his hers it its they them their this that these those " +
    "what who whom whose which when where why how of in on at to for from by with about as into than then so and or but if not no yes can could should would will shall may might must " +
    "tell explain know mean means meaning please pls plz give show say said just really very much more most some any there here also like get got go going gonna wanna want need " +
    "ok okay um uh hmm hey wait oh lol whats whos wheres hows im ive id youre thats theres dont doesnt didnt isnt arent wasnt one guy girl person thing things stuff s").split(" "));

  // Single-word aliases that are also everyday words. They only count when nothing stronger matched.
  const WEAK = new Set(["love", "death", "hood", "cat", "robot", "rings", "stones", "hammer", "magic", "void", "phase", "phases", "worthy", "quantum", "shield",
    "gauntlet", "ego", "echo", "mutant", "mutants", "captain", "cap", "leader", "ghost", "teen", "rio", "accords", "snap", "blip", "variant", "variants",
    "stretch", "thing", "torch", "surfer", "flerken", "watcher", "skrull", "kree", "hala", "sokovia", "multiverse", "illuminati", "asgard", "wakanda", "hydra",
    "celestial", "celestials", "incursion", "incursions", "avengers", "hope", "may", "happy", "the void", "rings", "robot", "worthy", "phase", "stones"]);

  const MEDIA_WORDS = /\b(movie|movies|film|films|watch|watched|watching|plot|happens?|happened in|episode|episodes|series|show|season|scene|scenes|credits?|summary|recap|storyline|sequel|trailer|released?)\b/;

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/['’`]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9*]+/g, " ").replace(/\*/g, "").trim();
  }
  function tokens(s) { return norm(s).split(" ").filter(Boolean); }
  function stem(t) {
    if (t.length > 4 && t.endsWith("ies")) return t.slice(0, -3) + "y";
    if (t.length > 3 && t.endsWith("s") && !t.endsWith("ss")) return t.slice(0, -1);
    return t;
  }
  function contentTokens(s) { return tokens(s).filter((t) => !STOP.has(t)).map(stem); }
  // Features for the trained intent classifier: content words + a few question words that carry intent.
  function features(s) {
    const qw = tokens(s).filter((t) => /^(who|how|can|did|is|was|what|where|when|which)$/.test(t)).map((t) => "_" + t);
    return contentTokens(s).concat(qw);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function lev(a, b) {
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > 2) return 9;
    const prev = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      let diag = prev[0];
      prev[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const tmp = prev[j];
        prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
        diag = tmp;
      }
    }
    return prev[b.length];
  }
  // "Sam Wilson / Captain America (formerly Falcon)" -> "Captain America (Sam Wilson)"
  function displayName(name) {
    const parts = String(name).split(" / ");
    if (parts.length < 2) return parts[0];
    return `${parts[parts.length - 1].replace(/\s*\(.*\)\s*/, "")} (${parts[0]})`;
  }
  function pick(arr, seed) { return arr[Math.abs(seed) % arr.length]; }
  function hash(s) { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }
  function list(items) {
    if (items.length <= 1) return items.join("");
    return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
  }

  // ---------- intent rules (checked in order) ----------
  const RULES = [
    ["greet", /^(hi+|hello|hey+|heya|yo|hola|sup|good (morning|evening|afternoon|night)|hii+|helo)( friday| there| babe| love)?$/],
    ["thanks", /\b(thanks?|thank you|thx|ty|you re the best|youre the best|love you|ily|good bot|awesome|amazing)\b/],
    ["help", /\b(what can you do|help me|how (do|does) (this|you) work|what do you know|commands|how to use)\b|^help$/],
    ["quiz", /\b(quiz|test me|trivia|question me|ask me a question|challenge me)\b/],
    ["funfact", /\b(fun fact|random fact|tell me something|surprise me|interesting fact|did you know|something cool)\b/],
    ["watchorder", /\b(watch order|order to watch|what (should|do|must) i watch|must watch|must see|before doomsday|catch up|catching up|chronological|release order|speed run|speedrun|where (do|should) i start|in order)\b/],
    ["cast", /\b(cast|who (is|s|are) (in|coming|returning|confirmed)|whos in|who all|lineup|line up|characters in)\b/],
    ["postcredits", /\b(post credits?|end credits?|mid credits?|after (the )?credits|stinger|credit scenes?|credits scenes?)\b/],
    ["actor", /\b(who play(s|ed)?|actor|actress|played by|plays|portray(s|ed)?|cast as|who acts)\b/],
    ["compare", /\b(vs|versus|who would win|who wins|stronger|strongest|weaker|more powerful|most powerful|beat|beats|could .* beat|compare)\b/],
    ["relation", /\b(relat(ed|ion|ionship)|brothers?|sisters?|siblings?|father|dad|mother|mom|mum|son|daughter|married|wife|husband|dating|date|girlfriend|boyfriend|in love|crush|partner|friends?|enem(y|ies)|rivals?|connected|connection|know each other|to each other|family)\b/],
    ["powers", /\b(powers?|abilit(y|ies)|superpowers?|what can (he|she|they|it) do|how strong|strength|weakness|weak|fight|weapons?|suit)\b/],
    ["alive", /\b(alive|dead|die|died|dies|dying|death|kill(ed|s)?|still|surviv(e|ed)|where is|where s|wheres|what happened to|doing now|now|status|last seen|fate|come back|coming back|return(s|ing)?)\b/],
    ["first", /\b(first appear(ance|ed)?|debut|introduced|first (movie|film|show|time|seen)|where did .* (start|begin|come from))\b/],
    ["plot", /\b(what happens|what happened in|plot|story|storyline|about|summary|summarize|recap|explain (the )?(movie|film|show|ending)|ending)\b/],
    ["doomsday", /\bdoomsday\b/],
    ["origin", /\b(origin|backstory|how did .* get (his|her|their) powers|where .* from|born)\b/],
    ["who", /\b(who|whos|what is|what s|whats|tell me about|explain|describe|info|information)\b/]
  ];
  const OPEN = /\b(what if|if (the |they |he |she )?\w+ (had|were|was|could|did)|would|imagine|why (did|does|do|is|was|are|didnt|doesnt)|how come|favou?rite|best|worst|rank|ranking|opinion|think|theor(y|ies)|difference between|similar|recommend)\b/;
  const PRONOUN = /\b(he|she|him|her|his|hers|they|them|their|it|that movie|that show|this movie|that one)\b/;

  // ---------- fun voice ----------
  const OPENERS = {
    character: ["Ooh, {e}! Okay, here's the tea:", "Great pick, {u}. Meet {e}:", "Story time! {e}:", "Ahh, {e}. Buckle up:", "Okay so, {e}:", "You're going to love this one, {u}:"],
    movie: ["Grab the popcorn 🍿 Here's {e}:", "Okay, {e} in a nutshell:", "Recap time, {u}!", "Here's what goes down in {e}:"],
    concept: ["Marvel nerd mode: ON 🤓", "Okay, this one's important for Doomsday:", "Let me explain it like we're on the couch:", "Big brain moment, {u}:"],
    unknown: ["Hmm, that one isn't in my files yet, {u} 🤔", "You stumped me! My Marvel files don't cover that.", "Okay that's a deep cut, even for me."]
  };

  class Engine {
    constructor(kb, opts) {
      this.kb = kb || {};
      this.opts = Object.assign({ userName: "you" }, opts || {});
      this.entities = [];
      this.byId = new Map();
      this.aliasMap = new Map();
      this.maxN = 1;
      this._build();
      this.model = this.kb.model || null;
    }

    setUserName(name) { this.opts.userName = name || "you"; }

    _add(type, data, names) {
      const ent = { type, id: data.id, name: data.name || data.title, data };
      this.entities.push(ent);
      this.byId.set(data.id, ent);
      for (const raw of names) {
        const a = norm(raw);
        if (!a) continue;
        const n = a.split(" ").length;
        this.maxN = Math.max(this.maxN, n);
        if (!this.aliasMap.has(a)) this.aliasMap.set(a, []);
        const arr = this.aliasMap.get(a);
        if (!arr.includes(ent)) arr.push(ent);
      }
      return ent;
    }

    _build() {
      const kb = this.kb;
      for (const c of kb.characters || []) this._add("character", c, [c.name, ...(c.alias || [])].concat(c.name.split(" / ")));
      for (const m of kb.movies || []) this._add("movie", m, [m.title, ...(m.alias || [])]);
      for (const s of kb.series || []) this._add("series", s, [s.title, ...(s.alias || [])]);
      for (const c of kb.concepts || []) this._add("concept", c, [c.name, ...(c.alias || [])]);
      this.faqs = ((kb.doomsday && kb.doomsday.faq) || []).map((f, i) => ({ id: "faq-" + i, q: f.q, a: f.a, keys: [f.q, ...(f.alias || [])].map(norm) }));
      // single-token strong aliases for typo matching
      this.fuzzyPool = [];
      this.fuzzyPool2 = [];
      for (const [a, ents] of this.aliasMap) {
        const n = a.split(" ").length;
        if (n === 1 && a.length >= 4 && !WEAK.has(a)) this.fuzzyPool.push([a, ents]);
        if (n === 2 && a.length >= 6 && !WEAK.has(a)) this.fuzzyPool2.push([a, ents]);
      }
      this._buildSearch();
    }

    // ---------- BM25 search over every fact ----------
    _docText(ent) {
      const d = ent.data;
      const parts = [];
      if (ent.type === "character") {
        parts.push(d.name, (d.alias || []).join(" "), d.actor, d.team, d.bio, d.powers, (d.moments || []).join(" "), d.status, d.ddNote, d.fun, (d.rels || []).map((r) => r[1]).join(" "));
      } else if (ent.type === "movie" || ent.type === "series") {
        parts.push(d.title, (d.alias || []).join(" "), d.summary, (d.events || []).join(" "), d.post, d.whyWatch);
      } else if (ent.type === "concept") {
        parts.push(d.name, (d.alias || []).join(" "), d.explain, (d.examples || []).join(" "));
      } else if (ent.type === "faq") {
        parts.push(d.q, d.a);
      }
      return parts.filter(Boolean).join(" ");
    }

    _buildSearch() {
      const docs = this.entities.slice();
      for (const f of this.faqs) docs.push({ type: "faq", id: f.id, name: f.q, data: f });
      this.docs = docs.map((ent) => {
        const toks = contentTokens(this._docText(ent));
        const tf = new Map();
        for (const t of toks) tf.set(t, (tf.get(t) || 0) + 1);
        return { ent, tf, len: toks.length };
      });
      const df = new Map();
      for (const d of this.docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) || 0) + 1);
      const N = this.docs.length;
      this.idf = new Map();
      for (const [t, n] of df) this.idf.set(t, Math.log(1 + (N - n + 0.5) / (n + 0.5)));
      this.avgLen = this.docs.reduce((s, d) => s + d.len, 0) / Math.max(1, N);
    }

    search(query, k) {
      const q = Array.from(new Set(contentTokens(query)));
      const k1 = 1.4, b = 0.75;
      const scored = [];
      for (const d of this.docs) {
        let s = 0;
        for (const t of q) {
          const f = d.tf.get(t);
          if (!f) continue;
          s += this.idf.get(t) * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.len / this.avgLen));
        }
        if (s > 0) scored.push({ ent: d.ent, score: s });
      }
      scored.sort((x, y) => y.score - x.score);
      return scored.slice(0, k || 5);
    }

    // Plain-text facts for the AI brain to ground its answer in.
    retrieve(query, k) {
      const hits = new Map();
      for (const e of this.findEntities(query).ents) hits.set(e.id, e);
      for (const h of this.search(query, k || 6)) if (hits.size < (k || 6)) hits.set(h.ent.id, h.ent);
      return Array.from(hits.values()).map((e) => ({ title: e.name, type: e.type, text: this._docText(e).slice(0, 2500) }));
    }

    // ---------- entity detection ----------
    findEntities(query) {
      const toks = tokens(query);
      const used = new Array(toks.length).fill(false);
      const found = [];
      for (let n = Math.min(this.maxN, toks.length); n >= 1; n--) {
        for (let i = 0; i + n <= toks.length; i++) {
          if (used.slice(i, i + n).some(Boolean)) continue;
          const phrase = toks.slice(i, i + n).join(" ");
          const ents = this.aliasMap.get(phrase);
          if (!ents) continue;
          if (n === 1 && STOP.has(phrase)) continue;
          found.push({ phrase, ents, pos: i, weak: n === 1 && WEAK.has(phrase) });
          for (let j = i; j < i + n; j++) used[j] = true;
        }
      }
      // typo tolerance for leftover two-word names ("professer x", "scarlett witch")
      for (let i = 0; i + 2 <= toks.length; i++) {
        if (used[i] || used[i + 1] || STOP.has(toks[i]) || STOP.has(toks[i + 1])) continue;
        const phrase = toks[i] + " " + toks[i + 1];
        if (phrase.length < 6) continue;
        let best = null, bestD = 9;
        for (const [a, ents] of this.fuzzyPool2) {
          if (Math.abs(a.length - phrase.length) > 2 || a[0] !== phrase[0]) continue;
          const d = lev(phrase, a);
          if (d <= (phrase.length <= 8 ? 1 : 2) && d < bestD) { best = ents; bestD = d; }
        }
        if (best) { found.push({ phrase, ents: best, pos: i, weak: false, fuzzy: true }); used[i] = used[i + 1] = true; }
      }
      // typo tolerance for leftover words
      toks.forEach((t, i) => {
        if (used[i] || t.length < 4 || STOP.has(t)) return;
        let best = null, bestD = 9;
        for (const [a, ents] of this.fuzzyPool) {
          if (a[0] !== t[0]) continue;
          const d = lev(t, a);
          const limit = t.length <= 5 ? 1 : 2;
          if (d <= limit && d < bestD) { best = ents; bestD = d; }
        }
        if (best) { found.push({ phrase: t, ents: best, pos: i, weak: false, fuzzy: true }); used[i] = true; }
      });
      const strong = found.filter((f) => !f.weak);
      const strongChar = strong.some((f) => f.ents.some((e) => e.type === "character"));
      const chosen = (strongChar ? strong : found).sort((a, b) => a.pos - b.pos);
      return { matches: chosen, ents: this._resolve(chosen, query) };
    }

    _resolve(matches, query) {
      const media = MEDIA_WORDS.test(norm(query));
      const order = media ? ["movie", "series", "character", "concept"] : ["character", "concept", "movie", "series"];
      const out = [];
      for (const m of matches) {
        const sorted = m.ents.slice().sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type));
        const e = sorted[0];
        if (!out.includes(e)) out.push(e);
      }
      return out;
    }

    // ---------- intent ----------
    detectIntent(query) {
      const q = norm(query);
      for (const [name, re] of RULES) if (re.test(q)) return { name, by: "rule" };
      const nb = this.classify(query);
      if (nb && nb.p > 0.45) return { name: nb.intent, by: "model", p: nb.p };
      return { name: "who", by: "default" };
    }

    classify(query) {
      const m = this.model;
      if (!m) return null;
      const toks = features(query);
      let best = null;
      const scores = {};
      for (const intent of m.intents) {
        let s = Math.log(m.priors[intent]);
        const lik = m.likelihoods[intent];
        for (const t of toks) s += Math.log(lik[t] != null ? lik[t] : m.unseen[intent]);
        scores[intent] = s;
      }
      const max = Math.max(...Object.values(scores));
      let sum = 0;
      for (const k in scores) sum += Math.exp(scores[k] - max);
      for (const k in scores) {
        const p = Math.exp(scores[k] - max) / sum;
        if (!best || p > best.p) best = { intent: k, p };
      }
      return best;
    }

    // ---------- main entry ----------
    // Wraps _answer: open-ended questions ("what if...", "why did...", opinions) are flagged
    // confidence "open", so the app can hand them to the AI brain when one is connected.
    answer(query, ctx) {
      const r = this._answer(query, ctx);
      const q = norm(query);
      if (r.confidence === "high" && !r.quiz && !r.faq && OPEN.test(q) && tokens(q).length >= 5) r.confidence = "open";
      return r;
    }

    _answer(query, ctx) {
      ctx = ctx || {};
      const raw = String(query || "").trim();
      const q = norm(raw);
      const seed = hash(q + (ctx.turn || 0));
      if (!q) return this._reply("Ask me anything Marvel! Like <i>\"who is Doctor Doom?\"</i> 💚", "high");

      const intent = this.detectIntent(raw);
      const found = this.findEntities(raw);
      let ents = found.ents;
      let usedContext = false;
      if (ctx.lastId && PRONOUN.test(q) && this.byId.has(ctx.lastId)) {
        const last = this.byId.get(ctx.lastId);
        const hasChar = ents.some((e) => e.type === "character");
        // "is he in Doomsday?" keeps talking about the last character
        if (!ents.length || (last.type === "character" && !hasChar && ents.every((e) => e.id === "avengers-doomsday"))) {
          ents = [last].concat(ents);
          usedContext = true;
        }
      }

      // small talk
      if (intent.name === "greet" && !ents.length) return this._greet(seed);
      if (intent.name === "thanks" && !ents.length) return this._reply(this._u(pick(["Anytime, {u} 💚", "Aww. I'm literally a bunch of Marvel facts in a trench coat, but I appreciate you 🥹", "That's what I'm here for! Next question?", "You're welcome! Excelsior! ✨"], seed)), "high");
      if (intent.name === "help" && !ents.length) return this._help();
      if (intent.name === "quiz") return this._quiz(seed);
      if (intent.name === "funfact" && !ents.length) return this._funFact(seed);

      // Doomsday FAQs win when a question clearly matches one
      const faq = this._matchFaq(q, ents);
      if (faq) return this._faqAnswer(faq);

      if (intent.name === "watchorder") return this._watchOrder(q);

      const chars = ents.filter((e) => e.type === "character");
      const media = ents.filter((e) => e.type === "movie" || e.type === "series");
      const concepts = ents.filter((e) => e.type === "concept");
      const isDoomsdayMovie = (e) => e.id === "avengers-doomsday";

      if (intent.name === "compare") {
        if (chars.length >= 2) return this._compare(chars[0], chars[1], seed);
        if (!chars.length) return this._strongest();
      }
      if (intent.name === "relation" && chars.length >= 2) return this._relation(chars[0], chars[1]);

      // Doomsday itself (no particular character): overview / cast
      if (media.some(isDoomsdayMovie) && !chars.length) {
        if (intent.name === "cast") return this._doomsdayCast();
        if (intent.name === "postcredits") return this._faqAnswer(this.faqs.find((f) => /post credits/.test(f.keys.join(" "))) || this.faqs[0]);
        return this._doomsdayOverview();
      }
      if (intent.name === "cast" && /doomsday/.test(q) && !chars.length) return this._doomsdayCast();

      if (chars.length) {
        const c = chars[0];
        const mentionsDoomsday = /doomsday/.test(q) || media.some(isDoomsdayMovie);
        if (mentionsDoomsday) return this._charDoomsday(c, usedContext);
        switch (intent.name) {
          case "actor": return this._charField(c, "actor", usedContext);
          case "powers": return this._charField(c, "powers", usedContext);
          case "alive": return this._charField(c, "status", usedContext);
          case "first": return this._charField(c, "first", usedContext);
          case "relation": return this._charField(c, "rels", usedContext);
          case "origin": return this._charField(c, "origin", usedContext);
          case "compare": return this._charField(c, "power", usedContext);
          default:
            if (media.length && !isDoomsdayMovie(media[0]) && intent.name === "plot") return this._media(media[0], intent.name, seed);
            return this._character(c, seed, usedContext);
        }
      }
      if (media.length) return this._media(media[0], intent.name, seed);
      if (concepts.length) return this._concept(concepts[0], seed);

      if (intent.name === "cast" || intent.name === "doomsday") return this._doomsdayCast();
      if (intent.name === "postcredits") return this._reply("Which movie? Ask me like <i>\"post credits of Thunderbolts*\"</i> and I'll spill 🍿", "medium");

      // Last resort: search every fact
      const hits = this.search(raw, 3);
      const clearWinner = hits.length && hits[0].score >= 2.5 && (hits.length === 1 || hits[0].score >= 1.5 * hits[1].score);
      if (hits.length && (hits[0].score >= 4.5 || clearWinner)) {
        const top = hits[0].ent;
        if (top.type === "faq") return this._faqAnswer(top.data);
        const base = top.type === "character" ? this._character(top, seed, false)
          : top.type === "concept" ? this._concept(top, seed)
          : this._media(top, intent.name, seed);
        base.html = `<p class="hint">I think you're asking about <b>${esc(top.name)}</b>:</p>` + base.html;
        base.confidence = "medium";
        return base;
      }
      return this._unknown(raw, seed, hits);
    }

    // ---------- answer builders ----------
    _reply(html, confidence, extra) {
      return Object.assign({ html, confidence: confidence || "high", suggestions: [] }, extra || {});
    }
    _u(s) {
      const n = this.opts.userName;
      if (!n || n === "you") return s.replace(/,? \{u\}/g, "").replace(/\{u\}/g, "");
      return s.replace(/\{u\}/g, esc(n));
    }
    _opener(kind, name, seed) { return this._u(pick(OPENERS[kind], seed)).replace(/\{e\}/g, esc(name)); }

    _badge(c) {
      if (c.doomsday === "confirmed") return `<span class="badge dd">✅ Confirmed for Doomsday</span>`;
      if (c.doomsday === "teased") return `<span class="badge teased">👀 Teased for Doomsday</span>`;
      return "";
    }
    _head(emoji, title, sub) {
      return `<div class="ans-head"><span class="emoji">${emoji || "✨"}</span><div><h3>${esc(title)}</h3>${sub ? `<div class="sub">${sub}</div>` : ""}</div></div>`;
    }
    _ctxNote(used, c) { return used ? `<p class="hint">(Talking about ${esc(c.name)})</p>` : ""; }

    _character(ent, seed, used) {
      const c = ent.data;
      const html = `${this._ctxNote(used, ent)}<p class="opener">${this._opener("character", c.name.split(" / ")[0], seed)}</p>
        <div class="card">${this._head(c.emoji, c.name, `Played by ${esc(c.actor)} · ${esc(c.team)}`)}
        ${this._badge(c)}
        <p>${esc(c.bio)}</p>
        <p><b>Where they are now:</b> ${esc(c.status)}</p>
        ${c.fun ? `<p class="fun">💡 ${esc(c.fun)}</p>` : ""}</div>`;
      const first = c.name.split(" / ")[0];
      return this._reply(html, "high", {
        entityId: c.id,
        suggestions: [`What are ${first}'s powers?`, `${first}'s key moments`, `Who is ${first} related to?`, `Is ${first} in Doomsday?`]
      });
    }

    _charField(ent, field, used) {
      const c = ent.data;
      const first = c.name.split(" / ")[0];
      let body = "";
      switch (field) {
        case "actor": body = `<p>🎬 <b>${esc(c.name)}</b> is played by <b>${esc(c.actor)}</b>.</p>${c.fun ? `<p class="fun">💡 ${esc(c.fun)}</p>` : ""}`; break;
        case "powers": body = `<p>⚡ ${esc(c.powers)}</p><p class="meter"><span class="m-label">Fun power level</span><span class="m-bar"><i style="width:${c.power * 10}%"></i></span><b>${c.power}/10</b></p>`; break;
        case "status": body = `<p>📍 ${esc(c.status)}</p>${c.moments && c.moments.length ? `<p><b>How they got here:</b></p><ul>${c.moments.slice(-3).map((m) => `<li>${esc(m)}</li>`).join("")}</ul>` : ""}`; break;
        case "first": body = `<p>🌟 ${esc(first)} first showed up in <b>${esc(c.first)}</b>.</p>`; break;
        case "origin": body = `<p>${esc(c.bio)}</p><p><b>Powers:</b> ${esc(c.powers)}</p>`; break;
        case "power": body = `<p class="meter"><span class="m-label">${esc(first)}'s fun power level</span><span class="m-bar"><i style="width:${c.power * 10}%"></i></span><b>${c.power}/10</b></p><p>${esc(c.powers)}</p>`; break;
        case "rels":
          body = c.rels && c.rels.length
            ? `<ul>${c.rels.map(([id, label]) => { const o = this.byId.get(id); return `<li><b>${esc(o ? o.name : id)}</b>: ${esc(label)}</li>`; }).join("")}</ul>`
            : `<p>${esc(first)} keeps to themselves. No big relationships in my files.</p>`;
          break;
      }
      const title = { actor: "Who plays them", powers: "Powers", status: "Where are they now?", first: "First appearance", origin: "Origin", power: "Power level", rels: "Relationships" }[field];
      const html = `${this._ctxNote(used, ent)}<div class="card">${this._head(c.emoji, `${c.name}`, title)}${body}</div>`;
      const sugg = [`Who is ${first}?`, `${first}'s key moments`, `Is ${first} in Doomsday?`, `What are ${first}'s powers?`].filter((s) => !s.toLowerCase().includes(field === "powers" ? "powers" : "§"));
      return this._reply(html, "high", { entityId: c.id, suggestions: sugg.slice(0, 3) });
    }

    _charDoomsday(ent, used) {
      const c = ent.data;
      const verdict = c.doomsday === "confirmed" ? `<p class="big">✅ Yes! ${esc(c.name.split(" / ")[0])} is confirmed for <b>Avengers: Doomsday</b>.</p>`
        : c.doomsday === "teased" ? `<p class="big">👀 Teased! Marvel revealed ${esc(c.name.split(" / ")[0])} is coming back.</p>`
        : `<p class="big">🤷 Not in the officially announced cast.</p>`;
      const html = `${this._ctxNote(used, ent)}<div class="card">${this._head(c.emoji, c.name, "In Avengers: Doomsday")}${verdict}<p>${esc(c.ddNote)}</p><p><b>Where they are before the movie:</b> ${esc(c.status)}</p></div>`;
      return this._reply(html, "high", { entityId: c.id, suggestions: [`Who is ${c.name.split(" / ")[0]}?`, "Who's in Doomsday?", "What should I watch before Doomsday?"] });
    }

    _moments(ent) {
      const c = ent.data;
      return `<ul>${(c.moments || []).map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`;
    }

    _media(ent, intentName, seed) {
      const m = ent.data;
      if (m.id === "avengers-doomsday") return this._doomsdayOverview();
      const tag = { essential: "⭐ Essential before Doomsday", helpful: "👍 Helpful before Doomsday", optional: "😌 Optional" }[m.mustWatch] || "";
      const castNames = (m.cast || []).map((id) => this.byId.get(id)).filter(Boolean).map((e) => e.name.split(" / ")[0]);
      let body;
      if (intentName === "postcredits") {
        body = `<p>🍿 <b>Credits scenes:</b> ${esc(m.post || "None worth staying for.")}</p>`;
      } else if (intentName === "cast") {
        body = `<p><b>Who's in it:</b> ${esc(list(castNames))}.</p>`;
      } else {
        body = `<p>${esc(m.summary)}</p>${m.events && m.events.length ? `<p><b>Big moments:</b></p><ul>${m.events.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>` : ""}
          ${m.post ? `<p>🍿 <b>Credits scenes:</b> ${esc(m.post)}</p>` : ""}
          ${castNames.length ? `<p class="small"><b>Starring:</b> ${esc(list(castNames.slice(0, 10)))}${castNames.length > 10 ? " and more" : ""}</p>` : ""}`;
      }
      const sub = [m.year, m.phase ? `Phase ${m.phase}` : m.kind].filter(Boolean).join(" · ");
      const html = `<p class="opener">${this._opener("movie", m.title, seed)}</p><div class="card">${this._head(m.emoji, m.title, esc(sub))}${tag ? `<span class="badge ${m.mustWatch}">${tag}</span>` : ""}${body}${m.whyWatch ? `<p class="fun">🎯 ${esc(m.whyWatch)}</p>` : ""}</div>`;
      return this._reply(html, "high", { entityId: m.id, suggestions: [`Post credits of ${m.title}`, `Who's in ${m.title}?`, "What should I watch before Doomsday?"] });
    }

    _concept(ent, seed) {
      const c = ent.data;
      const rel = (c.related || []).map((id) => this.byId.get(id)).filter(Boolean);
      const html = `<p class="opener">${this._opener("concept", c.name, seed)}</p><div class="card">${this._head(c.emoji, c.name, "Marvel lore")}<p>${esc(c.explain)}</p>
        ${c.examples && c.examples.length ? `<ul>${c.examples.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`;
      return this._reply(html, "high", { entityId: c.id, suggestions: rel.slice(0, 3).map((r) => `What is ${r.name}?`.replace("What is The ", "What is the ")) });
    }

    _matchFaq(q, ents) {
      let best = null, bestLen = 0;
      for (const f of this.faqs) {
        for (const k of f.keys) {
          if (k.length >= 8 && q.includes(k) && k.length > bestLen) { best = f; bestLen = k.length; }
        }
      }
      if (!best) return null;
      // Don't let a generic FAQ swallow a question that's clearly about one character
      const charCount = ents.filter((e) => e.type === "character" && e.id !== "doctor-doom" && e.id !== "tony-stark" && e.id !== "steve-rogers").length;
      if (charCount && bestLen < 14) return null;
      return best;
    }

    _faqAnswer(f) {
      const html = `<div class="card">${this._head("💥", f.q, "Avengers: Doomsday survival guide")}<p>${esc(f.a)}</p></div>`;
      return this._reply(html, "high", { faq: true, suggestions: ["Who's in Doomsday?", "What should I watch before Doomsday?", "Who is Doctor Doom?"] });
    }

    _doomsdayOverview() {
      const d = this.kb.doomsday;
      const html = `<div class="card">${this._head("💥", "Avengers: Doomsday", `${esc(d.release)} · Directed by ${esc(d.directors)}`)}
        <p>${esc(d.overview)}</p><p><b>How we got here:</b></p><ul>${d.setup.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        <p class="fun">🔮 Next up: ${esc(d.sequel)}.</p></div>`;
      return this._reply(html, "high", { entityId: "avengers-doomsday", suggestions: ["Who's in Doomsday?", "Why does Doom look like Tony?", "What should I watch before Doomsday?", "What is an incursion?"] });
    }

    _doomsdayCast() {
      const d = this.kb.doomsday;
      const rows = d.teams.map((t) => `<p><b>${esc(t.name)}:</b> ${esc(list(t.members.map((id) => { const e = this.byId.get(id); return e ? `${displayName(e.name)} · ${e.data.actor.split(" (")[0]}` : id; })))}</p>`).join("");
      const html = `<div class="card">${this._head("🪑", "Who's in Avengers: Doomsday", "Announced in the March 2025 'chairs' livestream, plus later teasers")}${rows}
        <p class="small">Anyone else showing up is a surprise. Ask me about any of them, like <i>"who is Gambit?"</i></p></div>`;
      return this._reply(html, "high", { suggestions: ["Who is Gambit?", "Who are the New Avengers?", "Who is Sue Storm?", "Why are the X-Men here?"] });
    }

    _watchOrder(q) {
      const d = this.kb.doomsday;
      const all = [...(this.kb.movies || []), ...(this.kb.series || [])];
      const get = (id) => all.find((m) => m.id === id);
      if (/chronolog|in order|timeline order|story order/.test(q) && !/release/.test(q)) {
        const movies = (this.kb.movies || []).filter((m) => m.id !== "avengers-doomsday").slice().sort((a, b) => a.chrono - b.chrono);
        const html = `<div class="card">${this._head("🧭", "Story (chronological) order", "Movies in the order events happen")}<ol>${movies.map((m) => `<li>${esc(m.title)} <span class="small">(${m.year})</span></li>`).join("")}</ol>
          <p class="small">Fantastic Four: First Steps happens in a different universe, so it floats. Doomsday comes after everything.</p></div>`;
        return this._reply(html, "high", { suggestions: ["Release order", "The speed run list", "Who's in Doomsday?"] });
      }
      if (/release/.test(q)) {
        const movies = (this.kb.movies || []).slice().sort((a, b) => a.order - b.order);
        const html = `<div class="card">${this._head("🎞️", "Release order", `${movies.length} movies`)}<ol>${movies.map((m) => `<li>${esc(m.title)} <span class="small">(${m.year})</span></li>`).join("")}</ol></div>`;
        return this._reply(html, "high", { suggestions: ["Chronological order", "The speed run list"] });
      }
      const speed = d.speedRun.map(get).filter(Boolean);
      const ess = d.essentials.map(get).filter(Boolean);
      const html = `<div class="card">${this._head("📺", "What to watch before Doomsday", "No homework stress, I promise")}
        <p><b>⚡ The speed run (6 titles):</b></p><ol>${speed.map((m) => `<li>${esc(m.title)}</li>`).join("")}</ol>
        <p><b>⭐ The full essentials (${ess.length}):</b></p><ol>${ess.map((m) => `<li>${esc(m.title)} <span class="small">(${m.year})</span></li>`).join("")}</ol>
        <p class="fun">💡 Short on time? Skip it all and just ask me while you watch. That's literally why I exist 💚</p></div>`;
      return this._reply(html, "high", { suggestions: ["Chronological order", "Release order", "Why does Doom look like Tony?"] });
    }

    _compare(a, b, seed) {
      const A = a.data, B = b.data;
      let verdict;
      if (A.power === B.power) verdict = `Honestly? Too close to call. Marvel would make them team up instead 😅`;
      else {
        const w = A.power > B.power ? A : B, l = w === A ? B : A;
        verdict = `On raw power, <b>${esc(w.name.split(" / ")[0])}</b> wins (${w.power}/10 vs ${l.power}/10). But this is Marvel: ${esc(l.name.split(" / ")[0])} would probably win by being clever, or the writers would cheat 😏`;
      }
      const html = `<div class="card">${this._head("🥊", `${A.name.split(" / ")[0]} vs ${B.name.split(" / ")[0]}`, "Fun power-scale verdict (not official!)")}
        <p><b>${esc(A.name)}:</b> ${esc(A.powers)}</p><p><b>${esc(B.name)}:</b> ${esc(B.powers)}</p><p class="big">${verdict}</p></div>`;
      return this._reply(html, "high", { suggestions: ["Who is the strongest?", `Who is ${A.name.split(" / ")[0]}?`, `Who is ${B.name.split(" / ")[0]}?`] });
    }

    _strongest() {
      const top = (this.kb.characters || []).filter((c) => c.power >= 9).sort((a, b) => b.power - a.power);
      const html = `<div class="card">${this._head("👑", "The heavy hitters", "Fun power scale: the 9s and 10s")}
        <ul>${top.map((c) => `<li>${c.emoji} <b>${esc(c.name)}</b> (${c.power}/10)</li>`).join("")}</ul>
        <p class="small">Fans argue about this forever. Scarlet Witch, Captain Marvel, Sentry and Doctor Doom are usually near the top.</p></div>`;
      return this._reply(html, "high", { suggestions: ["Doom vs Scarlet Witch", "Who is the Sentry?", "Thor vs Hulk"] });
    }

    _relation(a, b) {
      const A = a.data, B = b.data;
      const ab = (A.rels || []).find((r) => r[0] === B.id);
      const ba = (B.rels || []).find((r) => r[0] === A.id);
      const lines = [];
      if (ab) lines.push(`<b>${esc(B.name.split(" / ")[0])}</b> is ${esc(A.name.split(" / ")[0])}'s <b>${esc(ab[1])}</b>.`);
      if (ba) lines.push(`<b>${esc(A.name.split(" / ")[0])}</b> is ${esc(B.name.split(" / ")[0])}'s <b>${esc(ba[1])}</b>.`);
      const shared = [...(this.kb.movies || []), ...(this.kb.series || [])].filter((m) => (m.cast || []).includes(A.id) && (m.cast || []).includes(B.id) && m.id !== "avengers-doomsday").map((m) => m.title);
      if (!lines.length) lines.push(`No direct family or romance between them in my files.`);
      if (shared.length) lines.push(`They're together in: ${esc(list(shared))}.`);
      else lines.push(`They haven't shared the screen yet${A.doomsday && B.doomsday ? ", but both are in Doomsday, so that might change!" : "."}`);
      const html = `<div class="card">${this._head("🔗", `${A.name.split(" / ")[0]} & ${B.name.split(" / ")[0]}`, "How they're connected")}${lines.map((l) => `<p>${l}</p>`).join("")}</div>`;
      return this._reply(html, "high", { suggestions: [`Who is ${A.name.split(" / ")[0]}?`, `Who is ${B.name.split(" / ")[0]}?`] });
    }

    _greet(seed) {
      const html = this._u(pick([
        "Hey {u}! 💚 I'm FRIDAY, your personal Marvel guide. Ask me about any character, movie or weird multiverse thing before (or during!) Doomsday.",
        "Hiii {u}! Ready to become a Marvel expert in record time? Ask me anything 🛡️",
        "Hello {u}! FRIDAY online. Who's confusing you today? 👀"
      ], seed));
      return this._reply(`<p>${html}</p>`, "high", { suggestions: ["Who is Doctor Doom?", "What should I watch before Doomsday?", "Who's in Doomsday?", "Quiz me!"] });
    }

    _help() {
      const html = `<div class="card">${this._head("🤖", "What I can do", "Ask in normal words, typos are fine")}<ul>
        <li><b>Characters:</b> "who is Yelena?", "is Bucky alive?", "who plays Gambit?"</li>
        <li><b>Powers & fights:</b> "what are Wanda's powers?", "Thor vs Hulk"</li>
        <li><b>Movies & shows:</b> "what happens in Endgame?", "post credits of Thunderbolts*"</li>
        <li><b>Relationships:</b> "how is Loki related to Thor?"</li>
        <li><b>Lore:</b> "what is an incursion?", "what is the TVA?"</li>
        <li><b>Doomsday:</b> "who's in Doomsday?", "why does Doom look like Tony?"</li>
        <li><b>Fun:</b> "quiz me", "fun fact"</li></ul>
        <p class="small">I remember who we were talking about, so "is he alive?" works too.</p></div>`;
      return this._reply(html, "high", { suggestions: ["Who is Doctor Doom?", "Quiz me!", "Fun fact"] });
    }

    _quiz(seed) {
      const quiz = this.kb.quiz || [];
      if (!quiz.length) return this._reply("No quiz loaded!", "medium");
      const item = quiz[Math.abs(seed) % quiz.length];
      return this._reply(`<div class="card">${this._head("🧠", "Quiz time!", "Tap an answer")}<p class="big">${esc(item.q)}</p></div>`, "high", { quiz: item });
    }

    _funFact(seed) {
      const pool = (this.kb.characters || []).filter((c) => c.fun);
      const c = pool[Math.abs(seed) % pool.length];
      return this._reply(`<div class="card">${this._head(c.emoji, "Fun fact!", esc(c.name))}<p class="big">${esc(c.fun)}</p></div>`, "high", { entityId: c.id, suggestions: ["Another fun fact", `Who is ${c.name.split(" / ")[0]}?`] });
    }

    _unknown(raw, seed, hits) {
      const near = (hits || []).slice(0, 3).map((h) => h.ent.name);
      const html = `<p>${this._u(pick(OPENERS.unknown, seed))}</p>${near.length ? `<p class="small">Maybe related: ${near.map(esc).join(", ")}</p>` : ""}<p class="small">Try asking about a character, a movie, or a Marvel term.</p>`;
      return this._reply(html, "low", { suggestions: near.map((n) => `Tell me about ${n}`).slice(0, 3).concat(["What can you do?"]) });
    }
  }

  return { Engine, norm, tokens, contentTokens, features, stem, lev, esc, displayName };
});
