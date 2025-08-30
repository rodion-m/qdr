const r = require("./2664.js");
const i = require("./13349.js");
const s = require("./73083.js");
const o = (e = "", t = "", n = false) => {
  const r = [];
  e = [].concat(e);
  if (!(t = [].concat(t)).length) {
    return e;
  }
  if (!e.length) {
    if (n) {
      return s.flatten(t).map(e => `{${e}}`);
    } else {
      return t;
    }
  }
  for (const i of e) {
    if (Array.isArray(i)) {
      for (const e of i) {
        r.push(o(e, t, n));
      }
    } else {
      for (let e of t) {
        if (n === true && typeof e == "string") {
          e = `{${e}}`;
        }
        r.push(Array.isArray(e) ? o(i, e, n) : i + e);
      }
    }
  }
  return s.flatten(r);
};
module.exports = (e, t = {}) => {
  const n = t.rangeLimit === undefined ? 1000 : t.rangeLimit;
  const a = (e, l = {}) => {
    e.queue = [];
    let c = l;
    let u = l.queue;
    while (c.type !== "brace" && c.type !== "root" && c.parent) {
      c = c.parent;
      u = c.queue;
    }
    if (e.invalid || e.dollar) {
      u.push(o(u.pop(), i(e, t)));
      return;
    }
    if (e.type === "brace" && e.invalid !== true && e.nodes.length === 2) {
      u.push(o(u.pop(), ["{}"]));
      return;
    }
    if (e.nodes && e.ranges > 0) {
      const a = s.reduce(e.nodes);
      if (s.exceedsLimit(...a, t.step, n)) {
        throw new RangeError("expanded array length exceeds range limit. Use options.rangeLimit to increase or disable the limit.");
      }
      let l = r(...a, t);
      if (l.length === 0) {
        l = i(e, t);
      }
      u.push(o(u.pop(), l));
      e.nodes = [];
      return;
    }
    const d = s.encloseBrace(e);
    let _ = e.queue;
    let h = e;
    while (h.type !== "brace" && h.type !== "root" && h.parent) {
      h = h.parent;
      _ = h.queue;
    }
    for (let t = 0; t < e.nodes.length; t++) {
      const n = e.nodes[t];
      if (n.type !== "comma" || e.type !== "brace") {
        if (n.type !== "close") {
          if (n.value && n.type !== "open") {
            _.push(o(_.pop(), n.value));
          } else if (n.nodes) {
            a(n, e);
          }
        } else {
          u.push(o(u.pop(), _, d));
        }
      } else {
        if (t === 1) {
          _.push("");
        }
        _.push("");
      }
    }
    return _;
  };
  return s.flatten(a(e));
};