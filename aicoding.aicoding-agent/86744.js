const r = require("./13349.js");
const i = require("./27529.js");
const s = require("./98050.js");
const o = require("./94339.js");
const a = (e, t = {}) => {
  let n = [];
  if (Array.isArray(e)) {
    for (const r of e) {
      const e = a.create(r, t);
      if (Array.isArray(e)) {
        n.push(...e);
      } else {
        n.push(e);
      }
    }
  } else {
    n = [].concat(a.create(e, t));
  }
  if (t && t.expand === true && t.nodupes === true) {
    n = [...new Set(n)];
  }
  return n;
};
a.parse = (e, t = {}) => o(e, t);
a.stringify = (e, t = {}) => r(typeof e == "string" ? a.parse(e, t) : e, t);
a.compile = (e, t = {}) => {
  if (typeof e == "string") {
    e = a.parse(e, t);
  }
  return i(e, t);
};
a.expand = (e, t = {}) => {
  if (typeof e == "string") {
    e = a.parse(e, t);
  }
  let n = s(e, t);
  if (t.noempty === true) {
    n = n.filter(Boolean);
  }
  if (t.nodupes === true) {
    n = [...new Set(n)];
  }
  return n;
};
a.create = (e, t = {}) => e === "" || e.length < 3 ? [e] : t.expand !== true ? a.compile(e, t) : a.expand(e, t);
module.exports = a;