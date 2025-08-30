var r;
function i(e, t, n) {
  if ((t = function (e) {
    var t = function (e) {
      if (typeof e != "object" || e === null) {
        return e;
      }
      var t = e[Symbol.toPrimitive];
      if (t !== undefined) {
        var n = t.call(e, "string");
        if (typeof n != "object") {
          return n;
        }
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(e);
    }(e);
    if (typeof t == "symbol") {
      return t;
    } else {
      return String(t);
    }
  }(t)) in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
var s = require("./96706.js");
var o = Symbol("lastResolve");
var a = Symbol("lastReject");
var l = Symbol("error");
var c = Symbol("ended");
var u = Symbol("lastPromise");
var d = Symbol("handlePromise");
var _ = Symbol("stream");
function h(e, t) {
  return {
    value: e,
    done: t
  };
}
function f(e) {
  var t = e[o];
  if (t !== null) {
    var n = e[_].read();
    if (n !== null) {
      e[u] = null;
      e[o] = null;
      e[a] = null;
      t(h(n, false));
    }
  }
}
function p(e) {
  process.nextTick(f, e);
}
var m = Object.getPrototypeOf(function () {});
var g = Object.setPrototypeOf((i(r = {
  get stream() {
    return this[_];
  },
  next: function () {
    var e = this;
    var t = this[l];
    if (t !== null) {
      return Promise.reject(t);
    }
    if (this[c]) {
      return Promise.resolve(h(undefined, true));
    }
    if (this[_].destroyed) {
      return new Promise(function (t, n) {
        process.nextTick(function () {
          if (e[l]) {
            n(e[l]);
          } else {
            t(h(undefined, true));
          }
        });
      });
    }
    var n;
    var r = this[u];
    if (r) {
      n = new Promise(function (e, t) {
        return function (n, r) {
          e.then(function () {
            if (t[c]) {
              n(h(undefined, true));
            } else {
              t[d](n, r);
            }
          }, r);
        };
      }(r, this));
    } else {
      var i = this[_].read();
      if (i !== null) {
        return Promise.resolve(h(i, false));
      }
      n = new Promise(this[d]);
    }
    this[u] = n;
    return n;
  }
}, Symbol.asyncIterator, function () {
  return this;
}), i(r, "return", function () {
  var e = this;
  return new Promise(function (t, n) {
    e[_].destroy(null, function (e) {
      if (e) {
        n(e);
      } else {
        t(h(undefined, true));
      }
    });
  });
}), r), m);
module.exports = function (e) {
  var t;
  var n = Object.create(g, (i(t = {}, _, {
    value: e,
    writable: true
  }), i(t, o, {
    value: null,
    writable: true
  }), i(t, a, {
    value: null,
    writable: true
  }), i(t, l, {
    value: null,
    writable: true
  }), i(t, c, {
    value: e._readableState.endEmitted,
    writable: true
  }), i(t, d, {
    value: function (e, t) {
      var r = n[_].read();
      if (r) {
        n[u] = null;
        n[o] = null;
        n[a] = null;
        e(h(r, false));
      } else {
        n[o] = e;
        n[a] = t;
      }
    },
    writable: true
  }), t));
  n[u] = null;
  s(e, function (e) {
    if (e && e.code !== "ERR_STREAM_PREMATURE_CLOSE") {
      var t = n[a];
      if (t !== null) {
        n[u] = null;
        n[o] = null;
        n[a] = null;
        t(e);
      }
      n[l] = e;
      return;
    }
    var r = n[o];
    if (r !== null) {
      n[u] = null;
      n[o] = null;
      n[a] = null;
      r(h(undefined, true));
    }
    n[c] = true;
  });
  e.on("readable", p.bind(null, n));
  return n;
};