Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = function (e) {
  if ((0, s.isAsync)(e)) {
    return function (...t) {
      const n = t.pop();
      return a(e.apply(this, t), n);
    };
  } else {
    return (0, r.default)(function (t, n) {
      var r;
      try {
        r = e.apply(this, t);
      } catch (e) {
        return n(e);
      }
      if (r && typeof r.then == "function") {
        return a(r, n);
      }
      n(null, r);
    });
  }
};
var r = o(require("./43519.js"));
var i = o(require("./3111.js"));
var s = require("./28993.js");
function o(e) {
  if (e && e.__esModule) {
    return e;
  } else {
    return {
      default: e
    };
  }
}
function a(e, t) {
  return e.then(e => {
    l(t, null, e);
  }, e => {
    l(t, e && (e instanceof Error || e.message) ? e : new Error(e));
  });
}
function l(e, t, n) {
  try {
    e(t, n);
  } catch (e) {
    (0, i.default)(e => {
      throw e;
    }, e);
  }
}
module.exports = exports.default;