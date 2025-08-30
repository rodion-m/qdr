Object.defineProperty(exports, "__esModule", {
  value: true
});
var r = c(require("./46979.js"));
var i = c(require("./9733.js"));
var s = c(require("./13362.js"));
var o = require("./28993.js");
var a = c(require("./58617.js"));
var l = c(require("./1605.js"));
function c(e) {
  if (e && e.__esModule) {
    return e;
  } else {
    return {
      default: e
    };
  }
}
exports.default = e => (t, n, c) => {
  c = (0, r.default)(c);
  if (e <= 0) {
    throw new RangeError("concurrency limit cannot be less than 1");
  }
  if (!t) {
    return c(null);
  }
  if ((0, o.isAsyncGenerator)(t)) {
    return (0, a.default)(t, e, n, c);
  }
  if ((0, o.isAsyncIterable)(t)) {
    return (0, a.default)(t[Symbol.asyncIterator](), e, n, c);
  }
  var u = (0, i.default)(t);
  var d = false;
  var _ = false;
  var h = 0;
  var f = false;
  function p(e, t) {
    if (!_) {
      h -= 1;
      if (e) {
        d = true;
        c(e);
      } else if (e === false) {
        d = true;
        _ = true;
      } else {
        if (t === l.default || d && h <= 0) {
          d = true;
          return c(null);
        }
        if (!f) {
          m();
        }
      }
    }
  }
  function m() {
    for (f = true; h < e && !d;) {
      var t = u();
      if (t === null) {
        d = true;
        if (h <= 0) {
          c(null);
        }
        return;
      }
      h += 1;
      n(t.value, t.key, (0, s.default)(p));
    }
    f = false;
  }
  m();
};
module.exports = exports.default;