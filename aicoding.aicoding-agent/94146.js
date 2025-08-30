Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.diffSentences = function (e, t, n) {
  return s.diff(e, t, n);
};
exports.sentenceDiff = undefined;
var r;
var i = (r = require("./95913.js")) && r.__esModule ? r : {
  default: r
};
var s = exports.sentenceDiff = new i.default();
s.tokenize = function (e) {
  return e.split(/(\S.+?[.!?])(?=\s+|$)/);
};