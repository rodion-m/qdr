var n;
function r(e, t, n, r, i, s) {
  for (let o = r; o < e.length; o++) {
    const r = e[o];
    const a = t.indexOf(r, i);
    if (a === -1) {
      continue;
    }
    const l = n.indexOf(r, s);
    if (l !== -1) {
      return {
        baseEnd: o,
        myEnd: a,
        theirEnd: l,
        syncLine: r
      };
    }
  }
  return {
    baseEnd: e.length,
    myEnd: t.length,
    theirEnd: n.length
  };
}
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.threeWayMerge = function (e, t, i) {
  const s = e.split("\n");
  const o = t.split("\n");
  const a = i.split("\n");
  let l = 0;
  let c = 0;
  let u = 0;
  const d = [];
  while (l < s.length || c < o.length || u < a.length) {
    const e = [];
    while (l < s.length && c < o.length && u < a.length && o[c] === a[u] && o[c] === s[l]) {
      e.push(o[c]);
      c++;
      u++;
      l++;
    }
    if (e.length > 0) {
      d.push({
        type: n.OK,
        myLines: e,
        theirLines: e
      });
    }
    const {
      baseEnd: t,
      myEnd: i,
      theirEnd: _,
      syncLine: h
    } = r(s, o, a, l, c, u);
    const f = o.slice(c, i);
    const p = a.slice(u, _);
    const m = s.slice(l, t);
    const g = f.join("\n");
    const y = p.join("\n");
    const b = m.join("\n");
    if (f.length > 0 || p.length > 0) {
      if (g === b) {
        d.push({
          type: n.OK,
          myLines: p,
          theirLines: p
        });
      } else if (y === b || g === y) {
        d.push({
          type: n.OK,
          myLines: f,
          theirLines: f
        });
      } else {
        d.push({
          type: n.CONFLICT,
          myLines: f,
          theirLines: p
        });
      }
    }
    if (h !== undefined) {
      d.push({
        type: n.OK,
        myLines: [h],
        theirLines: [h]
      });
      l = t + 1;
      c = i + 1;
      u = _ + 1;
    } else {
      l = t;
      c = i;
      u = _;
    }
  }
  return function (e) {
    const t = [];
    for (const r of e) {
      if (r.type === n.OK) {
        t.push(...r.myLines);
      } else {
        t.push("<<<<<<< Local");
        t.push(...r.myLines);
        t.push("=======");
        t.push(...r.theirLines);
        t.push(">>>>>>> Remote");
      }
    }
    return t.join("\n");
  }(d);
};
(function (e) {
  e[e.OK = 0] = "OK";
  e[e.CONFLICT = 1] = "CONFLICT";
})(n ||= {});