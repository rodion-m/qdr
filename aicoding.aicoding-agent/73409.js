Object.defineProperty(exports, "__esModule", {
  value: true
});
var r = o(require("./95616.js"));
var i = o(require("./28993.js"));
var s = o(require("./2795.js"));
function o(e) {
  if (e && e.__esModule) {
    return e;
  } else {
    return {
      default: e
    };
  }
}
exports.default = (0, s.default)((e, t, n) => {
  var s = (0, r.default)(t) ? [] : {};
  e(t, (e, t, n) => {
    (0, i.default)(e)((e, ...r) => {
      if (r.length < 2) {
        [r] = r;
      }
      s[t] = r;
      n(e);
    });
  }, e => n(e, s));
}, 3);
module.exports = exports.default;