function n(e) {
  return typeof e == "string" || e instanceof String;
}
function r(e) {
  return Array.isArray(e);
}
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.stringArray = exports.array = exports.func = exports.error = exports.number = exports.string = exports.boolean = undefined;
exports.boolean = function (e) {
  return e === true || e === false;
};
exports.string = n;
exports.number = function (e) {
  return typeof e == "number" || e instanceof Number;
};
exports.error = function (e) {
  return e instanceof Error;
};
exports.func = function (e) {
  return typeof e == "function";
};
exports.array = r;
exports.stringArray = function (e) {
  return r(e) && e.every(e => n(e));
};