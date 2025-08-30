const r = require("./73083.js");
module.exports = (e, t = {}) => {
  const n = (e, i = {}) => {
    const s = t.escapeInvalid && r.isInvalidBrace(i);
    const o = e.invalid === true && t.escapeInvalid === true;
    let a = "";
    if (e.value) {
      if ((s || o) && r.isOpenOrClose(e)) {
        return "\\" + e.value;
      } else {
        return e.value;
      }
    }
    if (e.value) {
      return e.value;
    }
    if (e.nodes) {
      for (const t of e.nodes) {
        a += n(t);
      }
    }
    return a;
  };
  return n(e);
};