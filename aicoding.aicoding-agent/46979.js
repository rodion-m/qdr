Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = function (e) {
  function t(...t) {
    if (e !== null) {
      var n = e;
      e = null;
      n.apply(this, t);
    }
  }
  Object.assign(t, e);
  return t;
};
module.exports = exports.default;