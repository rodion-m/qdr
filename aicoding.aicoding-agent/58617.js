Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = function (e, t, n, r) {
  let s = false;
  let o = false;
  let a = false;
  let l = 0;
  let c = 0;
  function u() {
    if (!(l >= t) && !a && !s) {
      a = true;
      e.next().then(({
        value: e,
        done: t
      }) => {
        if (!o && !s) {
          a = false;
          if (t) {
            s = true;
            if (l <= 0) {
              r(null);
            }
            return;
          }
          l++;
          n(e, c, d);
          c++;
          u();
        }
      }).catch(_);
    }
  }
  function d(e, t) {
    l -= 1;
    if (!o) {
      if (e) {
        return _(e);
      } else if (e === false) {
        s = true;
        o = true;
        return;
      } else if (t === i.default || s && l <= 0) {
        s = true;
        return r(null);
      } else {
        u();
        return;
      }
    }
  }
  function _(e) {
    if (!o) {
      a = false;
      s = true;
      r(e);
    }
  }
  u();
};
var r;
var i = (r = require("./1605.js")) && r.__esModule ? r : {
  default: r
};
module.exports = exports.default;