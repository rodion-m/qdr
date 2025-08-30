Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.joinPathSegments = exports.replacePathSegmentSeparator = exports.isAppliedFilter = exports.isFatalError = undefined;
exports.isFatalError = function (e, t) {
  return e.errorFilter === null || !e.errorFilter(t);
};
exports.isAppliedFilter = function (e, t) {
  return e === null || e(t);
};
exports.replacePathSegmentSeparator = function (e, t) {
  return e.split(/[/\\]/).join(t);
};
exports.joinPathSegments = function (e, t, n) {
  if (e === "") {
    return t;
  } else if (e.endsWith(n)) {
    return e + t;
  } else {
    return e + n + t;
  }
};