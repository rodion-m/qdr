var r = require("./94826.js").q.ERR_STREAM_PREMATURE_CLOSE;
function i() {}
module.exports = function e(t, n, s) {
  if (typeof n == "function") {
    return e(t, null, n);
  }
  n ||= {};
  s = function (e) {
    var t = false;
    return function () {
      if (!t) {
        t = true;
        for (var n = arguments.length, r = new Array(n), i = 0; i < n; i++) {
          r[i] = arguments[i];
        }
        e.apply(this, r);
      }
    };
  }(s || i);
  var o = n.readable || n.readable !== false && t.readable;
  var a = n.writable || n.writable !== false && t.writable;
  function l() {
    if (!t.writable) {
      u();
    }
  }
  var c = t._writableState && t._writableState.finished;
  function u() {
    a = false;
    c = true;
    if (!o) {
      s.call(t);
    }
  }
  var d = t._readableState && t._readableState.endEmitted;
  function _() {
    o = false;
    d = true;
    if (!a) {
      s.call(t);
    }
  }
  function h(e) {
    s.call(t, e);
  }
  function f() {
    var e;
    if (o && !d) {
      if (!t._readableState || !t._readableState.ended) {
        e = new r();
      }
      return s.call(t, e);
    } else if (a && !c) {
      if (!t._writableState || !t._writableState.ended) {
        e = new r();
      }
      return s.call(t, e);
    } else {
      return undefined;
    }
  }
  function p() {
    t.req.on("finish", u);
  }
  if (function (e) {
    return e.setHeader && typeof e.abort == "function";
  }(t)) {
    t.on("complete", u);
    t.on("abort", f);
    if (t.req) {
      p();
    } else {
      t.on("request", p);
    }
  } else if (a && !t._writableState) {
    t.on("end", l);
    t.on("close", l);
  }
  t.on("end", _);
  t.on("finish", u);
  if (n.error !== false) {
    t.on("error", h);
  }
  t.on("close", f);
  return function () {
    t.removeListener("complete", u);
    t.removeListener("abort", f);
    t.removeListener("request", p);
    if (t.req) {
      t.req.removeListener("finish", u);
    }
    t.removeListener("end", l);
    t.removeListener("close", l);
    t.removeListener("finish", u);
    t.removeListener("end", _);
    t.removeListener("error", h);
    t.removeListener("close", f);
  };
};