const r = require("./19432.js");
const i = require("./79235.js");
module.exports = i((e, t = {}) => {
  if (t.format) {
    e.timestamp = typeof t.format == "function" ? t.format() : r.format(new Date(), t.format);
  }
  e.timestamp ||= new Date().toISOString();
  if (t.alias) {
    e[t.alias] = e.timestamp;
  }
  return e;
});