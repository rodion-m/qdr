const r = require("./2664.js");
const i = require("./73083.js");
module.exports = (e, t = {}) => {
  const n = (e, s = {}) => {
    const o = i.isInvalidBrace(s);
    const a = e.invalid === true && t.escapeInvalid === true;
    const l = o === true || a === true;
    const c = t.escapeInvalid === true ? "\\" : "";
    let u = "";
    if (e.isOpen === true) {
      return c + e.value;
    }
    if (e.isClose === true) {
      console.log("node.isClose", c, e.value);
      return c + e.value;
    }
    if (e.type === "open") {
      if (l) {
        return c + e.value;
      } else {
        return "(";
      }
    }
    if (e.type === "close") {
      if (l) {
        return c + e.value;
      } else {
        return ")";
      }
    }
    if (e.type === "comma") {
      if (e.prev.type === "comma") {
        return "";
      } else if (l) {
        return e.value;
      } else {
        return "|";
      }
    }
    if (e.value) {
      return e.value;
    }
    if (e.nodes && e.ranges > 0) {
      const n = i.reduce(e.nodes);
      const s = r(...n, {
        ...t,
        wrap: false,
        toRegex: true,
        strictZeros: true
      });
      if (s.length !== 0) {
        if (n.length > 1 && s.length > 1) {
          return `(${s})`;
        } else {
          return s;
        }
      }
    }
    if (e.nodes) {
      for (const t of e.nodes) {
        u += n(t, e);
      }
    }
    return u;
  };
  return n(e);
};