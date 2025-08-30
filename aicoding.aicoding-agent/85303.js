Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.diffWords = function (e, t, n) {
  if ((n == null ? undefined : n.ignoreWhitespace) == null || n.ignoreWhitespace) {
    return l.diff(e, t, n);
  } else {
    return d(e, t, n);
  }
};
exports.diffWordsWithSpace = d;
exports.wordWithSpaceDiff = exports.wordDiff = undefined;
var r;
var i = (r = require("./95913.js")) && r.__esModule ? r : {
  default: r
};
var s = require("./46614.js");
var o = "a-zA-Z0-9_\\u{C0}-\\u{FF}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
var a = new RegExp(`[${o}]+|\\s+|[^${o}]`, "ug");
var l = exports.wordDiff = new i.default();
function c(e, t, n, r) {
  if (t && n) {
    var i = t.value.match(/^\s*/)[0];
    var o = t.value.match(/\s*$/)[0];
    var a = n.value.match(/^\s*/)[0];
    var l = n.value.match(/\s*$/)[0];
    if (e) {
      var c = (0, s.longestCommonPrefix)(i, a);
      e.value = (0, s.replaceSuffix)(e.value, a, c);
      t.value = (0, s.removePrefix)(t.value, c);
      n.value = (0, s.removePrefix)(n.value, c);
    }
    if (r) {
      var u = (0, s.longestCommonSuffix)(o, l);
      r.value = (0, s.replacePrefix)(r.value, l, u);
      t.value = (0, s.removeSuffix)(t.value, u);
      n.value = (0, s.removeSuffix)(n.value, u);
    }
  } else if (n) {
    if (e) {
      n.value = n.value.replace(/^\s*/, "");
    }
    if (r) {
      r.value = r.value.replace(/^\s*/, "");
    }
  } else if (e && r) {
    var d = r.value.match(/^\s*/)[0];
    var _ = t.value.match(/^\s*/)[0];
    var h = t.value.match(/\s*$/)[0];
    var f = (0, s.longestCommonPrefix)(d, _);
    t.value = (0, s.removePrefix)(t.value, f);
    var p = (0, s.longestCommonSuffix)((0, s.removePrefix)(d, f), h);
    t.value = (0, s.removeSuffix)(t.value, p);
    r.value = (0, s.replacePrefix)(r.value, d, p);
    e.value = (0, s.replaceSuffix)(e.value, d, d.slice(0, d.length - p.length));
  } else if (r) {
    var m = r.value.match(/^\s*/)[0];
    var g = t.value.match(/\s*$/)[0];
    var y = (0, s.maximumOverlap)(g, m);
    t.value = (0, s.removeSuffix)(t.value, y);
  } else if (e) {
    var b = e.value.match(/\s*$/)[0];
    var w = t.value.match(/^\s*/)[0];
    var T = (0, s.maximumOverlap)(b, w);
    t.value = (0, s.removePrefix)(t.value, T);
  }
}
l.equals = function (e, t, n) {
  if (n.ignoreCase) {
    e = e.toLowerCase();
    t = t.toLowerCase();
  }
  return e.trim() === t.trim();
};
l.tokenize = function (e) {
  var t;
  var n = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  if (n.intlSegmenter) {
    if (n.intlSegmenter.resolvedOptions().granularity != "word") {
      throw new Error("The segmenter passed must have a granularity of \"word\"");
    }
    t = Array.from(n.intlSegmenter.segment(e), function (e) {
      return e.segment;
    });
  } else {
    t = e.match(a) || [];
  }
  var r = [];
  var i = null;
  t.forEach(function (e) {
    if (/\s/.test(e)) {
      if (i == null) {
        r.push(e);
      } else {
        r.push(r.pop() + e);
      }
    } else if (/\s/.test(i)) {
      if (r[r.length - 1] == i) {
        r.push(r.pop() + e);
      } else {
        r.push(i + e);
      }
    } else {
      r.push(e);
    }
    i = e;
  });
  return r;
};
l.join = function (e) {
  return e.map(function (e, t) {
    if (t == 0) {
      return e;
    } else {
      return e.replace(/^\s+/, "");
    }
  }).join("");
};
l.postProcess = function (e, t) {
  if (!e || t.oneChangePerToken) {
    return e;
  }
  var n = null;
  var r = null;
  var i = null;
  e.forEach(function (e) {
    if (e.added) {
      r = e;
    } else if (e.removed) {
      i = e;
    } else {
      if (r || i) {
        c(n, i, r, e);
      }
      n = e;
      r = null;
      i = null;
    }
  });
  if (r || i) {
    c(n, i, r, null);
  }
  return e;
};
var u = exports.wordWithSpaceDiff = new i.default();
function d(e, t, n) {
  return u.diff(e, t, n);
}
u.tokenize = function (e) {
  var t = new RegExp(`(\\r?\\n)|[${o}]+|[^\\S\\n\\r]+|[^${o}]`, "ug");
  return e.match(t) || [];
};