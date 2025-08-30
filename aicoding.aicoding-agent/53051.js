Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.calcLineCount = l;
exports.merge = function (e, t, n) {
  e = c(e, n);
  t = c(t, n);
  var r = {};
  if (e.index || t.index) {
    r.index = e.index || t.index;
  }
  if (e.newFileName || t.newFileName) {
    if (u(e)) {
      if (u(t)) {
        r.oldFileName = d(r, e.oldFileName, t.oldFileName);
        r.newFileName = d(r, e.newFileName, t.newFileName);
        r.oldHeader = d(r, e.oldHeader, t.oldHeader);
        r.newHeader = d(r, e.newHeader, t.newHeader);
      } else {
        r.oldFileName = e.oldFileName;
        r.newFileName = e.newFileName;
        r.oldHeader = e.oldHeader;
        r.newHeader = e.newHeader;
      }
    } else {
      r.oldFileName = t.oldFileName || e.oldFileName;
      r.newFileName = t.newFileName || e.newFileName;
      r.oldHeader = t.oldHeader || e.oldHeader;
      r.newHeader = t.newHeader || e.newHeader;
    }
  }
  r.hunks = [];
  for (var i = 0, s = 0, o = 0, a = 0; i < e.hunks.length || s < t.hunks.length;) {
    var l = e.hunks[i] || {
      oldStart: Infinity
    };
    var p = t.hunks[s] || {
      oldStart: Infinity
    };
    if (_(l, p)) {
      r.hunks.push(h(l, o));
      i++;
      a += l.newLines - l.oldLines;
    } else if (_(p, l)) {
      r.hunks.push(h(p, a));
      s++;
      o += p.newLines - p.oldLines;
    } else {
      var m = {
        oldStart: Math.min(l.oldStart, p.oldStart),
        oldLines: 0,
        newStart: Math.min(l.newStart + o, p.oldStart + a),
        newLines: 0,
        lines: []
      };
      f(m, l.oldStart, l.lines, p.oldStart, p.lines);
      s++;
      i++;
      r.hunks.push(m);
    }
  }
  return r;
};
var r = require("./81286.js");
var i = require("./33719.js");
var s = require("./67780.js");
function o(e) {
  return function (e) {
    if (Array.isArray(e)) {
      return a(e);
    }
  }(e) || function (e) {
    if (typeof Symbol != "undefined" && e[Symbol.iterator] != null || e["@@iterator"] != null) {
      return Array.from(e);
    }
  }(e) || function (e, t) {
    if (e) {
      if (typeof e == "string") {
        return a(e, t);
      }
      var n = Object.prototype.toString.call(e).slice(8, -1);
      if (n === "Object" && e.constructor) {
        n = e.constructor.name;
      }
      if (n === "Map" || n === "Set") {
        return Array.from(e);
      } else if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
        return a(e, t);
      } else {
        return undefined;
      }
    }
  }(e) || function () {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }();
}
function a(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = new Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function l(e) {
  var t = M(e.lines);
  var n = t.oldLines;
  var r = t.newLines;
  if (n !== undefined) {
    e.oldLines = n;
  } else {
    delete e.oldLines;
  }
  if (r !== undefined) {
    e.newLines = r;
  } else {
    delete e.newLines;
  }
}
function c(e, t) {
  if (typeof e == "string") {
    if (/^@@/m.test(e) || /^Index:/m.test(e)) {
      return (0, i.parsePatch)(e)[0];
    }
    if (!t) {
      throw new Error("Must provide a base reference or pass in a patch");
    }
    return (0, r.structuredPatch)(undefined, undefined, t, e);
  }
  return e;
}
function u(e) {
  return e.newFileName && e.newFileName !== e.oldFileName;
}
function d(e, t, n) {
  if (t === n) {
    return t;
  } else {
    e.conflict = true;
    return {
      mine: t,
      theirs: n
    };
  }
}
function _(e, t) {
  return e.oldStart < t.oldStart && e.oldStart + e.oldLines < t.oldStart;
}
function h(e, t) {
  return {
    oldStart: e.oldStart,
    oldLines: e.oldLines,
    newStart: e.newStart + t,
    newLines: e.newLines,
    lines: e.lines
  };
}
function f(e, t, n, r, i) {
  var s = {
    offset: t,
    lines: n,
    index: 0
  };
  var a = {
    offset: r,
    lines: i,
    index: 0
  };
  y(e, s, a);
  y(e, a, s);
  while (s.index < s.lines.length && a.index < a.lines.length) {
    var c = s.lines[s.index];
    var u = a.lines[a.index];
    if (c[0] !== "-" && c[0] !== "+" || u[0] !== "-" && u[0] !== "+") {
      if (c[0] === "+" && u[0] === " ") {
        var d;
        (d = e.lines).push.apply(d, o(w(s)));
      } else if (u[0] === "+" && c[0] === " ") {
        var _;
        (_ = e.lines).push.apply(_, o(w(a)));
      } else if (c[0] === "-" && u[0] === " ") {
        m(e, s, a);
      } else if (u[0] === "-" && c[0] === " ") {
        m(e, a, s, true);
      } else if (c === u) {
        e.lines.push(c);
        s.index++;
        a.index++;
      } else {
        g(e, w(s), w(a));
      }
    } else {
      p(e, s, a);
    }
  }
  b(e, s);
  b(e, a);
  l(e);
}
function p(e, t, n) {
  var r = w(t);
  var i = w(n);
  if (T(r) && T(i)) {
    var a;
    var l;
    if ((0, s.arrayStartsWith)(r, i) && E(n, r, r.length - i.length)) {
      (a = e.lines).push.apply(a, o(r));
      return;
    }
    if ((0, s.arrayStartsWith)(i, r) && E(t, i, i.length - r.length)) {
      (l = e.lines).push.apply(l, o(i));
      return;
    }
  } else if ((0, s.arrayEqual)(r, i)) {
    var c;
    (c = e.lines).push.apply(c, o(r));
    return;
  }
  g(e, r, i);
}
function m(e, t, n, r) {
  var i;
  var s = w(t);
  var a = function (e, t) {
    var n = [];
    var r = [];
    for (var i = 0, s = false, o = false; i < t.length && e.index < e.lines.length;) {
      var a = e.lines[e.index];
      var l = t[i];
      if (l[0] === "+") {
        break;
      }
      s = s || a[0] !== " ";
      r.push(l);
      i++;
      if (a[0] === "+") {
        for (o = true; a[0] === "+";) {
          n.push(a);
          a = e.lines[++e.index];
        }
      }
      if (l.substr(1) === a.substr(1)) {
        n.push(a);
        e.index++;
      } else {
        o = true;
      }
    }
    if ((t[i] || "")[0] === "+" && s) {
      o = true;
    }
    if (o) {
      return n;
    }
    while (i < t.length) {
      r.push(t[i++]);
    }
    return {
      merged: r,
      changes: n
    };
  }(n, s);
  if (a.merged) {
    (i = e.lines).push.apply(i, o(a.merged));
  } else {
    g(e, r ? a : s, r ? s : a);
  }
}
function g(e, t, n) {
  e.conflict = true;
  e.lines.push({
    conflict: true,
    mine: t,
    theirs: n
  });
}
function y(e, t, n) {
  while (t.offset < n.offset && t.index < t.lines.length) {
    var r = t.lines[t.index++];
    e.lines.push(r);
    t.offset++;
  }
}
function b(e, t) {
  while (t.index < t.lines.length) {
    var n = t.lines[t.index++];
    e.lines.push(n);
  }
}
function w(e) {
  var t = [];
  var n = e.lines[e.index][0];
  for (; e.index < e.lines.length;) {
    var r = e.lines[e.index];
    if (n === "-" && r[0] === "+") {
      n = "+";
    }
    if (n !== r[0]) {
      break;
    }
    t.push(r);
    e.index++;
  }
  return t;
}
function T(e) {
  return e.reduce(function (e, t) {
    return e && t[0] === "-";
  }, true);
}
function E(e, t, n) {
  for (var r = 0; r < n; r++) {
    var i = t[t.length - n + r].substr(1);
    if (e.lines[e.index + r] !== " " + i) {
      return false;
    }
  }
  e.index += n;
  return true;
}
function M(e) {
  var t = 0;
  var n = 0;
  e.forEach(function (e) {
    if (typeof e != "string") {
      var r = M(e.mine);
      var i = M(e.theirs);
      if (t !== undefined) {
        if (r.oldLines === i.oldLines) {
          t += r.oldLines;
        } else {
          t = undefined;
        }
      }
      if (n !== undefined) {
        if (r.newLines === i.newLines) {
          n += r.newLines;
        } else {
          n = undefined;
        }
      }
    } else {
      if (n !== undefined && (e[0] === "+" || e[0] === " ")) {
        n++;
      }
      if (t !== undefined && (e[0] === "-" || e[0] === " ")) {
        t++;
      }
    }
  });
  return {
    oldLines: t,
    newLines: n
  };
}