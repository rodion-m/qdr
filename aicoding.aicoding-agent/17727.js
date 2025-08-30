var r = require("./7897.js").q.ERR_INVALID_OPT_VALUE;
module.exports = {
  getHighWaterMark: function (e, t, n, i) {
    var s = function (e, t, n) {
      return e.highWaterMark ?? (t ? e[n] : null);
    }(t, i, n);
    if (s != null) {
      if (!isFinite(s) || Math.floor(s) !== s || s < 0) {
        throw new r(i ? n : "highWaterMark", s);
      }
      return Math.floor(s);
    }
    if (e.objectMode) {
      return 16;
    } else {
      return 16384;
    }
  }
};