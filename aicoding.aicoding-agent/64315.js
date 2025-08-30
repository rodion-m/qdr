var r;
var i = this && this.__createBinding || (Object.create ? function (e, t, n, r = n) {
  var i = Object.getOwnPropertyDescriptor(t, n);
  if (!i || !!("get" in i ? !t.__esModule : i.writable || i.configurable)) {
    i = {
      enumerable: true,
      get: function () {
        return t[n];
      }
    };
  }
  Object.defineProperty(e, r, i);
} : function (e, t, n, r = n) {
  e[r] = t[n];
});
var s = this && this.__setModuleDefault || (Object.create ? function (e, t) {
  Object.defineProperty(e, "default", {
    enumerable: true,
    value: t
  });
} : function (e, t) {
  e.default = t;
});
var o = this && this.__importStar || (r = function (e) {
  r = Object.getOwnPropertyNames || function (e) {
    var t = [];
    for (var n in e) {
      if (Object.prototype.hasOwnProperty.call(e, n)) {
        t[t.length] = n;
      }
    }
    return t;
  };
  return r(e);
}, function (e) {
  if (e && e.__esModule) {
    return e;
  }
  var t = {};
  if (e != null) {
    for (var n = r(e), o = 0; o < n.length; o++) {
      if (n[o] !== "default") {
        i(t, e, n[o]);
      }
    }
  }
  s(t, e);
  return t;
});
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.normalizeCharPairs = function (e) {
  const t = function (e) {
    const t = new c();
    let n = -1;
    let r = -1;
    for (let i = 0; i < e.length; i++) {
      const s = e[i];
      if (s === "\"" && n === -1) {
        if (r === -1) {
          r = i;
        } else {
          t.union(new l(r, i));
          r = -1;
        }
      } else if (s === "'" && r === -1) {
        if (n === -1) {
          n = i;
        } else {
          t.union(new l(n, i));
          n = -1;
        }
      }
    }
    return t;
  }(e);
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    if (u.has(r) && h(t, n)) {
      e[n] = _.get(r).toString();
    } else if (d.has(r)) {
      const i = d.get(r);
      const s = f(e, n + 1, t, 0, i);
      if (s !== -1) {
        e[n] = _.get(r).toString();
        e[s] = _.get(i).toString();
      }
    }
  }
  return e.join("");
};
exports.getCommonPrefix = function (e, t) {
  const n = Math.min(e.length, t.length);
  let r = 0;
  for (let i = 0; i < n && e.charAt(i) === t.charAt(i); i++) {
    r++;
  }
  return e.substring(0, r);
};
exports.findMaxOverlapSuffixPrefix = function (e, t) {
  const n = Math.min(e.length, t.length);
  let r = 0;
  for (let i = 1; i <= n && e.slice(-i) === t.slice(0, i); i++) {
    r = i;
  }
  return t.slice(0, r);
};
exports.getSuffix = function (e, t) {
  const n = e.getText().length;
  const r = Math.min(t.line + 1, e.lineCount - 1);
  const i = e.offsetAt(new a.Position(r, 0));
  const s = Math.min(i + 512, n);
  return e.getText(new a.Range(e.positionAt(i), e.positionAt(s)));
};
const a = o(require("./89496.js"));
class l {
  constructor(e, t) {
    this.start = e;
    this.end = t;
  }
  contains(e) {
    return this.start <= e && e <= this.end;
  }
}
class c {
  constructor() {
    this.ranges = [];
  }
  union(e) {
    this.ranges.push(e);
  }
  contains(e) {
    return this.ranges.some(t => t.contains(e));
  }
}
const u = new Set(["(", ")", "[", "]", "{", "}", "<", ">"]);
const d = new Map([["(", ")"], ["[", "]"], ["{", "}"], ["<", ">"]]);
const _ = new Map([["(", 0], [")", 1], ["[", 2], ["]", 3], ["{", 4], ["}", 5], ["<", 6], [">", 7]]);
function h(e, t) {
  return e.contains(t);
}
function f(e, t, n, r, i) {
  for (let r = t; r < e.length; r++) {
    if (e[r] === i && !h(n, r)) {
      return r;
    }
  }
  return -1;
}