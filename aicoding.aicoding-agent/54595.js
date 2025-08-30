module.exports = function (e, t) {
  let n;
  let i;
  let s;
  let o = true;
  function a(e) {
    function i() {
      if (t) {
        t(e, n);
      }
      t = null;
    }
    if (o) {
      r(i);
    } else {
      i();
    }
  }
  function l(e, t, r) {
    n[e] = r;
    if (--i === 0 || t) {
      a(t);
    }
  }
  if (Array.isArray(e)) {
    n = [];
    i = e.length;
  } else {
    s = Object.keys(e);
    n = {};
    i = s.length;
  }
  if (i) {
    if (s) {
      s.forEach(function (t) {
        e[t](function (e, n) {
          l(t, e, n);
        });
      });
    } else {
      e.forEach(function (e, t) {
        e(function (e, n) {
          l(t, e, n);
        });
      });
    }
  } else {
    a(null);
  }
  o = false;
};
const r = require("./54375.js");