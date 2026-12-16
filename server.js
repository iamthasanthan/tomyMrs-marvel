#!/usr/bin/env node
/*
 * FRIDAY local server.
 *  - Serves the app from ./public (the offline brain runs in the browser).
 *  - POST /api/ask: an optional "AI brain" for questions beyond the built-in files.
 *    It's grounded in the same knowledge files, and picks the first provider that works:
 *
 *      1. anthropic    Claude API via the official SDK. Uses `ant auth login`
 *                      (Claude Console sign-in) or ANTHROPIC_API_KEY.
 *      2. claude-code  Your own Claude account, through the official Claude Code CLI
 *                      (`claude -p`). Uses whatever plan you're logged in with.
 *      3. ollama       A free model running locally with Ollama (e.g. llama3.2).
 *
 *    Force one with AI_PROVIDER=anthropic|claude-code|ollama|off (default: auto).
 */
const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn, spawnSync } = require("child_process");

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "127.0.0.1";
const PUBLIC = path.join(__dirname, "public");
const PROVIDER_PREF = (process.env.AI_PROVIDER || "auto").toLowerCase();
const CLAUDE_MODEL = process.env.CLAUDE_MODEL || "claude-opus-5-5";
const OLLAMA_URL = process.env.OLLAMA_URL || "http://127.0.0.1:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "llama3.2";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json" };

const SYSTEM_PROMPT = `You are FRIDAY, a warm, playful Marvel expert helping someone (often a newcomer) understand the Marvel Cinematic Universe while they get ready for, or watch, Avengers: Doomsday.

How to answer:
- Sound like a fun friend who loves Marvel, not an encyclopedia. Light emojis are fine. Plain text, short paragraphs, no markdown headings or tables.
- Keep it under about 150 words unless they ask for more detail.
- The "Notes" in each request come from FRIDAY's curated Marvel files. Treat them as the source of truth and prefer them over your memory.
- Your knowledge covers everything released before Avengers: Doomsday (release date December 18, 2026). Never invent Doomsday's plot, scenes or twists. If asked about something the notes don't cover and you're not sure, say so honestly.
- If they ask something unrelated to Marvel, answer briefly and kindly, then steer back to Marvel.`;

// ---------- provider detection ----------
let anthropicSdk = null;
try { anthropicSdk = require("@anthropic-ai/sdk"); } catch (_) { /* optional dependency */ }

function hasAnthropicCreds() {
  if (process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || process.env.ANTHROPIC_PROFILE) return true;
  const cfg = path.join(process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "anthropic");
  return fs.existsSync(cfg);
}
function hasClaudeCode() {
  try { return spawnSync("claude", ["--version"], { timeout: 8000, stdio: "ignore", shell: process.platform === "win32" }).status === 0; } catch (_) { return false; }
}
async function hasOllama() {
  try {
    const r = await fetch(OLLAMA_URL + "/api/tags", { signal: AbortSignal.timeout(1500) });
    if (!r.ok) return false;
    const j = await r.json();
    return (j.models || []).some((m) => m.name === OLLAMA_MODEL || m.name.startsWith(OLLAMA_MODEL + ":"));
  } catch (_) { return false; }
}

let detected = null;
async function detectProviders(force) {
  if (detected && !force) return detected;
  const avail = {
    anthropic: !!anthropicSdk && hasAnthropicCreds(),
    "claude-code": hasClaudeCode(),
    ollama: await hasOllama()
  };
  let active = null;
  if (PROVIDER_PREF === "off") active = null;
  else if (PROVIDER_PREF !== "auto") active = avail[PROVIDER_PREF] ? PROVIDER_PREF : null;
  else active = ["anthropic", "claude-code", "ollama"].find((p) => avail[p]) || null;
  detected = { active, available: avail, preference: PROVIDER_PREF, models: { anthropic: CLAUDE_MODEL, ollama: OLLAMA_MODEL } };
  return detected;
}

// ---------- prompt building ----------
function buildUserPrompt(body) {
  const notes = (body.context || []).slice(0, 8).map((c) => `## ${String(c.title).slice(0, 120)} (${c.type})\n${String(c.text).slice(0, 2500)}`).join("\n\n");
  const name = String(body.userName || "").slice(0, 40);
  return `${name ? `(You're talking with ${name}.)\n\n` : ""}Notes from FRIDAY's Marvel files:\n${notes || "(no matching notes)"}\n\nQuestion: ${String(body.question).slice(0, 2000)}`;
}
function historyMessages(body) {
  const out = [];
  for (const h of (body.history || []).slice(-8)) {
    const role = h.role === "assistant" ? "assistant" : "user";
    const text = String(h.text || "").slice(0, 2000).trim();
    if (!text) continue;
    if (out.length && out[out.length - 1].role === role) out[out.length - 1].content += "\n" + text;
    else out.push({ role, content: text });
  }
  while (out.length && out[0].role !== "user") out.shift();
  if (out.length && out[out.length - 1].role === "user") out.pop();
  return out;
}

// ---------- providers: each calls onText(chunk) and resolves when done ----------
async function askAnthropic(body, onText) {
  const Anthropic = anthropicSdk.default || anthropicSdk;
  const client = new Anthropic(); // ANTHROPIC_API_KEY, or the `ant auth login` profile
  const stream = client.beta.messages.stream({
    model: CLAUDE_MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default", // if a request is declined, the API retries it on a fallback model
    output_config: { effort: "low" }, // quick, chatty answers
    system: SYSTEM_PROMPT,
    messages: [...historyMessages(body), { role: "user", content: buildUserPrompt(body) }]
  });
  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") onText(event.delta.text);
  }
  const final = await stream.finalMessage();
  if (final.stop_reason === "refusal") onText("\n\n(I can't help with that one, sorry! Try another Marvel question 💚)");
}

function askClaudeCode(body, onText) {
  return new Promise((resolve, reject) => {
    const convo = historyMessages(body).map((m) => `${m.role === "user" ? "Them" : "FRIDAY"}: ${m.content}`).join("\n");
    const prompt = (convo ? `Conversation so far:\n${convo}\n\n` : "") + buildUserPrompt(body);
    const args = ["-p", "--output-format", "text", "--tools", "", "--system-prompt", SYSTEM_PROMPT, "--no-session-persistence", "--strict-mcp-config"];
    if (process.env.CLAUDE_CODE_MODEL) args.push("--model", process.env.CLAUDE_CODE_MODEL);
    // Run outside the repo so no project settings or CLAUDE.md get loaded. No shell, so nothing is interpolated.
    const child = spawn("claude", args, { cwd: os.tmpdir(), stdio: ["pipe", "pipe", "pipe"], shell: false });
    const timer = setTimeout(() => child.kill("SIGTERM"), 120000);
    let err = "";
    child.stdout.on("data", (d) => onText(d.toString("utf8")));
    child.stderr.on("data", (d) => { err += d.toString("utf8"); });
    child.on("error", (e) => { clearTimeout(timer); reject(e); });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code === 0) resolve();
      else reject(new Error(`claude exited with ${code}: ${err.slice(0, 300)}`));
    });
    child.stdin.end(prompt);
  });
}

async function askOllama(body, onText) {
  const r = await fetch(OLLAMA_URL + "/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ model: OLLAMA_MODEL, stream: true, messages: [{ role: "system", content: SYSTEM_PROMPT }, ...historyMessages(body), { role: "user", content: buildUserPrompt(body) }] })
  });
  if (!r.ok || !r.body) throw new Error("Ollama error " + r.status);
  const dec = new TextDecoder();
  let buf = "";
  for await (const chunk of r.body) {
    buf += dec.decode(chunk, { stream: true });
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (!line) continue;
      const j = JSON.parse(line);
      if (j.message && j.message.content) onText(j.message.content);
    }
  }
}

const PROVIDERS = { anthropic: askAnthropic, "claude-code": askClaudeCode, ollama: askOllama };

// ---------- http ----------
function readJson(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0, data = "";
    req.on("data", (c) => { size += c.length; if (size > limit) { reject(new Error("too large")); req.destroy(); } else data += c; });
    req.on("end", () => { try { resolve(JSON.parse(data || "{}")); } catch (e) { reject(e); } });
    req.on("error", reject);
  });
}

async function handleAsk(req, res) {
  let body;
  try { body = await readJson(req, 200000); } catch (_) { res.writeHead(400).end("bad request"); return; }
  if (!body.question || typeof body.question !== "string") { res.writeHead(400).end("missing question"); return; }
  const info = await detectProviders();
  if (!info.active) { res.writeHead(503, { "content-type": "application/json" }).end(JSON.stringify({ error: "no-ai", info })); return; }
  res.writeHead(200, { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-cache", connection: "keep-alive" });
  const send = (obj) => res.write(`data: ${JSON.stringify(obj)}\n\n`);
  try {
    await PROVIDERS[info.active](body, (t) => send({ t }));
    send({ done: true, provider: info.active });
  } catch (e) {
    console.error(`[ai:${info.active}]`, e.message);
    send({ error: "The AI brain hiccuped: " + e.message.slice(0, 200), provider: info.active });
  }
  res.end();
}

function serveStatic(req, res) {
  let rel = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (rel === "/") rel = "/index.html";
  const file = path.normalize(path.join(PUBLIC, rel));
  if (!file.startsWith(PUBLIC + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { "content-type": "text/plain" }).end("Not found"); return; }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream", "cache-control": "no-cache" });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url.startsWith("/api/status")) {
      const info = await detectProviders(req.url.includes("refresh"));
      res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(info));
    } else if (req.method === "POST" && req.url === "/api/ask") {
      await handleAsk(req, res);
    } else if (req.method === "GET" || req.method === "HEAD") {
      serveStatic(req, res);
    } else {
      res.writeHead(405).end();
    }
  } catch (e) {
    console.error(e);
    if (!res.headersSent) res.writeHead(500).end("error");
  }
});

if (require.main === module) {
  server.listen(PORT, HOST, async () => {
    const info = await detectProviders();
    const label = { anthropic: `Claude API (${CLAUDE_MODEL})`, "claude-code": "your Claude account via Claude Code", ollama: `Ollama (${OLLAMA_MODEL}, free & local)` };
    console.log(`\n  💗 Love You 3000 (FRIDAY) is ready at http://${HOST === "0.0.0.0" ? "localhost" : HOST}:${PORT}\n`);
    console.log(`  AI brain for extra questions: ${info.active ? label[info.active] : "off (the offline Marvel brain still answers everything in its files)"}`);
    if (!info.active) console.log("  To turn it on, see 'AI brain' in README.md.\n");
  });
}

module.exports = { server, detectProviders, buildUserPrompt, historyMessages };
