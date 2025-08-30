Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = function (e) {
  return function (...t) {
    var n = t.pop();
    return e.call(this, t, n);
  };
};
module.exports = exports.default;