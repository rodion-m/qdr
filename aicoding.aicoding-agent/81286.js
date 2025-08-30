Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createPatch = function (e, t, n, r, i, s) {
  return d(e, e, t, n, r, i, s);
};
exports.createTwoFilesPatch = d;
exports.formatPatch = u;
exports.structuredPatch = c;
var r = require("./18187.js");
function i(e) {
  i = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  };
  return i(e);
}
function s(e) {
  return function (e) {
    if (Array.isArray(e)) {
      return o(e);
    }
  }(e) || function (e) {
    if (typeof Symbol != "undefined" && e[Symbol.iterator] != null || e["@@iterator"] != null) {
      return Array.from(e);
    }
  }(e) || function (e, t) {
    if (e) {
      if (typeof e == "string") {
        return o(e, t);
      }
      var n = Object.prototype.toString.call(e).slice(8, -1);
      if (n === "Object" && e.constructor) {
        n = e.constructor.name;
      }
      if (n === "Map" || n === "Set") {
        return Array.from(e);
      } else if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
        return o(e, t);
      } else {
        return undefined;
      }
    }
  }(e) || function () {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }();
}
function o(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = new Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function a(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function l(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] ?? {};
    if (t % 2) {
      a(Object(n), true).forEach(function (t) {
        var r;
        var s;
        var o;
        var a;
        r = e;
        s = t;
        o = n[t];
        a = function (e) {
          if (i(e) != "object" || !e) {
            return e;
          }
          var t = e[Symbol.toPrimitive];
          if (t !== undefined) {
            var n = t.call(e, "string");
            if (i(n) != "object") {
              return n;
            }
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }
          return String(e);
        }(s);
        if ((s = i(a) == "symbol" ? a : a + "") in r) {
          Object.defineProperty(r, s, {
            value: o,
            enumerable: true,
            configurable: true,
            writable: true
          });
        } else {
          r[s] = o;
        }
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      a(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function c(e, t, n, i, o, a, c) {
  c ||= {};
  if (typeof c == "function") {
    c = {
      callback: c
    };
  }
  if (c.context === undefined) {
    c.context = 4;
  }
  if (c.newlineIsToken) {
    throw new Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");
  }
  if (!c.callback) {
    return d((0, r.diffLines)(n, i, c));
  }
  var u = c.callback;
  function d(n) {
    if (n) {
      n.push({
        value: "",
        lines: []
      });
      var r = [];
      var i = 0;
      var l = 0;
      var u = [];
      var d = 1;
      var _ = 1;
      var h = function () {
        var e;
        var t;
        var o;
        var a = n[f];
        var h = a.lines || (e = a.value, t = e.endsWith("\n"), o = e.split("\n").map(function (e) {
          return e + "\n";
        }), t ? o.pop() : o.push(o.pop().slice(0, -1)), o);
        a.lines = h;
        if (a.added || a.removed) {
          var p;
          if (!i) {
            var m = n[f - 1];
            i = d;
            l = _;
            if (m) {
              u = c.context > 0 ? b(m.lines.slice(-c.context)) : [];
              i -= u.length;
              l -= u.length;
            }
          }
          (p = u).push.apply(p, s(h.map(function (e) {
            return (a.added ? "+" : "-") + e;
          })));
          if (a.added) {
            _ += h.length;
          } else {
            d += h.length;
          }
        } else {
          if (i) {
            if (h.length <= c.context * 2 && f < n.length - 2) {
              var g;
              (g = u).push.apply(g, s(b(h)));
            } else {
              var y;
              var w = Math.min(h.length, c.context);
              (y = u).push.apply(y, s(b(h.slice(0, w))));
              var T = {
                oldStart: i,
                oldLines: d - i + w,
                newStart: l,
                newLines: _ - l + w,
                lines: u
              };
              r.push(T);
              i = 0;
              l = 0;
              u = [];
            }
          }
          d += h.length;
          _ += h.length;
        }
      };
      for (var f = 0; f < n.length; f++) {
        h();
      }
      for (var p = 0, m = r; p < m.length; p++) {
        for (var g = m[p], y = 0; y < g.lines.length; y++) {
          if (g.lines[y].endsWith("\n")) {
            g.lines[y] = g.lines[y].slice(0, -1);
          } else {
            g.lines.splice(y + 1, 0, "\\ No newline at end of file");
            y++;
          }
        }
      }
      return {
        oldFileName: e,
        newFileName: t,
        oldHeader: o,
        newHeader: a,
        hunks: r
      };
    }
    function b(e) {
      return e.map(function (e) {
        return " " + e;
      });
    }
  }
  (0, r.diffLines)(n, i, l(l({}, c), {}, {
    callback: function (e) {
      var t = d(e);
      u(t);
    }
  }));
}
function u(e) {
  if (Array.isArray(e)) {
    return e.map(u).join("\n");
  }
  var t = [];
  if (e.oldFileName == e.newFileName) {
    t.push("Index: " + e.oldFileName);
  }
  t.push("===================================================================");
  t.push("--- " + e.oldFileName + (e.oldHeader === undefined ? "" : "\t" + e.oldHeader));
  t.push("+++ " + e.newFileName + (e.newHeader === undefined ? "" : "\t" + e.newHeader));
  for (var n = 0; n < e.hunks.length; n++) {
    var r = e.hunks[n];
    if (r.oldLines === 0) {
      r.oldStart -= 1;
    }
    if (r.newLines === 0) {
      r.newStart -= 1;
    }
    t.push("@@ -" + r.oldStart + "," + r.oldLines + " +" + r.newStart + "," + r.newLines + " @@");
    t.push.apply(t, r.lines);
  }
  return t.join("\n") + "\n";
}
function d(e, t, n, r, i, s, o) {
  var a;
  if (typeof o == "function") {
    o = {
      callback: o
    };
  }
  if ((a = o) === null || a === undefined || !a.callback) {
    var d = c(e, t, n, r, i, s, o);
    if (!d) {
      return;
    }
    return u(d);
  }
  var _ = o.callback;
  c(e, t, n, r, i, s, l(l({}, o), {}, {
    callback: function (e) {
      if (e) {
        _(u(e));
      } else {
        _();
      }
    }
  }));
}