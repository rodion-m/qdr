Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isEmpty = exports.isString = undefined;
exports.isString = function (e) {
  return typeof e == "string";
};
exports.isEmpty = function (e) {
  return e === "";
};