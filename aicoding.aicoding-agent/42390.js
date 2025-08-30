const r = require("./79235.js");
function i(e) {
  if (e.every(s)) {
    return t => {
      let n = t;
      for (let t = 0; t < e.length; t++) {
        n = e[t].transform(n, e[t].options);
        if (!n) {
          return false;
        }
      }
      return n;
    };
  }
}
function s(e) {
  if (typeof e.transform != "function") {
    throw new Error(["No transform function found on format. Did you create a format instance?", "const myFormat = format(formatFn);", "const instance = myFormat();"].join("\n"));
  }
  return true;
}
module.exports = (...e) => {
  const t = r(i(e));
  const n = t();
  n.Format = t.Format;
  return n;
};
module.exports.cascade = i;