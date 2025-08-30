const r = require("./73837.js").inspect;
const i = require("./79235.js");
const {
  LEVEL: s,
  MESSAGE: o,
  SPLAT: a
} = require("./15396.js");
module.exports = i((e, t = {}) => {
  const n = Object.assign({}, e);
  delete n[s];
  delete n[o];
  delete n[a];
  e[o] = r(n, false, t.depth || null, t.colorize);
  return e;
});