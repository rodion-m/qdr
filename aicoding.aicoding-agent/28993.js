Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isAsyncIterable = exports.isAsyncGenerator = exports.isAsync = undefined;
var r;
var i = (r = require("./44409.js")) && r.__esModule ? r : {
  default: r
};
function s(e) {
  return e[Symbol.toStringTag] === "AsyncFunction";
}
exports.default = function (e) {
  if (typeof e != "function") {
    throw new Error("expected a function");
  }
  if (s(e)) {
    return (0, i.default)(e);
  } else {
    return e;
  }
};
exports.isAsync = s;
exports.isAsyncGenerator = function (e) {
  return e[Symbol.toStringTag] === "AsyncGenerator";
};
exports.isAsyncIterable = function (e) {
  return typeof e[Symbol.asyncIterator] == "function";
};