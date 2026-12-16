/* Love You 3000 · UI glue around FRIDAY's offline engine, plus the optional AI brain. */
(function () {
  "use strict";
  const KB = window.MARVEL_KB;
  const CFG = window.FRIDAY_CONFIG || {};
  const { Engine, esc, displayName } = window.FridayEngine;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const icon = (id, cls) => `<svg class="ic ${cls || ""}"><use href="#i-${id}"/></svg>`;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const GOAL = 3000;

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
    hearts: store.get("hearts", 0),
    stackCollapsed: store.get("stackCollapsed", false),
    ai: null,
    lastId: null,
    turn: 0,
    busy: false,
    history: []
  };
  const engine = new Engine(KB, { userName: state.name || "you" });

  // ---------- mascot ----------
  const mascot = $("#mascot");
  let moodTimer = 0;
  function mood(m, ms) {
    clearTimeout(moodTimer);
    mascot.classList.remove("happy", "thinking");
    if (m) mascot.classList.add(m);
    if (ms) moodTimer = setTimeout(() => mascot.classList.remove(m), ms);
  }
  const SWEET = ["Ask me anything, love", "No question is too small", "I've got the whole multiverse memorized", "Popcorn ready?", "Love you 3000", "Typos welcome here"];
  mascot.addEventListener("click", () => {
    mood("happy", 1800);
    burstHearts(mascot, 5);
    const line = $("#sweetLine");
    let next;
    do { next = SWEET[Math.floor(Math.random() * SWEET.length)]; } while (next === line.textContent && SWEET.length > 1);
    line.textContent = next;
  });

  // ---------- floating hearts ----------
  function burstHearts(from, n) {
    const r = from.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const h = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      h.setAttribute("class", "float-heart");
      h.innerHTML = '<use href="#i-heart"/>';
      h.style.left = r.left + r.width / 2 - 9 + (Math.random() * 30 - 15) + "px";
      h.style.top = r.top + "px";
      h.style.setProperty("--dx", Math.random() * 80 - 40 + "px");
      h.style.setProperty("--rot", Math.random() * 40 - 20 + "deg");
      h.style.animationDelay = i * 90 + "ms";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1800 + i * 90);
    }
  }

  // ---------- the 3000 heart counter ----------
  const MILESTONES = {
    1: "That's your first heart. Every question you ask adds one, all the way to 3000. 💗",
    10: "10 hearts already. You're asking all the right questions.",
    50: "50 hearts! You could teach a Marvel class now.",
    100: "100 hearts. Someone out there is very proud of you.",
    300: "300 hearts. That's a tenth of the way to 3000.",
    500: "500 hearts. Okay, you're officially a Marvel expert.",
    1000: "1,000 hearts. A third of the way. Tony would approve.",
    2000: "2,000 hearts. Only 1,000 to go…",
    3000: null // the big one, see below
  };
  function renderHearts() { $("#counterNum").textContent = state.hearts.toLocaleString(); }
  function addHeart() {
    state.hearts++;
    store.set("hearts", state.hearts);
    renderHearts();
    const c = $("#counter");
    c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    burstHearts(c, 1);
    if (state.hearts in MILESTONES) {
      setTimeout(() => {
        if (state.hearts === GOAL) bigLove();
        else addBot(`<p>${icon("heart", "heart")} ${esc(MILESTONES[state.hearts])}</p>`, "love");
      }, 700);
    }
  }
  function bigLove() {
    const from = CFG.fromName ? esc(CFG.fromName) : "the person who made this for you";
    addBot(`<p class="opener">3000 hearts.</p><p>${CFG.loveNote ? esc(CFG.loveNote) : `You did it${state.name ? ", " + esc(state.name) : ""}. Every one of those questions was a little moment together. And ${from} wants you to know: they love you 3000. Always have.`}</p>`, "love");
    burstHearts($("#counter"), 14);
    mood("happy", 4000);
  }
  $("#counter").addEventListener("click", () => {
    const left = Math.max(0, GOAL - state.hearts);
    addBot(`<p>${icon("heart", "heart")} <b>${state.hearts.toLocaleString()} of 3,000 hearts.</b></p><p class="small">${left ? `Every question you ask adds one. ${left.toLocaleString()} to go, and something special waits at 3000.` : "You made it to 3000. Love you 3000. 💗"}</p>`, "love");
    burstHearts($("#counter"), 3);
  });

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
  const MODE_LABEL = { auto: "Auto", always: "AI always", off: "Offline only" };
  function renderAIStatus() {
    $("#modeLabel").textContent = MODE_LABEL[state.aiMode] || "Auto";
    const brain = $("#brainChip");
    if (aiReady()) { $("#brainLabel").textContent = AI_LABEL[state.ai.active]; brain.classList.add("on"); }
    else { $("#brainLabel").textContent = "Offline brain"; brain.classList.remove("on"); }
    $("#aiStatus").textContent = state.ai && state.ai.active
      ? `Connected: ${AI_LABEL[state.ai.active]}.`
      : "No AI brain connected right now. The offline brain still answers everything in its files. See README.md, section 'AI brain', to connect your Claude account or a free local model.";
  }
  $("#modeChip").addEventListener("click", () => {
    const order = ["auto", "always", "off"];
    state.aiMode = order[(order.indexOf(state.aiMode) + 1) % order.length];
    store.set("aiMode", state.aiMode);
    renderAIStatus();
  });
  $("#brainChip").addEventListener("click", () => { $("#brainLabel").textContent = "Checking…"; checkAI(true); });
  function renderSpoiler() {
    const c = $("#spoilerChip");
    c.classList.toggle("rose", state.spoilerSafe);
    $("#spoilerLabel").textContent = state.spoilerSafe ? "Spoiler shield" : "Spoilers on";
  }
  $("#spoilerChip").addEventListener("click", () => { state.spoilerSafe = !state.spoilerSafe; store.set("spoilerSafe", state.spoilerSafe); renderSpoiler(); });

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
  // Minimal, safe formatting for AI text: escape everything, then allow **bold** and line breaks.
  function formatAI(text) {
    return esc(text).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/^#+\s*/gm, "").split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
  }
  function plain(html) { const t = document.createElement("div"); t.innerHTML = html; return t.textContent.replace(/\s+/g, " ").trim(); }

  // ---------- the stack: suggestions, or what FRIDAY is doing ----------
  const stack = $("#stack");
  function iconFor(q) {
    const s = q.toLowerCase();
    if (/quiz/.test(s)) return "quiz";
    if (/watch|movie|order|happen/.test(s)) return "play";
    if (/doomsday|doom/.test(s)) return "burst";
    if (/fact/.test(s)) return "spark";
    if (/who|plays|actor/.test(s)) return "users";
    return "flow";
  }
  let suggestions = [];
  function setSuggestions(list) {
    suggestions = (list || []).slice(0, 3);
    if (!state.busy) renderSuggestions();
  }
  function renderSuggestions() {
    $("#stackTitle").textContent = "Try asking…";
    stack.classList.toggle("empty", !suggestions.length);
    $("#stackRows").innerHTML = suggestions.map((s) => `<button type="button" class="row-item" data-q="${esc(s)}">${icon(iconFor(s))}<span class="t">${esc(s)}</span>${icon("out", "go")}</button>`).join("");
  }
  $("#stackRows").addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (b) ask(b.dataset.q); });
  function applyCollapse() { stack.classList.toggle("collapsed", state.stackCollapsed); }
  $("#stackHead").addEventListener("click", () => { state.stackCollapsed = !state.stackCollapsed; store.set("stackCollapsed", state.stackCollapsed); applyCollapse(); });

  // "FRIDAY is thinking…" rows, styled like a running workflow
  function thinking(aiLabel) {
    state.busy = true;
    mood("thinking");
    stack.classList.remove("empty");
    const steps = [["Searching the Marvel files", 100], ["Connecting the dots", 12]];
    if (aiLabel) steps.push([`Asking ${aiLabel}`, 4]);
    $("#stackTitle").textContent = `${steps.length} steps · FRIDAY is thinking…`;
    const rows = $("#stackRows");
    rows.innerHTML = steps.map(([t], i) => `<div class="row-item" data-i="${i}">${i === 0 ? `<span class="tick">${icon("check")}</span>` : `<span class="ring" style="--p:12%"></span>`}<span class="t">${esc(t)}</span><span class="pct">${i === 0 ? "100%" : "0%"}</span></div>`).join("");
    const pcts = steps.map(([, p]) => p);
    const timer = setInterval(() => {
      for (let i = 1; i < pcts.length; i++) {
        pcts[i] = Math.min(96, pcts[i] + Math.random() * (i === 1 ? 14 : 6));
        if (i === 1 && pcts[1] >= 96) { pcts[1] = 100; }
        const row = rows.querySelector(`[data-i="${i}"]`);
        if (!row) continue;
        row.querySelector(".pct").textContent = Math.round(pcts[i]) + "%";
        const ring = row.querySelector(".ring");
        if (pcts[i] >= 100 && ring) ring.outerHTML = `<span class="tick">${icon("check")}</span>`;
        else if (ring) ring.style.setProperty("--p", pcts[i] + "%");
      }
    }, 180);
    return function done() {
      clearInterval(timer);
      state.busy = false;
      mood("happy", 1600);
      renderSuggestions();
    };
  }

  // ---------- quiz inside the chat ----------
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
        if (i === item.answer) mood("happy", 1600);
        addBot(`<p>${i === item.answer ? "Yes! " + pickCheer() : "So close! The answer is <b>" + esc(item.options[item.answer]) + "</b>."}</p><p class="small">${esc(item.why)}</p>`);
        setSuggestions(["Another quiz question", "Fun fact", "Who's in Doomsday?"]);
      };
      opts.appendChild(b);
    });
    bubble.appendChild(opts);
    scrollDown();
  }
  const CHEERS = ["Look at you, Marvel genius! 🧠", "Nick Fury would recruit you. 🕶️", "Okay, Sorcerer Supreme! ✨", "Correct! You're basically an Avenger now. 🛡️", "Smart and cute. Unfair, honestly. 💗"];
  function pickCheer() { return CHEERS[Math.floor(Math.random() * CHEERS.length)]; }

  // ---------- the little love easter egg ----------
  const LOVE_RE = /\b(i\s*)?(love|luv)\s*(you|u|ya)\b|\b3000\b/i;
  function loveAnswer() {
    const from = CFG.fromName ? esc(CFG.fromName) : "The one who made me";
    return `<p class="opener">Love you 3000 too. 💗</p><p>That's what Tony's daughter Morgan told him in <b>Avengers: Endgame</b>, and he said it back before his last mission. It's the biggest number a little kid could think of, which is exactly the point.</p><p class="small">I'm just passing it along though. ${from} said it first.</p>`;
  }

  // ---------- asking ----------
  async function ask(question) {
    question = String(question || "").trim();
    if (!question || state.busy) return;
    addUser(question);
    addHeart();
    state.turn++;

    if (LOVE_RE.test(question) && question.split(/\s+/).length <= 8) {
      const done = thinking(null);
      await sleep(500);
      done();
      addBot(loveAnswer(), "love");
      burstHearts($("#mascot"), 8);
      setSuggestions(["Who is Tony Stark?", "Who is Pepper Potts?", "Quiz me!"]);
      return;
    }

    const r = engine.answer(question, { lastId: state.lastId, turn: state.turn });
    if (r.entityId) state.lastId = r.entityId;
    const useAI = aiReady() && (state.aiMode === "always" || r.confidence === "low" || r.confidence === "open");

    if (useAI) {
      await askAI(question, r);
    } else {
      const done = thinking(null);
      await sleep(420 + Math.random() * 260);
      done();
      const bubble = addBot(r.html);
      if (r.quiz) renderQuizInChat(r.quiz, bubble);
      if (aiReady() && !r.quiz) addAskMore(bubble, question);
      remember(question, plain(r.html));
    }
    setSuggestions(r.suggestions && r.suggestions.length ? r.suggestions : ["Who is Doctor Doom?", "Quiz me!", "Fun fact"]);
  }

  function addAskMore(bubble, question) {
    const b = document.createElement("button");
    b.className = "ask-more";
    b.innerHTML = `${icon("spark")} Ask the AI brain for more`;
    b.onclick = () => { b.remove(); askAI(question, null, true); };
    bubble.appendChild(b);
  }

  function remember(q, a) {
    state.history.push({ role: "user", text: q }, { role: "assistant", text: a.slice(0, 1200) });
    state.history = state.history.slice(-12);
  }

  async function askAI(question, offline, deeper) {
    const done = thinking(AI_LABEL[state.ai.active] || "the AI brain");
    let bubble = null;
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
        const { value, done: end } = await reader.read();
        if (end) break;
        buf += dec.decode(value, { stream: true });
        let i;
        while ((i = buf.indexOf("\n\n")) >= 0) {
          const line = buf.slice(0, i).replace(/^data: /, "");
          buf = buf.slice(i + 2);
          if (!line) continue;
          const ev = JSON.parse(line);
          if (ev.t) {
            if (!bubble) { done(); bubble = addBot(""); }
            text += ev.t; bubble.innerHTML = formatAI(text); scrollDown();
          }
          if (ev.provider) provider = ev.provider;
          if (ev.error) failed = ev.error;
        }
      }
      if (failed && !text) throw new Error(failed);
      if (!bubble) { done(); bubble = addBot(""); }
      bubble.innerHTML = formatAI(text) + `<div class="ai-tag">${icon("spark")} answered by ${esc(AI_LABEL[provider] || "the AI brain")}, using FRIDAY's Marvel files</div>`;
      remember(question, text);
    } catch (e) {
      // AI unavailable: fall back to the offline answer
      if (state.busy) done();
      const html = offline ? offline.html : `<p>My AI brain isn't reachable right now 😅 (${esc(e.message)}). Try asking another way!</p>`;
      if (bubble) bubble.innerHTML = html; else addBot(html);
      if (offline) remember(question, plain(offline.html));
    }
    scrollDown();
  }

  // ---------- composer ----------
  const input = $("#input");
  function autosize() { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 160) + "px"; }
  input.addEventListener("input", autosize);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("#composer").requestSubmit(); }
  });
  $("#composer").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value;
    if (!v.trim() || state.busy) return;
    input.value = "";
    autosize();
    ask(v);
  });
  $("#quizTool").addEventListener("click", () => ask("Quiz me!"));
  $("#factTool").addEventListener("click", () => ask("Tell me a fun fact"));

  // ⌘I / Ctrl+I jumps to the question box
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  if (!isMac) $("#modKey").textContent = "Ctrl";
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && (e.key === "i" || e.key === "I")) {
      e.preventDefault();
      $$("dialog[open]").forEach((d) => { if (d.id !== "welcome") d.close(); });
      showTab("chat");
      input.focus();
      mood("happy", 900);
    }
  });

  // voice input (where the browser supports it)
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    const mic = $("#micBtn");
    mic.hidden = false;
    $("#micFallback").hidden = true;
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
    addBot(`<p class="opener">Hey${n}. I'm FRIDAY. 💗</p><p>Ask me about <b>any</b> Marvel character, movie or confusing multiverse thing. Typos welcome, and I'll keep up even if you ask mid-movie.</p><p class="small">Every question adds a heart to the counter down below. Let's see if we can reach 3000.</p>`);
    setSuggestions(["Who is Doctor Doom?", "What should I watch before Doomsday?", "Why does Doom look like Tony?"]);
    mood("happy", 2000);
  }

  // ---------- tabs ----------
  $$(".seg-btn").forEach((t) => t.addEventListener("click", () => showTab(t.dataset.tab)));
  function showTab(name) {
    $$(".seg-btn").forEach((t) => { const on = t.dataset.tab === name; t.classList.toggle("active", on); t.setAttribute("aria-selected", on); });
    $$(".panel").forEach((p) => p.classList.toggle("active", p.id === "panel-" + name));
    if (name === "chat" && matchMedia("(hover: hover)").matches) input.focus();
  }
  function askInChat(q) { showTab("chat"); ask(q); }

  // ---------- characters ----------
  let charFilter = "all";
  const hue = (s) => { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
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
    const list = KB.characters.filter((c) => charMatches(c, charFilter, q))
      .sort((a, b) => (b.doomsday ? 1 : 0) - (a.doomsday ? 1 : 0) || b.power - a.power);
    $("#charGrid").innerHTML = list.map((c) => `<button class="char" data-id="${esc(c.id)}" style="--h:${hue(c.id)}">${c.doomsday ? `<span class="dd ${c.doomsday === "teased" ? "teased" : ""}">${c.doomsday === "confirmed" ? "In Doomsday" : "Teased"}</span>` : ""}<div class="e">${c.emoji}</div><div class="n">${esc(c.name)}</div><div class="a">${esc(c.actor.split(" (")[0])}</div></button>`).join("")
      || `<p class="empty-note">No one matches that. Try asking FRIDAY instead!</p>`;
  }
  $("#charSearch").addEventListener("input", renderChars);
  $$("#charFilters .filter").forEach((b) => b.addEventListener("click", () => {
    charFilter = b.dataset.f;
    $$("#charFilters .filter").forEach((x) => x.classList.toggle("active", x === b));
    renderChars();
  }));
  $("#charGrid").addEventListener("click", (e) => { const card = e.target.closest(".char"); if (card) openCharacter(card.dataset.id); });
  function openCharacter(id) {
    const ent = engine.byId.get(id);
    if (!ent) return;
    const c = ent.data;
    const base = engine._character(ent, 0, false).html;
    const rels = (c.rels || []).map(([rid, label]) => { const o = engine.byId.get(rid); return `<li><a href="#" data-open="${esc(rid)}">${esc(o ? o.name : rid)}</a>: ${esc(label)}</li>`; }).join("");
    const short = esc(c.name.split(" / ")[0]);
    $("#detailBody").innerHTML = `${base}
      <h4>Powers</h4><p>${esc(c.powers)}</p>
      ${c.moments && c.moments.length ? `<h4>Key moments</h4><ul>${c.moments.map((m) => `<li class="${state.spoilerSafe ? "spoiler" : ""}">${esc(m)}</li>`).join("")}</ul>` : ""}
      ${rels ? `<h4>Connections</h4><ul>${rels}</ul>` : ""}
      <h4>In Doomsday</h4><p>${esc(c.ddNote || "")}</p>
      <p class="small">First appearance: ${esc(c.first)}</p>
      <button class="primary" data-ask="Tell me more about ${short}">Ask FRIDAY about ${short}</button>`;
    if (!$("#detail").open) $("#detail").showModal();
    $("#detail").scrollTop = 0;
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
  function daysToDoomsday() { return Math.ceil((new Date("2026-12-18T00:00:00") - new Date()) / 86400000); }
  function renderDoomsday() {
    const d = KB.doomsday;
    $("#ddOverview").textContent = d.overview;
    const days = daysToDoomsday();
    $("#countdown").innerHTML = icon("burst") + " " + (days > 1 ? `${days} days to go · ${esc(d.release)}` : days === 1 ? "Tomorrow!!" : days === 0 ? "It's out TODAY!" : `In theaters since ${esc(d.release)}`);
    $("#ddTeams").innerHTML = d.teams.map((t) => `<div class="team"><h4>${esc(t.name)}</h4><div class="members">${t.members.map((id) => {
      const e = engine.byId.get(id);
      return e ? `<button class="member" data-open="${esc(id)}">${e.data.emoji} ${esc(displayName(e.name))}</button>` : "";
    }).join("")}</div></div>`).join("");
    $("#ddSetup").innerHTML = d.setup.map((s) => `<li>${esc(s)}</li>`).join("");
    $("#ddFaq").innerHTML = d.faq.map((f) => `<details class="faq"><summary><span class="q-dot"></span>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
  }
  $("#ddTeams").addEventListener("click", (e) => { const b = e.target.closest("[data-open]"); if (b) openCharacter(b.dataset.open); });

  // ---------- watch guide ----------
  let watchMode = "speed";
  const allMedia = [...KB.movies, ...KB.series];
  const mediaById = (id) => allMedia.find((m) => m.id === id);
  function renderWatch() {
    const d = KB.doomsday;
    let items, note;
    if (watchMode === "speed") { items = d.speedRun.map(mediaById); note = "Only have a weekend? These six cover what Doomsday builds on. Tick them off together."; }
    else if (watchMode === "essential") { items = d.essentials.map(mediaById); note = "The full prep list, in release order."; }
    else if (watchMode === "release") { items = KB.movies.slice().sort((a, b) => a.order - b.order); note = "Every movie in the order it came out."; }
    else if (watchMode === "chrono") { items = KB.movies.filter((m) => m.id !== "avengers-doomsday").sort((a, b) => a.chrono - b.chrono); note = "Every movie in the order the story happens."; }
    else { items = KB.series.slice(); note = "Disney+ shows and specials, plus the Fox X-Men films."; }
    items = items.filter(Boolean);
    $("#watchNote").textContent = note;
    const done = items.filter((m) => state.watched[m.id]).length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;
    $("#watchList").innerHTML = `<div class="watch-summary"><span class="ring" style="--p:${pct}%"></span><span>${done} of ${items.length} watched</span><span class="small" style="margin-left:auto">${pct}%</span></div>` + items.map((m, i) => `
      <div class="watch-item" data-id="${esc(m.id)}">
        <input type="checkbox" class="check" ${state.watched[m.id] ? "checked" : ""} title="Watched" aria-label="Watched ${esc(m.title)}" data-watch="${esc(m.id)}">
        <span class="num">${i + 1}</span>
        <span class="body"><div class="t">${m.emoji || "🎬"} ${esc(m.title)}<span class="yr">${m.year}</span></div><div class="w">${esc(m.whyWatch || "")}</div></span>
        ${icon("out", "go")}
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
      const verdict = s === n ? "Perfect score. You're officially smarter than Tony Stark. 🦾" : s >= 8 ? "Sorcerer Supreme level! ✨" : s >= 5 ? "Solid Avenger material! 🛡️" : "Every hero has an origin story. Ask me stuff and try again! 💗";
      box.innerHTML = `<h2 class="score">${s}/${n}</h2><p class="big">${verdict}</p>${state.name ? `<p class="small">Proud of you, ${esc(state.name)}. Love you 3000.</p>` : ""}<button class="primary" id="quizAgain">Play again</button>`;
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
      $("#quizWhy").innerHTML = `<p>${i === item.answer ? pickCheer() : "Not quite!"}</p><p class="small">${esc(item.why)}</p><button class="primary" id="quizNext">${quiz.i + 1 < quiz.pool.length ? "Next" : "See my score"}</button>`;
      $("#quizNext").onclick = () => { quiz.i++; renderQuiz(); };
    }));
  }

  // ---------- name, settings, welcome, theater ----------
  function renderName() {
    const who = CFG.madeFor || state.name || "you";
    $("#forName").textContent = `made for ${who}`;
    $("#polaroidNote").textContent = `for ${who} ♡`;
  }
  function applyName(n) {
    state.name = (n || "").trim();
    store.set("name", state.name);
    engine.setUserName(state.name || "you");
    renderName();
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
    renderSpoiler();
    $("#settings").close();
  };
  $$("[data-close]").forEach((b) => b.addEventListener("click", () => b.closest("dialog").close()));
  $$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d && d.id !== "welcome") d.close(); }));

  function applyTheater() {
    document.body.classList.toggle("theater", state.theater);
    $("#theaterBtn").innerHTML = icon(state.theater ? "spark" : "moon");
    $("#theaterBtn").title = state.theater ? "Back to light mode" : "Theater mode, for watching in the dark";
  }
  $("#theaterBtn").onclick = () => { state.theater = !state.theater; store.set("theater", state.theater); applyTheater(); };

  function maybeWelcome() {
    if (state.name || store.get("welcomed", false)) return false;
    if (CFG.welcomeNote) $("#welcomeNote").textContent = CFG.welcomeNote;
    if (CFG.fromName) $("#welcomeNote").insertAdjacentHTML("afterend", `<p class="small">Made with love by ${esc(CFG.fromName)} 💗</p>`);
    const w = $("#welcome");
    w.showModal();
    w.addEventListener("close", () => { store.set("welcomed", true); greet(); });
    $("#welcomeName").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("#welcomeGo").click(); } });
    $("#welcomeGo").onclick = () => {
      applyName($("#welcomeName").value);
      store.set("welcomed", true);
      w.close();
    };
    return true;
  }

  // ---------- landing: pixel Tony & Pepper ----------
  const TONY = [
    "....RRRR....",
    "...RRRRRR...",
    "..RRGGGGRR..",
    "..RGGGGGGR..",
    "..RGWGGWGR..",
    "..RGGGGGGR..",
    "...RGKKGR...",
    "....RRRR....",
    "..RRRRRRRR..",
    ".RRRRCCRRRR.",
    "GRRRRCCRRRRG",
    "GR.RRRRRR.RG",
    "GR.RGGGGR.RG",
    "W..RRRRRR..W",
    "...RRR.RRR..",
    "...RR...RR..",
    "...GG...GG..",
    "...RR...RR.."
  ];
  const PEPPER = [
    "....HHHH....",
    "...HHHHHH...",
    "..HHHHHHHH..",
    "..HSSSSSSH..",
    "..HSKSSKSH..",
    "..HBSSSSBH..",
    "..HHSMMSHH..",
    "..HH.SS.HH..",
    "...PPPPPP...",
    "..PPPPPPPP..",
    ".SPPPPPPPPS.",
    ".S.PPPPPP.S.",
    "...PPPPPP...",
    "..PPPPPPPP..",
    "..PPPPPPPP..",
    "....S..S....",
    "....S..S....",
    "...KK..KK..."
  ];
  const HEART = ["X.X", "XXX", ".X."];
  const PAL = { R: "#c8302e", G: "#e8b23a", W: "#effcff", C: "#8be9ff", K: "#2a1c1c", H: "#e0915a", S: "#f6d2b8", M: "#d9587a", P: "#f4a7b9", B: "#f6d2b8" };
  function pixels(map, ox, oy, cls) {
    let out = "";
    map.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch === ".") return;
      const extra = ch === "C" ? ' class="s-glow"' : "";
      out += `<rect x="${ox + x}" y="${oy + y}" width="1" height="1"${extra}${extra ? "" : ` fill="${PAL[ch] || "#000"}"`}/>`;
    }));
    return cls ? `<g class="${cls}">${out}</g>` : out;
  }
  function buildScene() {
    const svg = $("#scene");
    if (!svg) return;
    const stars = [[6, 4], [14, 9], [52, 5], [58, 12], [44, 3], [24, 3]].map(([x, y]) => `<rect class="s-star" x="${x}" y="${y}" width="1" height="1"/>`).join("");
    const blush = `<g class="s-blush"><rect x="38" y="15" width="1" height="1" fill="#f08aa2"/><rect x="43" y="15" width="1" height="1" fill="#f08aa2"/></g>`;
    const flames = `<g class="s-flame"><rect x="22" y="28" width="2" height="1" fill="#ffd35a"/><rect x="27" y="28" width="2" height="1" fill="#ffd35a"/><rect x="22" y="29" width="2" height="1" fill="#ff8a3a"/><rect x="27" y="29" width="2" height="1" fill="#ff8a3a"/><rect x="22" y="30" width="1" height="1" fill="#ff8a3a"/><rect x="28" y="30" width="1" height="1" fill="#ff8a3a"/></g>`;
    const hearts = `<g class="s-hearts">${pixels(HEART, 31, 12, "s-heart")}${pixels(HEART, 33, 9, "s-heart h2")}${pixels(HEART, 30, 7, "s-heart h3")}</g>`;
    svg.innerHTML = `${stars}<rect class="s-ground" x="0" y="28" width="64" height="6"/>
      <g class="s-tony">${flames}${pixels(TONY, 19, 10)}</g>
      <g class="s-pepper">${pixels(PEPPER, 35, 10)}${blush}</g>
      ${hearts}`;
    // hearts are drawn in their own colour by CSS
    $$(".s-heart rect", svg).forEach((r) => r.removeAttribute("fill"));
  }
  $("#sceneCard").addEventListener("click", () => {
    const card = $("#sceneCard");
    card.classList.add("replay");
    void card.offsetWidth;
    card.classList.remove("replay");
    burstHearts(card, 6);
  });
  $("#heroStats").textContent = `${KB.characters.length} heroes and villains · ${KB.movies.length} movies · ${KB.series.length} shows · always free`;
  $("#startBtn").addEventListener("click", () => { showTab("chat"); input.focus(); });
  $$("[data-goto]").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.goto)));
  $$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    const text = $("#" + b.dataset.copy).textContent;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (_) {
      const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select();
      try { ok = document.execCommand("copy"); } catch (__) { ok = false; }
      t.remove();
    }
    const label = b.querySelector("span");
    b.classList.toggle("done", ok);
    label.textContent = ok ? "Copied" : "Select it";
    setTimeout(() => { b.classList.remove("done"); label.textContent = "Copy"; }, 1600);
  }));

  // ---------- boot ----------
  buildScene();
  applyTheater();
  applyCollapse();
  renderName();
  renderHearts();
  renderSpoiler();
  renderAIStatus();
  renderChars();
  renderDoomsday();
  renderWatch();
  renderQuiz();
  checkAI();
  if (!maybeWelcome()) greet();
})();
