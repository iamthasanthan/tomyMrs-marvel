// Loads every knowledge file into globalThis.MARVEL_KB (same files the browser loads).
const path = require("path");
const FILES = ["characters_core", "characters_cosmic", "characters_multiverse", "characters_doomsday", "movies", "series", "concepts", "doomsday", "model"];
module.exports = function loadKB() {
  globalThis.MARVEL_KB = {};
  for (const f of FILES) {
    const p = path.join(__dirname, "..", "public", "data", f + ".js");
    delete require.cache[require.resolve(p)];
    try { require(p); } catch (e) { if (f !== "model") throw e; }
  }
  return globalThis.MARVEL_KB;
};
module.exports.FILES = FILES;
