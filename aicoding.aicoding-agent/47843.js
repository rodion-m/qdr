Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isEnoentCodeError = undefined;
exports.isEnoentCodeError = function (e) {
  return e.code === "ENOENT";
};