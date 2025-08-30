Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.cssDiff = undefined;
exports.diffCss = function (e, t, n) {
  return s.diff(e, t, n);
};
var r;
var i = (r = require("./95913.js")) && r.__esModule ? r : {
  default: r
};
var s = exports.cssDiff = new i.default();
s.tokenize = function (e) {
  return e.split(/([{}:;,]|\s+)/);
};