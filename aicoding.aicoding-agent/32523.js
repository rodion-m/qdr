const r = require("./79235.js");
module.exports = r((e, t = {}) => {
  let n = "metadata";
  if (t.key) {
    n = t.key;
  }
  let r = [];
  if (!t.fillExcept && !t.fillWith) {
    r.push("level");
    r.push("message");
  }
  if (t.fillExcept) {
    r = t.fillExcept;
  }
  if (r.length > 0) {
    return function (e, t, n) {
      const r = t.reduce((t, n) => {
        t[n] = e[n];
        delete e[n];
        return t;
      }, {});
      const i = Object.keys(e).reduce((t, n) => {
        t[n] = e[n];
        delete e[n];
        return t;
      }, {});
      Object.assign(e, r, {
        [n]: i
      });
      return e;
    }(e, r, n);
  } else if (t.fillWith) {
    return function (e, t, n) {
      e[n] = t.reduce((t, n) => {
        t[n] = e[n];
        delete e[n];
        return t;
      }, {});
      return e;
    }(e, t.fillWith, n);
  } else {
    return e;
  }
});