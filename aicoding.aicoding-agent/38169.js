Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = function (e, t, n) {
  var r = true;
  var i = false;
  var s = false;
  var o = 1;
  return function a() {
    if (r && !s) {
      if (i) {
        o++;
      } else {
        r = false;
      }
      if (e + o <= n) {
        return e + o;
      }
      s = true;
    }
    if (!i) {
      if (!s) {
        r = true;
      }
      if (t <= e - o) {
        return e - o++;
      } else {
        i = true;
        return a();
      }
    }
  };
};