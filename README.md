# 💗 Love You 3000

**A Marvel guide made for my M, for Avengers: Doomsday.**

Watching **Avengers: Doomsday** (December 18, 2026) and wondering *"wait, who is that?"* every five minutes? Ask FRIDAY, the little pixel robot who lives in this app.

Love You 3000 is a small local app with a hand-built knowledge base covering everything in the Marvel Cinematic Universe before Doomsday: **163 characters, 39 movies, 21 shows and specials, 32 lore concepts**, plus a Doomsday survival guide. It answers in plain, fun language, understands typos and follow-ups ("is he alive?"), and works completely offline. If you connect an AI brain, it also handles the weird, creative, off-script questions.

| Tab | What it does |
|---|---|
| 🏠 **Home** | The landing page: a pixel-art Tony and Pepper scene (tap it to replay), shortcuts to every section, and the clone command for this repo. |
| 💬 **Ask** | Chat in normal words. Typos, follow-ups, voice input (on supported browsers). Press **⌘I** or **Ctrl+I** from anywhere to jump to the question box. |
| 🦸 **Characters** | Search every hero and villain. Filter by "In Doomsday", Avengers, villains, X-Men & Fantastic Four. Tap for powers, key moments and connections. |
| 💥 **Doomsday** | Countdown, who's who by team, how we got here, and the questions everyone has ("why does Doom look like Tony?"). |
| 📺 **Watch** | A 6-title speed run, the full essentials, release order, story order, and the shows. Tick them off as you watch. |
| 🧠 **Quiz** | 10 random questions with cute score messages. |

Little touches: every question adds a heart to the counter on the composer, with surprise notes along the way and a special message at **3000**. FRIDAY waves, thinks and blushes (tap her). Say "love you 3000" and see what happens. There's also 🌙 **theater mode** for watching in the dark and a **spoiler shield** that blurs story beats until tapped.

![Landing page](screenshots/home.png)

<p><img src="screenshots/ask.png" width="68%" alt="Ask screen"> <img src="screenshots/phone.png" width="28%" alt="On a phone"></p>

## Quick start

```bash
git clone https://github.com/iamthasanthan/tomyMrs-marvel.git
```

```bash
cd tomyMrs-marvel
```

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
```

```bash
npm start
```

Then open **http://localhost:3000**. That's it.

No Node? Double-click `public/index.html`. The offline brain works straight from the file; only the AI brain needs the server.

### One-file export

```bash
npm run export
```

This writes `dist/love-you-3000.html`, a single file with everything inside. Send it to her phone or laptop and she just opens it, with no Node and no server needed (the AI brain still needs the server).

### Use it on her phone

Run the server so other devices on your Wi-Fi can reach it, then open `http://<your-computer's-IP>:3000` on the phone:

```bash
HOST=0.0.0.0 npm start
```

(On Windows PowerShell: `$env:HOST="0.0.0.0"; npm start`.)

## 🧠 The AI brain (for questions beyond the files)

The offline brain answers anything in its files. For open-ended stuff ("if the Avengers had a bake sale, what would each bring?", "why did Thanos...?"), FRIDAY can hand the question to an AI, always giving it the matching notes from the knowledge base so it stays accurate and doesn't invent Doomsday spoilers.

The server tries these in order and uses the first one that's available:

| # | Option | Cost | How to set it up |
|---|---|---|---|
| 1 | **Claude API** | Pay as you go (Claude Console) | `ant auth login` (browser sign-in to a Claude Console account), or set `ANTHROPIC_API_KEY`. Uses `claude-opus-5-5` by default. |
| 2 | **Your Claude account** | Included in your Claude plan's usage | Install [Claude Code](https://claude.com/claude-code) and log in once with `claude`. FRIDAY then calls `claude -p` with tools switched off. |
| 3 | **Free local AI** | Free, runs on your computer | Install [Ollama](https://ollama.com), then `ollama pull llama3.2`. |

A note on option 2: a claude.ai subscription can't be used directly by other apps, but the official Claude Code CLI is signed in with your account, so FRIDAY asks through it. Answers count toward your plan's usage limits like any Claude Code request. Option 1 is billed separately to a Claude Console account.

Force a specific one (or turn it off):

```bash
AI_PROVIDER=claude-code npm start
```

Values: `auto` (default), `anthropic`, `claude-code`, `ollama`, `off`. Other settings: `CLAUDE_MODEL`, `CLAUDE_CODE_MODEL`, `OLLAMA_MODEL`, `OLLAMA_URL`, `PORT`, `HOST`.

In the app, ⚙️ **Settings → AI brain** chooses when to use it: **Auto** (only when the files don't know, or the question is open-ended), **Always** (AI writes every answer, using the files), or **Off**. Offline answers also get a "🧠 Ask the AI brain for more" button when an AI is connected.

## ✏️ Make it hers

Edit `public/config.js`:

```js
window.FRIDAY_CONFIG = {
  madeFor: "my M",  // the dedication under the logo and on the polaroid
  herName: "",      // she won't be asked her name if you set it
  fromName: "",     // shows "Made with love by ..." and signs the love notes
  welcomeNote: "",  // a little note for the first launch
  loveNote: ""      // the message she gets when the heart counter hits 3000
};
```

## How the brain works

The offline brain lives in `public/js/engine.js` and runs in the browser:

1. **Find who or what you mean.** Every character, movie, show and concept has aliases ("cap", "the guy with the metal arm" works through search, "thanoss" through typo tolerance). Longest matches win, and common words like "love" or "void" only count when nothing stronger matched.
2. **Work out what you're asking.** Hand-written rules catch most intents (powers, alive or dead, actor, relationships, post-credits, comparisons). A small **Naive Bayes classifier trained on example phrasings** (`training/intents.json`) is the backup.
3. **Answer from structured facts,** with a playful voice and suggested follow-up questions. It remembers the last character, so "is she in Doomsday?" works.
4. **Search everything** with BM25 if nothing matched directly ("who's that blue guy with the tail?" finds Nightcrawler).
5. **Know when it doesn't know.** Low-confidence and open-ended questions go to the AI brain when one is connected.

```
public/
  index.html, css/, js/app.js    the app
  js/engine.js                   the offline brain
  data/characters_*.js           163 characters
  data/movies.js, series.js      every movie and show, with credits scenes and "do I need this?"
  data/concepts.js               multiverse, incursions, TVA, Infinity Stones...
  data/doomsday.js               Doomsday guide, FAQs, watch lists, quiz
  data/model.js                  trained intent model (generated)
training/intents.json            example questions for the classifier
scripts/train.js                 trains the classifier
scripts/test.js                  data checks + 51 real questions
scripts/ask.js                   ask from the terminal
server.js                        static server + AI brain
```

### Commands

```bash
npm test
```

Checks every cross-reference in the knowledge base and asks the brain 51 real questions (currently 51/51).

```bash
npm run train
```

Retrains the intent classifier after you add phrasings to `training/intents.json`.

```bash
npm run ask -- "who is gambit"
```

Ask from the terminal; run `npm run ask` with no question for an interactive chat.

### Adding knowledge

Add an entry to the right file in `public/data/` (copy a neighbour's shape), then run `npm test`. It will tell you if a relationship or cast list points at an id that doesn't exist.

## What FRIDAY knows (and doesn't)

The knowledge covers everything released up to the run-up to Doomsday: all the movies through *The Fantastic Four: First Steps*, the Disney+ shows, the Fox X-Men films that matter, the announced Doomsday cast and the December 2025 teasers. Two honest gaps: the files were written before the plots of *Spider-Man: Brand New Day* (July 2026) and *Daredevil: Born Again* season 2 were public, so FRIDAY says so instead of guessing. And Doomsday's own plot is a secret, so FRIDAY never invents it.

Made with 💚 for a Marvel movie night. Excelsior!
