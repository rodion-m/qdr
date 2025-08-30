Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = function (e) {
  return function (...t) {
    if (e === null) {
      throw new Error("Callback was already called.");
    }
    var n = e;
    e = null;
    n.apply(this, t);
  };
};
module.exports = exports.default;