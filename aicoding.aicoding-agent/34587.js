Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.joinPathSegments = undefined;
exports.joinPathSegments = function (e, t, n) {
  if (e.endsWith(n)) {
    return e + t;
  } else {
    return e + n + t;
  }
};