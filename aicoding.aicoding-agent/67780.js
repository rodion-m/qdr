function n(e, t) {
  if (t.length > e.length) {
    return false;
  }
  for (var n = 0; n < t.length; n++) {
    if (t[n] !== e[n]) {
      return false;
    }
  }
  return true;
}
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.arrayEqual = function (e, t) {
  return e.length === t.length && n(e, t);
};
exports.arrayStartsWith = n;