Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = function (e, t) {
  t ||= e.length;
  if (!t) {
    throw new Error("arity is undefined");
  }
  return function (...n) {
    if (typeof n[t - 1] == "function") {
      return e.apply(this, n);
    } else {
      return new Promise((r, i) => {
        n[t - 1] = (e, ...t) => {
          if (e) {
            return i(e);
          }
          r(t.length > 1 ? t : t[0]);
        };
        e.apply(this, n);
      });
    }
  };
};
module.exports = exports.default;