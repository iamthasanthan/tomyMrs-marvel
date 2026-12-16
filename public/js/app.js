/* FRIDAY app: UI glue around the offline engine, plus the optional AI brain. */
(function () {
  "use strict";
  const KB = window.MARVEL_KB;
  const CFG = window.FRIDAY_CONFIG || {};
  const { Engine, esc, displayName } = window.FridayEngine;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  // ---------- settings ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem("friday." + k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem("friday." + k, JSON.stringify(v)); } catch (_) { /* private mode */ } }
  };
  const state = {
    name: store.get("name", CFG.herName || ""),
    aiMode: store.get("aiMode", "auto"),
    spoilerSafe: store.get("spoilerSafe", false),
    theater: store.get("theater", false),
    watched: store.get("watched", {}),
    ai: null, // server status
    lastId: null,
    turn: 0,
    history: []
  };
  const engine = new Engine(KB, { userName: state.name || "you" });
  if (CFG.tagline) $("#tagline").textContent = CFG.tagline;

  // ---------- AI brain status ----------
  const AI_LABEL = { anthropic: "Claude API", "claude-code": "your Claude account", ollama: "free local AI" };
  async function checkAI(refresh) {
    if (!/^https?:/.test(location.protocol)) { state.ai = null; return renderAIStatus(); }
    try {
      const r = await fetch("api/status" + (refresh ? "?refresh=1" : ""));
      state.ai = r.ok ? await r.json() : null;
    } catch (_) { state.ai = null; }
    renderAIStatus();
  }
  function aiReady() { return !!(state.ai && state.ai.active && state.aiMode !== "off"); }
  function renderAIStatus() {
    const pill = $("#aiPill");
    if (aiReady()) { pill.textContent = "🧠 + AI: " + AI_LABEL[state.ai.active]; pill.classList.add("on"); }
    else { pill.textContent = "🧠 offline brain"; pill.classList.remove("on"); }
    $("#aiStatus").textContent = state.ai && state.ai.active
      ? `Connected: ${AI_LABEL[state.ai.active]}.`
      : "No AI brain connected right now. The offline brain still answers everything in its files. See README.md → 'AI brain' to connect your Claude account or a free local model.";
  }

  // ---------- chat rendering ----------
  const chat = $("#chat");
  function scrollDown() { chat.scrollTop = chat.scrollHeight; }
  function addUser(text) {
    const d = document.createElement("div");
    d.className = "msg user";
    d.textContent = text;
    chat.appendChild(d);
    scrollDown();
  }
  function addBot(html, extraClass) {
    const d = document.createElement("div");
    d.className = "msg bot " + (extraClass || "");
    d.innerHTML = html;
    if (state.spoilerSafe) $$("li", d).forEach((li) => { li.classList.add("spoiler"); li.title = "Tap to reveal"; li.addEventListener("click", () => li.classList.add("shown")); });
    chat.appendChild(d);
    scrollDown();
    return d;
  }
  function typing() { return addBot('<span class="typing"><span></span><span></span><span></span></span>'); }
  function setChips(list) {
    const box = $("#chips");
    box.innerHTML = "";
    (list || []).slice(0, 5).forEach((s) => {
      const b = document.createElement("button");
      b.className = "chip";
      b.type = "button";
      b.textContent = s;
      b.onclick = () => ask(s);
      box.appendChild(b);
    });
  }
  // Minimal, safe formatting for AI text: escape everything, then allow **bold** and line breaks.
  function formatAI(text) {
    return esc(text).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/^#+\s*/gm, "").split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
  }
  function plain(html) { const t = document.createElement("div"); t.innerHTML = html; return t.textContent.replace(/\s+/g, " ").trim(); }

  function renderQuizInChat(item, bubble) {
    const opts = document.createElement("div");
    opts.className = "quiz-opts";
    item.options.forEach((o, i) => {
      const b = document.createElement("button");
      b.textContent = o;
      b.onclick = () => {
        $$("button", opts).forEach((x) => (x.disabled = true));
        b.classList.add(i === item.answer ? "right" : "wrong");
        opts.children[item.answer].classList.add("right");
        addBot(`<p>${i === item.answer ? "🎉 Yes! " + pickCheer() : "Close! The answer is <b>" + esc(item.options[item.answer]) + "</b>."}</p><p class="small">${esc(item.why)}</p>`);
        setChips(["Another quiz question", "Fun fact", "Who's in Doomsday?"]);
      };
      opts.appendChild(b);
    });
    bubble.appendChild(opts);
    scrollDown();
  }
  const CHEERS = ["Look at you, Marvel genius! 🧠", "Nick Fury would recruit you. 🕶️", "Okay, Sorcerer Supreme! ✨", "Correct! You're basically an Avenger now. 🛡️"];
  function pickCheer() { return CHEERS[Math.floor(Math.random() * CHEERS.length)]; }

  // ---------- asking ----------
  async function ask(question) {
    question = String(question || "").trim();
    if (!question) return;
    addUser(question);
    state.turn++;
    const r = engine.answer(question, { lastId: state.lastId, turn: state.turn });
    if (r.entityId) state.lastId = r.entityId;

    const useAI = aiReady() && (state.aiMode === "always" || r.confidence === "low" || r.confidence === "open");
    if (useAI) {
      await askAI(question, r);
    } else {
      const bubble = addBot(r.html);
      if (r.quiz) renderQuizInChat(r.quiz, bubble);
      if (aiReady() && !r.quiz) addAskMore(bubble, question);
      remember(question, plain(r.html));
    }
    setChips(r.suggestions && r.suggestions.length ? r.suggestions : ["Who is Doctor Doom?", "Quiz me!"]);
  }

  function addAskMore(bubble, question) {
    const b = document.createElement("button");
    b.className = "ask-more";
    b.textContent = "🧠 Ask the AI brain for more";
    b.onclick = () => { b.remove(); askAI(question, null, true); };
    bubble.appendChild(b);
  }

  function remember(q, a) {
    state.history.push({ role: "user", text: q }, { role: "assistant", text: a.slice(0, 1200) });
    state.history = state.history.slice(-12);
  }

  async function askAI(question, offline, deeper) {
    const bubble = typing();
    const context = engine.retrieve(question, 6);
    let text = "";
    try {
      const res = await fetch("api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ question: deeper ? question + " (Give me more detail and interesting connections.)" : question, history: state.history, context, userName: state.name })
      });
      if (!res.ok || !res.body) throw new Error("status " + res.status);
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "", provider = "", failed = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let i;
        while ((i = buf.indexOf("\n\n")) >= 0) {
          const line = buf.slice(0, i).replace(/^data: /, "");
          buf = buf.slice(i + 2);
          if (!line) continue;
          const ev = JSON.parse(line);
          if (ev.t) { text += ev.t; bubble.innerHTML = formatAI(text); scrollDown(); }
          if (ev.provider) provider = ev.provider;
          if (ev.error) failed = ev.error;
        }
      }
      if (failed && !text) throw new Error(failed);
      bubble.innerHTML = formatAI(text) + `<div class="ai-tag">🧠 answered by ${esc(AI_LABEL[provider] || "the AI brain")}, using FRIDAY's Marvel files</div>`;
      remember(question, text);
    } catch (e) {
      // AI unavailable: fall back to the offline answer
      bubble.innerHTML = offline ? offline.html : `<p>My AI brain isn't reachable right now 😅 (${esc(e.message)}). Try asking another way!</p>`;
      if (offline) remember(question, plain(offline.html));
    }
    scrollDown();
  }

  $("#composer").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = $("#input").value;
    $("#input").value = "";
    ask(v);
  });

  // voice input (where the browser supports it)
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    const mic = $("#micBtn");
    mic.hidden = false;
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.onresult = (e) => { mic.classList.remove("listening"); ask(e.results[0][0].transcript); };
    rec.onend = () => mic.classList.remove("listening");
    rec.onerror = () => mic.classList.remove("listening");
    mic.onclick = () => { try { mic.classList.add("listening"); rec.start(); } catch (_) { mic.classList.remove("listening"); } };
  }

  let greeted = false;
  function greet() {
    if (greeted) return;
    greeted = true;
    const n = state.name ? `, ${esc(state.name)}` : "";
    addBot(`<p class="opener">Hey${n}! 💚 I'm FRIDAY.</p><p>Ask me about <b>any</b> Marvel character, movie, or confusing multiverse thing. Typos welcome. I'll keep up even if you ask mid-movie.</p><p class="small">Try: "who's that blue guy with the tail?", "is Bucky alive?", "why does Doom look like Tony?"</p>`);
    setChips(["Who is Doctor Doom?", "What should I watch before Doomsday?", "Who's in Doomsday?", "Why does Doom look like Tony?", "Quiz me!"]);
  }

  // ---------- tabs ----------
  $$(".tab").forEach((t) => t.addEventListener("click", () => showTab(t.dataset.tab)));
  function showTab(name) {
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
    $$(".panel").forEach((p) => p.classList.toggle("active", p.id === "panel-" + name));
    if (name === "chat") $("#input").focus();
  }
  function askInChat(q) { showTab("chat"); ask(q); }

  // ---------- characters ----------
  let charFilter = "all";
  function charMatches(c, f, q) {
    const team = (c.team || "").toLowerCase();
    if (f === "doomsday" && !c.doomsday) return false;
    if (f === "avengers" && !/avengers/.test(team)) return false;
    if (f === "villain" && !/villain|ten rings leader|hydra|red room|demon/.test(team)) return false;
    if (f === "xmen" && !/x-men|fantastic four|brotherhood|mutant/i.test(team)) return false;
    if (!q) return true;
    const hay = [c.name, c.actor, c.team, ...(c.alias || [])].join(" ").toLowerCase();
    return q.split(/\s+/).every((w) => hay.includes(w));
  }
  function renderChars() {
    const q = $("#charSearch").value.trim().toLowerCase();
    const grid = $("#charGrid");
    const list = KB.characters.filter((c) => charMatches(c, charFilter, q))
      .sort((a, b) => (b.doomsday ? 1 : 0) - (a.doomsday ? 1 : 0) || b.power - a.power);
    grid.innerHTML = list.map((c) => `<button class="char" data-id="${esc(c.id)}">${c.doomsday ? `<span class="dd" title="In Doomsday">${c.doomsday === "confirmed" ? "✅" : "👀"}</span>` : ""}<div class="e">${c.emoji}</div><div class="n">${esc(c.name)}</div><div class="a">${esc(c.actor.split(" (")[0])}</div></button>`).join("")
      || `<p class="small">No one matches that. Try the Ask tab!</p>`;
  }
  $("#charSearch").addEventListener("input", renderChars);
  $$("#charFilters .filter").forEach((b) => b.addEventListener("click", () => {
    charFilter = b.dataset.f;
    $$("#charFilters .filter").forEach((x) => x.classList.toggle("active", x === b));
    renderChars();
  }));
  $("#charGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".char");
    if (card) openCharacter(card.dataset.id);
  });
  function openCharacter(id) {
    const ent = engine.byId.get(id);
    if (!ent) return;
    const c = ent.data;
    const base = engine._character(ent, 0, false).html;
    const rels = (c.rels || []).map(([rid, label]) => { const o = engine.byId.get(rid); return `<li><a href="#" data-open="${esc(rid)}">${esc(o ? o.name : rid)}</a>: ${esc(label)}</li>`; }).join("");
    $("#detailBody").innerHTML = `${base}
      <h4>⚡ Powers</h4><p>${esc(c.powers)}</p>
      ${c.moments && c.moments.length ? `<h4>🎬 Key moments</h4><ul>${c.moments.map((m) => `<li class="${state.spoilerSafe ? "spoiler" : ""}">${esc(m)}</li>`).join("")}</ul>` : ""}
      ${rels ? `<h4>🔗 Connections</h4><ul>${rels}</ul>` : ""}
      <h4>💥 In Doomsday</h4><p>${esc(c.ddNote || "")}</p>
      <p class="small">First appearance: ${esc(c.first)}</p>
      <button class="primary" data-ask="Tell me more about ${esc(c.name.split(" / ")[0])}">Ask FRIDAY about ${esc(c.name.split(" / ")[0])}</button>`;
    $("#detail").showModal();
  }
  $("#detailBody").addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); openCharacter(o.dataset.open); return; }
    const a = e.target.closest("[data-ask]");
    if (a) { $("#detail").close(); askInChat(a.dataset.ask); return; }
    const sp = e.target.closest(".spoiler");
    if (sp) sp.classList.add("shown");
  });

  // ---------- Doomsday tab ----------
  function renderDoomsday() {
    const d = KB.doomsday;
    $("#ddOverview").textContent = d.overview;
    const release = new Date("2026-12-18T00:00:00");
    const days = Math.ceil((release - new Date()) / 86400000);
    $("#countdown").textContent = days > 1 ? `⏳ ${days} days to go · ${d.release}` : days === 1 ? "⏳ Tomorrow!!" : days === 0 ? "🎬 It's out TODAY!" : `🎬 In theaters since ${d.release}`;
    $("#ddTeams").innerHTML = d.teams.map((t) => `<div class="team"><h4>${esc(t.name)}</h4><div class="members">${t.members.map((id) => {
      const e = engine.byId.get(id);
      return e ? `<button class="chip" data-open="${esc(id)}">${e.data.emoji} ${esc(displayName(e.name))}</button>` : "";
    }).join("")}</div></div>`).join("");
    $("#ddSetup").innerHTML = d.setup.map((s) => `<li>${esc(s)}</li>`).join("");
    $("#ddFaq").innerHTML = d.faq.map((f) => `<details class="faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
  }
  $("#ddTeams").addEventListener("click", (e) => { const b = e.target.closest("[data-open]"); if (b) openCharacter(b.dataset.open); });

  // ---------- watch guide ----------
  let watchMode = "speed";
  const allMedia = [...KB.movies, ...KB.series];
  const mediaById = (id) => allMedia.find((m) => m.id === id);
  function renderWatch() {
    const d = KB.doomsday;
    let items, note;
    if (watchMode === "speed") { items = d.speedRun.map(mediaById); note = "Only have a weekend? These 6 cover what Doomsday builds on. Tick them off as you go 💚"; }
    else if (watchMode === "essential") { items = d.essentials.map(mediaById); note = "The full prep list, in release order."; }
    else if (watchMode === "release") { items = KB.movies.slice().sort((a, b) => a.order - b.order); note = "Every movie in the order it came out."; }
    else if (watchMode === "chrono") { items = KB.movies.filter((m) => m.id !== "avengers-doomsday").sort((a, b) => a.chrono - b.chrono); note = "Every movie in the order the story happens."; }
    else { items = KB.series.slice(); note = "Disney+ shows and specials (and the Fox X-Men films)."; }
    $("#watchNote").textContent = note;
    const done = items.filter((m) => m && state.watched[m.id]).length;
    $("#watchList").innerHTML = `<p class="small">✅ ${done}/${items.length} watched</p>` + items.filter(Boolean).map((m, i) => `
      <div class="watch-item" data-id="${esc(m.id)}">
        <input type="checkbox" ${state.watched[m.id] ? "checked" : ""} title="Watched" data-watch="${esc(m.id)}">
        <span class="num">${i + 1}</span>
        <span><div class="t">${m.emoji || "🎬"} ${esc(m.title)} <span class="small">(${m.year})</span></div><div class="w">${esc(m.whyWatch || "")}</div></span>
      </div>`).join("");
  }
  $$("#watchFilters .filter").forEach((b) => b.addEventListener("click", () => {
    watchMode = b.dataset.w;
    $$("#watchFilters .filter").forEach((x) => x.classList.toggle("active", x === b));
    renderWatch();
  }));
  $("#watchList").addEventListener("click", (e) => {
    const cb = e.target.closest("[data-watch]");
    if (cb) { state.watched[cb.dataset.watch] = cb.checked; store.set("watched", state.watched); renderWatch(); return; }
    const item = e.target.closest(".watch-item");
    if (item) { const m = mediaById(item.dataset.id); if (m) askInChat(`What happens in ${m.title}?`); }
  });

  // ---------- quiz tab ----------
  let quiz = null;
  function newQuiz() {
    const pool = KB.quiz.slice().sort(() => Math.random() - 0.5).slice(0, 10);
    quiz = { pool, i: 0, score: 0 };
    renderQuiz();
  }
  function renderQuiz() {
    const box = $("#quizBox");
    if (!quiz) return newQuiz();
    if (quiz.i >= quiz.pool.length) {
      const s = quiz.score, n = quiz.pool.length;
      const verdict = s === n ? "PERFECT. You're officially smarter than Tony Stark. 🦾" : s >= 8 ? "Sorcerer Supreme level! ✨" : s >= 5 ? "Solid Avenger material! 🛡️" : "Every hero has an origin story. Ask me stuff and try again! 💚";
      box.innerHTML = `<h2>${s}/${n}</h2><p class="big">${verdict}</p>${state.name ? `<p class="small">Proud of you, ${esc(state.name)}!</p>` : ""}<button class="primary" id="quizAgain">Play again</button>`;
      $("#quizAgain").onclick = newQuiz;
      return;
    }
    const item = quiz.pool[quiz.i];
    box.innerHTML = `<div class="progress"><div style="width:${(quiz.i / quiz.pool.length) * 100}%"></div></div>
      <p class="small">Question ${quiz.i + 1} of ${quiz.pool.length} · Score ${quiz.score}</p>
      <h2>${esc(item.q)}</h2><div class="opts">${item.options.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join("")}</div><div id="quizWhy"></div>`;
    $$(".opt", box).forEach((b) => b.addEventListener("click", () => {
      const i = Number(b.dataset.i);
      $$(".opt", box).forEach((x) => (x.disabled = true));
      b.classList.add(i === item.answer ? "right" : "wrong");
      $$(".opt", box)[item.answer].classList.add("right");
      if (i === item.answer) quiz.score++;
      $("#quizWhy").innerHTML = `<p>${i === item.answer ? "🎉 " + pickCheer() : "Not quite!"}</p><p class="small">${esc(item.why)}</p><button class="primary" id="quizNext">${quiz.i + 1 < quiz.pool.length ? "Next →" : "See my score"}</button>`;
      $("#quizNext").onclick = () => { quiz.i++; renderQuiz(); };
    }));
  }

  // ---------- settings / welcome / theater ----------
  function applyName(n) {
    state.name = (n || "").trim();
    store.set("name", state.name);
    engine.setUserName(state.name || "you");
  }
  $("#settingsBtn").onclick = () => {
    $("#nameInput").value = state.name;
    $("#aiMode").value = state.aiMode;
    $("#spoilerSafe").checked = state.spoilerSafe;
    checkAI(true);
    $("#settings").showModal();
  };
  $("#saveSettings").onclick = () => {
    applyName($("#nameInput").value);
    state.aiMode = $("#aiMode").value; store.set("aiMode", state.aiMode);
    state.spoilerSafe = $("#spoilerSafe").checked; store.set("spoilerSafe", state.spoilerSafe);
    renderAIStatus();
    $("#settings").close();
  };
  $$("[data-close]").forEach((b) => b.addEventListener("click", () => b.closest("dialog").close()));
  $$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d && d.id !== "welcome") d.close(); }));

  function applyTheater() { document.body.classList.toggle("theater", state.theater); $("#theaterBtn").textContent = state.theater ? "☀️" : "🌙"; }
  $("#theaterBtn").onclick = () => { state.theater = !state.theater; store.set("theater", state.theater); applyTheater(); };

  function maybeWelcome() {
    if (state.name || store.get("welcomed", false)) return false;
    if (CFG.welcomeNote) $("#welcomeNote").textContent = CFG.welcomeNote;
    if (CFG.fromName) $("#welcomeNote").insertAdjacentHTML("afterend", `<p class="small">Made with love by ${esc(CFG.fromName)} 💚</p>`);
    $("#welcome").showModal();
    $("#welcome").addEventListener("close", () => { store.set("welcomed", true); greet(); });
    $("#welcomeName").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("#welcomeGo").click(); } });
    $("#welcomeGo").onclick = () => {
      applyName($("#welcomeName").value);
      store.set("welcomed", true);
      $("#welcome").close();
      greet();
    };
    return true;
  }

  // ---------- boot ----------
  applyTheater();
  renderChars();
  renderDoomsday();
  renderWatch();
  renderQuiz();
  checkAI();
  if (!maybeWelcome()) greet();
})();
