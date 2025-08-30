Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.diffLines = function (e, t, n) {
  return o.diff(e, t, n);
};
exports.diffTrimmedLines = function (e, t, n) {
  var r = (0, s.generateOptions)(n, {
    ignoreWhitespace: true
  });
  return o.diff(e, t, r);
};
exports.lineDiff = undefined;
var r;
var i = (r = require("./95913.js")) && r.__esModule ? r : {
  default: r
};
var s = require("./68009.js");
var o = exports.lineDiff = new i.default();
o.tokenize = function (e, t) {
  if (t.stripTrailingCr) {
    e = e.replace(/\r\n/g, "\n");
  }
  var n = [];
  var r = e.split(/(\n|\r\n)/);
  if (!r[r.length - 1]) {
    r.pop();
  }
  for (var i = 0; i < r.length; i++) {
    var s = r[i];
    if (i % 2 && !t.newlineIsToken) {
      n[n.length - 1] += s;
    } else {
      n.push(s);
    }
  }
  return n;
};
o.equals = function (e, t, n) {
  if (n.ignoreWhitespace) {
    if (!n.newlineIsToken || !e.includes("\n")) {
      e = e.trim();
    }
    if (!n.newlineIsToken || !t.includes("\n")) {
      t = t.trim();
    }
  } else if (n.ignoreNewlineAtEof && !n.newlineIsToken) {
    if (e.endsWith("\n")) {
      e = e.slice(0, -1);
    }
    if (t.endsWith("\n")) {
      t = t.slice(0, -1);
    }
  }
  return i.default.prototype.equals.call(this, e, t, n);
};