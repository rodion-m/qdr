Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = function (e) {
  return e && typeof e.length == "number" && e.length >= 0 && e.length % 1 == 0;
};
module.exports = exports.default;