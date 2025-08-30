const r = require("./79235.js");
const {
  MESSAGE: i
} = require("./15396.js");
const s = require("./87668.js");
function o(e, t) {
  if (typeof t == "bigint") {
    return t.toString();
  } else {
    return t;
  }
}
module.exports = r((e, t) => {
  const n = s.configure(t);
  e[i] = n(e, t.replacer || o, t.space);
  return e;
});