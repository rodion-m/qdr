var r = require("./2428.js");
var i = {
  "{": "}",
  "(": ")",
  "[": "]"
};
function s(e) {
  if (e[0] === "!") {
    return true;
  }
  for (var t = 0, n = -2, r = -2, s = -2, o = -2, a = -2; t < e.length;) {
    if (e[t] === "*") {
      return true;
    }
    if (e[t + 1] === "?" && /[\].+)]/.test(e[t])) {
      return true;
    }
    if (r !== -1 && e[t] === "[" && e[t + 1] !== "]" && (r < t && (r = e.indexOf("]", t)), r > t)) {
      if (a === -1 || a > r) {
        return true;
      }
      if ((a = e.indexOf("\\", t)) === -1 || a > r) {
        return true;
      }
    }
    if (s !== -1 && e[t] === "{" && e[t + 1] !== "}" && (s = e.indexOf("}", t)) > t && ((a = e.indexOf("\\", t)) === -1 || a > s)) {
      return true;
    }
    if (o !== -1 && e[t] === "(" && e[t + 1] === "?" && /[:!=]/.test(e[t + 2]) && e[t + 3] !== ")" && (o = e.indexOf(")", t)) > t && ((a = e.indexOf("\\", t)) === -1 || a > o)) {
      return true;
    }
    if (n !== -1 && e[t] === "(" && e[t + 1] !== "|" && (n < t && (n = e.indexOf("|", t)), n !== -1 && e[n + 1] !== ")" && (o = e.indexOf(")", n)) > n && ((a = e.indexOf("\\", n)) === -1 || a > o))) {
      return true;
    }
    if (e[t] === "\\") {
      var l = e[t + 1];
      t += 2;
      var c = i[l];
      if (c) {
        var u = e.indexOf(c, t);
        if (u !== -1) {
          t = u + 1;
        }
      }
      if (e[t] === "!") {
        return true;
      }
    } else {
      t++;
    }
  }
  return false;
}
function o(e) {
  if (e[0] === "!") {
    return true;
  }
  for (var t = 0; t < e.length;) {
    if (/[*?{}()[\]]/.test(e[t])) {
      return true;
    }
    if (e[t] === "\\") {
      var n = e[t + 1];
      t += 2;
      var r = i[n];
      if (r) {
        var s = e.indexOf(r, t);
        if (s !== -1) {
          t = s + 1;
        }
      }
      if (e[t] === "!") {
        return true;
      }
    } else {
      t++;
    }
  }
  return false;
}
module.exports = function (e, t) {
  if (typeof e != "string" || e === "") {
    return false;
  }
  if (r(e)) {
    return true;
  }
  var n = s;
  if (t && t.strict === false) {
    n = o;
  }
  return n(e);
};