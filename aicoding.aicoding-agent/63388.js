const r = require("./79235.js");
const {
  MESSAGE: i
} = require("./15396.js");
const s = require("./87668.js");
module.exports = r(e => {
  const t = {};
  if (e.message) {
    t["@message"] = e.message;
    delete e.message;
  }
  if (e.timestamp) {
    t["@timestamp"] = e.timestamp;
    delete e.timestamp;
  }
  t["@fields"] = e;
  e[i] = s(t);
  return e;
});