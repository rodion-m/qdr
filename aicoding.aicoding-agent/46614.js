function n(e, t, n) {
  if (e.slice(0, t.length) != t) {
    throw Error(`string ${JSON.stringify(e)} doesn't start with prefix ${JSON.stringify(t)}; this is a bug`);
  }
  return n + e.slice(t.length);
}
function r(e, t, n) {
  if (!t) {
    return e + n;
  }
  if (e.slice(-t.length) != t) {
    throw Error(`string ${JSON.stringify(e)} doesn't end with suffix ${JSON.stringify(t)}; this is a bug`);
  }
  return e.slice(0, -t.length) + n;
}
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.hasOnlyUnixLineEndings = function (e) {
  return !e.includes("\r\n") && e.includes("\n");
};
exports.hasOnlyWinLineEndings = function (e) {
  return e.includes("\r\n") && !e.startsWith("\n") && !e.match(/[^\r]\n/);
};
exports.longestCommonPrefix = function (e, t) {
  var n;
  for (n = 0; n < e.length && n < t.length; n++) {
    if (e[n] != t[n]) {
      return e.slice(0, n);
    }
  }
  return e.slice(0, n);
};
exports.longestCommonSuffix = function (e, t) {
  var n;
  if (!e || !t || e[e.length - 1] != t[t.length - 1]) {
    return "";
  }
  for (n = 0; n < e.length && n < t.length; n++) {
    if (e[e.length - (n + 1)] != t[t.length - (n + 1)]) {
      return e.slice(-n);
    }
  }
  return e.slice(-n);
};
exports.maximumOverlap = function (e, t) {
  return t.slice(0, function (e, t) {
    var n = 0;
    if (e.length > t.length) {
      n = e.length - t.length;
    }
    var r = t.length;
    if (e.length < t.length) {
      r = e.length;
    }
    var i = Array(r);
    var s = 0;
    i[0] = 0;
    for (var o = 1; o < r; o++) {
      for (t[o] == t[s] ? i[o] = i[s] : i[o] = s; s > 0 && t[o] != t[s];) {
        s = i[s];
      }
      if (t[o] == t[s]) {
        s++;
      }
    }
    s = 0;
    for (var a = n; a < e.length; a++) {
      while (s > 0 && e[a] != t[s]) {
        s = i[s];
      }
      if (e[a] == t[s]) {
        s++;
      }
    }
    return s;
  }(e, t));
};
exports.removePrefix = function (e, t) {
  return n(e, t, "");
};
exports.removeSuffix = function (e, t) {
  return r(e, t, "");
};
exports.replacePrefix = n;
exports.replaceSuffix = r;