Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.arrayDiff = undefined;
exports.diffArrays = function (e, t, n) {
  return s.diff(e, t, n);
};
var r;
var i = (r = require("./95913.js")) && r.__esModule ? r : {
  default: r
};
var s = exports.arrayDiff = new i.default();
s.tokenize = function (e) {
  return e.slice();
};
s.join = s.removeEmpty = function (e) {
  return e;
};