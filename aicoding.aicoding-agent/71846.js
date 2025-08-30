Object.defineProperty(exports, "__esModule", {
  value: true
});
var r = u(require("./95616.js"));
var i = u(require("./1605.js"));
var s = u(require("./97388.js"));
var o = u(require("./46979.js"));
var a = u(require("./13362.js"));
var l = u(require("./28993.js"));
var c = u(require("./2795.js"));
function u(e) {
  if (e && e.__esModule) {
    return e;
  } else {
    return {
      default: e
    };
  }
}
function d(e, t, n) {
  n = (0, o.default)(n);
  var r = 0;
  var s = 0;
  var {
    length: l
  } = e;
  var c = false;
  function u(e, t) {
    if (e === false) {
      c = true;
    }
    if (c !== true) {
      if (e) {
        n(e);
      } else if (++s === l || t === i.default) {
        n(null);
      }
    }
  }
  for (l === 0 && n(null); r < l; r++) {
    t(e[r], r, (0, a.default)(u));
  }
}
function _(e, t, n) {
  return (0, s.default)(e, Infinity, t, n);
}
exports.default = (0, c.default)(function (e, t, n) {
  return ((0, r.default)(e) ? d : _)(e, (0, l.default)(t), n);
}, 3);
module.exports = exports.default;