Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.canonicalize = l;
exports.diffJson = function (e, t, n) {
  return a.diff(e, t, n);
};
exports.jsonDiff = undefined;
var r;
var i = (r = require("./95913.js")) && r.__esModule ? r : {
  default: r
};
var s = require("./18187.js");
function o(e) {
  o = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  };
  return o(e);
}
var a = exports.jsonDiff = new i.default();
function l(e, t, n, r, i) {
  var s;
  var a;
  t = t || [];
  n = n || [];
  if (r) {
    e = r(i, e);
  }
  s = 0;
  for (; s < t.length; s += 1) {
    if (t[s] === e) {
      return n[s];
    }
  }
  if (Object.prototype.toString.call(e) === "[object Array]") {
    t.push(e);
    a = new Array(e.length);
    n.push(a);
    s = 0;
    for (; s < e.length; s += 1) {
      a[s] = l(e[s], t, n, r, i);
    }
    t.pop();
    n.pop();
    return a;
  }
  if (e && e.toJSON) {
    e = e.toJSON();
  }
  if (o(e) === "object" && e !== null) {
    t.push(e);
    a = {};
    n.push(a);
    var c;
    var u = [];
    for (c in e) {
      if (Object.prototype.hasOwnProperty.call(e, c)) {
        u.push(c);
      }
    }
    u.sort();
    s = 0;
    for (; s < u.length; s += 1) {
      a[c = u[s]] = l(e[c], t, n, r, c);
    }
    t.pop();
    n.pop();
  } else {
    a = e;
  }
  return a;
}
a.useLongestToken = true;
a.tokenize = s.lineDiff.tokenize;
a.castInput = function (e, t) {
  var n = t.undefinedReplacement;
  var r = t.stringifyReplacer;
  var i = r === undefined ? function (e, t) {
    if (t === undefined) {
      return n;
    } else {
      return t;
    }
  } : r;
  if (typeof e == "string") {
    return e;
  } else {
    return JSON.stringify(l(e, null, null, i), i, "  ");
  }
};
a.equals = function (e, t, n) {
  return i.default.prototype.equals.call(a, e.replace(/,([\r\n])/g, "$1"), t.replace(/,([\r\n])/g, "$1"), n);
};