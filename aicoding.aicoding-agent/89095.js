const r = require("./33645.js");
const i = require("./79235.js");
const {
  MESSAGE: s
} = require("./15396.js");
module.exports = i((e, t) => {
  if (t.level !== false) {
    e.level = r.strip(e.level);
  }
  if (t.message !== false) {
    e.message = r.strip(String(e.message));
  }
  if (t.raw !== false && e[s]) {
    e[s] = r.strip(String(e[s]));
  }
  return e;
});