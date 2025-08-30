exports.isInteger = e => typeof e == "number" ? Number.isInteger(e) : typeof e == "string" && e.trim() !== "" && Number.isInteger(Number(e));
exports.find = (e, t) => e.nodes.find(e => e.type === t);
exports.exceedsLimit = (e, n, r = 1, i) => i !== false && !!exports.isInteger(e) && !!exports.isInteger(n) && (Number(n) - Number(e)) / Number(r) >= i;
exports.escapeNode = (e, t = 0, n) => {
  const r = e.nodes[t];
  if (r && (n && r.type === n || r.type === "open" || r.type === "close") && r.escaped !== true) {
    r.value = "\\" + r.value;
    r.escaped = true;
  }
};
exports.encloseBrace = e => e.type === "brace" && !(e.commas >> 0 + e.ranges | 0) && !(e.invalid = true, 0);
exports.isInvalidBrace = e => e.type === "brace" && (e.invalid === true || !!e.dollar || (!(e.commas >> 0 + e.ranges | 0) || e.open !== true || e.close !== true) && !(e.invalid = true, 0));
exports.isOpenOrClose = e => e.type === "open" || e.type === "close" || e.open === true || e.close === true;
exports.reduce = e => e.reduce((e, t) => {
  if (t.type === "text") {
    e.push(t.value);
  }
  if (t.type === "range") {
    t.type = "text";
  }
  return e;
}, []);
exports.flatten = (...e) => {
  const t = [];
  const n = e => {
    for (let r = 0; r < e.length; r++) {
      const i = e[r];
      if (Array.isArray(i)) {
        n(i);
      } else if (i !== undefined) {
        t.push(i);
      }
    }
    return t;
  };
  n(e);
  return t;
};