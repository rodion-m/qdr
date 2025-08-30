Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.applyPatch = l;
exports.applyPatches = function (e, t) {
  if (typeof e == "string") {
    e = (0, o.parsePatch)(e);
  }
  var n = 0;
  (function r() {
    var i = e[n++];
    if (!i) {
      return t.complete();
    }
    t.loadFile(i, function (e, n) {
      if (e) {
        return t.complete(e);
      }
      var s = l(n, i, t);
      t.patched(i, s, function (e) {
        if (e) {
          return t.complete(e);
        }
        r();
      });
    });
  })();
};
var r;
var i = require("./46614.js");
var s = require("./83975.js");
var o = require("./33719.js");
var a = (r = require("./38169.js")) && r.__esModule ? r : {
  default: r
};
function l(e, t, n = {}) {
  if (typeof t == "string") {
    t = (0, o.parsePatch)(t);
  }
  if (Array.isArray(t)) {
    if (t.length > 1) {
      throw new Error("applyPatch only works with a single input.");
    }
    t = t[0];
  }
  if (n.autoConvertLineEndings || n.autoConvertLineEndings == null) {
    if ((0, i.hasOnlyWinLineEndings)(e) && (0, s.isUnix)(t)) {
      t = (0, s.unixToWin)(t);
    } else if ((0, i.hasOnlyUnixLineEndings)(e) && (0, s.isWin)(t)) {
      t = (0, s.winToUnix)(t);
    }
  }
  var r = e.split("\n");
  var l = t.hunks;
  var c = n.compareLine || function (e, t, n, r) {
    return t === r;
  };
  var u = n.fuzzFactor || 0;
  var d = 0;
  if (u < 0 || !Number.isInteger(u)) {
    throw new Error("fuzzFactor must be a non-negative integer");
  }
  if (!l.length) {
    return e;
  }
  var _ = "";
  var h = false;
  var f = false;
  for (var p = 0; p < l[l.length - 1].lines.length; p++) {
    var m = l[l.length - 1].lines[p];
    if (m[0] == "\\") {
      if (_[0] == "+") {
        h = true;
      } else if (_[0] == "-") {
        f = true;
      }
    }
    _ = m;
  }
  if (h) {
    if (f) {
      if (!u && r[r.length - 1] == "") {
        return false;
      }
    } else if (r[r.length - 1] == "") {
      r.pop();
    } else if (!u) {
      return false;
    }
  } else if (f) {
    if (r[r.length - 1] != "") {
      r.push("");
    } else if (!u) {
      return false;
    }
  }
  function g(e, t, n) {
    for (var i = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0, s = !(arguments.length > 4) || arguments[4] === undefined || arguments[4], o = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : [], a = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : 0, l = 0, u = false; i < e.length; i++) {
      var d = e[i];
      var _ = d.length > 0 ? d[0] : " ";
      var h = d.length > 0 ? d.substr(1) : d;
      if (_ === "-") {
        if (!c(t + 1, r[t], _, h)) {
          if (n && r[t] != null) {
            o[a] = r[t];
            return g(e, t + 1, n - 1, i, false, o, a + 1);
          } else {
            return null;
          }
        }
        t++;
        l = 0;
      }
      if (_ === "+") {
        if (!s) {
          return null;
        }
        o[a] = h;
        a++;
        l = 0;
        u = true;
      }
      if (_ === " ") {
        l++;
        o[a] = r[t];
        if (!c(t + 1, r[t], _, h)) {
          if (u || !n) {
            return null;
          } else {
            return r[t] && (g(e, t + 1, n - 1, i + 1, false, o, a + 1) || g(e, t + 1, n - 1, i, false, o, a + 1)) || g(e, t, n - 1, i + 1, false, o, a);
          }
        }
        a++;
        s = true;
        u = false;
        t++;
      }
    }
    a -= l;
    t -= l;
    o.length = a;
    return {
      patchedLines: o,
      oldLineLastI: t - 1
    };
  }
  var y = [];
  var b = 0;
  for (var w = 0; w < l.length; w++) {
    var T = l[w];
    var E = undefined;
    var M = r.length - T.oldLines + u;
    var v = undefined;
    for (var S = 0; S <= u; S++) {
      v = T.oldStart + b - 1;
      for (var C = (0, a.default)(v, d, M); v !== undefined && !(E = g(T.lines, v, S)); v = C());
      if (E) {
        break;
      }
    }
    if (!E) {
      return false;
    }
    for (var L = d; L < v; L++) {
      y.push(r[L]);
    }
    for (var P = 0; P < E.patchedLines.length; P++) {
      var O = E.patchedLines[P];
      y.push(O);
    }
    d = E.oldLineLastI + 1;
    b = v + 1 - T.oldStart;
  }
  for (var k = d; k < r.length; k++) {
    y.push(r[k]);
  }
  return y.join("\n");
}