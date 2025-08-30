function r(e, t, n, r, i, s, o) {
  try {
    var a = e[s](o);
    var l = a.value;
  } catch (e) {
    n(e);
    return;
  }
  if (a.done) {
    t(l);
  } else {
    Promise.resolve(l).then(r, i);
  }
}
function i(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function s(e, t, n) {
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
var o = require("./94826.js").q.ERR_INVALID_ARG_TYPE;
module.exports = function (e, t, n) {
  var a;
  if (t && typeof t.next == "function") {
    a = t;
  } else if (t && t[Symbol.asyncIterator]) {
    a = t[Symbol.asyncIterator]();
  } else {
    if (!t || !t[Symbol.iterator]) {
      throw new o("iterable", ["Iterable"], t);
    }
    a = t[Symbol.iterator]();
  }
  var l = new e(function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t] ?? {};
      if (t % 2) {
        i(Object(n), true).forEach(function (t) {
          s(e, t, n[t]);
        });
      } else if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
      } else {
        i(Object(n)).forEach(function (t) {
          Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
        });
      }
    }
    return e;
  }({
    objectMode: true
  }, n));
  var c = false;
  function u() {
    return d.apply(this, arguments);
  }
  function d() {
    var e;
    e = function* () {
      try {
        var e = yield a.next();
        var t = e.value;
        if (e.done) {
          l.push(null);
        } else if (l.push(yield t)) {
          u();
        } else {
          c = false;
        }
      } catch (e) {
        l.destroy(e);
      }
    };
    d = function () {
      var t = this;
      var n = arguments;
      return new Promise(function (i, s) {
        var o = e.apply(t, n);
        function a(e) {
          r(o, i, s, a, l, "next", e);
        }
        function l(e) {
          r(o, i, s, a, l, "throw", e);
        }
        a(undefined);
      });
    };
    return d.apply(this, arguments);
  }
  l._read = function () {
    if (!c) {
      c = true;
      u();
    }
  };
  return l;
};