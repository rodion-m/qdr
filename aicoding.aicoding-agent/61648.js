const r = require("./79235.js");
const {
  LEVEL: i,
  MESSAGE: s
} = require("./15396.js");
module.exports = r((e, {
  stack: t,
  cause: n
}) => {
  if (e instanceof Error) {
    const r = Object.assign({}, e, {
      level: e.level,
      [i]: e[i] || e.level,
      message: e.message,
      [s]: e[s] || e.message
    });
    if (t) {
      r.stack = e.stack;
    }
    if (n) {
      r.cause = e.cause;
    }
    return r;
  }
  if (!(e.message instanceof Error)) {
    return e;
  }
  const r = e.message;
  Object.assign(e, r);
  e.message = r.message;
  e[s] = r.message;
  if (t) {
    e.stack = r.stack;
  }
  if (n) {
    e.cause = r.cause;
  }
  return e;
});