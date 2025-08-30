const r = require("./79235.js");
const {
  MESSAGE: i
} = require("./15396.js");
const s = require("./87668.js");
module.exports = r(e => {
  const t = s(Object.assign({}, e, {
    level: undefined,
    message: undefined,
    splat: undefined
  }));
  const n = e.padding && e.padding[e.level] || "";
  e[i] = t !== "{}" ? `${e.level}:${n} ${e.message} ${t}` : `${e.level}:${n} ${e.message}`;
  return e;
});