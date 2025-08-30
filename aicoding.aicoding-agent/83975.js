function n(e) {
  n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  };
  return n(e);
}
function r(e, t) {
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
function i(e) {
  for (var t = 1; t < arguments.length; t++) {
    var i = arguments[t] ?? {};
    if (t % 2) {
      r(Object(i), true).forEach(function (t) {
        var r;
        var s;
        var o;
        var a;
        r = e;
        s = t;
        o = i[t];
        a = function (e) {
          if (n(e) != "object" || !e) {
            return e;
          }
          var t = e[Symbol.toPrimitive];
          if (t !== undefined) {
            var r = t.call(e, "string");
            if (n(r) != "object") {
              return r;
            }
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }
          return String(e);
        }(s);
        if ((s = n(a) == "symbol" ? a : a + "") in r) {
          Object.defineProperty(r, s, {
            value: o,
            enumerable: true,
            configurable: true,
            writable: true
          });
        } else {
          r[s] = o;
        }
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(i));
    } else {
      r(Object(i)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(i, t));
      });
    }
  }
  return e;
}
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isUnix = function (e) {
  if (!Array.isArray(e)) {
    e = [e];
  }
  return !e.some(function (e) {
    return e.hunks.some(function (e) {
      return e.lines.some(function (e) {
        return !e.startsWith("\\") && e.endsWith("\r");
      });
    });
  });
};
exports.isWin = function (e) {
  if (!Array.isArray(e)) {
    e = [e];
  }
  return e.some(function (e) {
    return e.hunks.some(function (e) {
      return e.lines.some(function (e) {
        return e.endsWith("\r");
      });
    });
  }) && e.every(function (e) {
    return e.hunks.every(function (e) {
      return e.lines.every(function (t, n) {
        var r;
        return t.startsWith("\\") || t.endsWith("\r") || ((r = e.lines[n + 1]) === null || r === undefined ? undefined : r.startsWith("\\"));
      });
    });
  });
};
exports.unixToWin = function e(t) {
  if (Array.isArray(t)) {
    return t.map(e);
  } else {
    return i(i({}, t), {}, {
      hunks: t.hunks.map(function (e) {
        return i(i({}, e), {}, {
          lines: e.lines.map(function (t, n) {
            var r;
            if (t.startsWith("\\") || t.endsWith("\r") || (r = e.lines[n + 1]) !== null && r !== undefined && r.startsWith("\\")) {
              return t;
            } else {
              return t + "\r";
            }
          })
        });
      })
    });
  }
};
exports.winToUnix = function e(t) {
  if (Array.isArray(t)) {
    return t.map(e);
  } else {
    return i(i({}, t), {}, {
      hunks: t.hunks.map(function (e) {
        return i(i({}, e), {}, {
          lines: e.lines.map(function (e) {
            if (e.endsWith("\r")) {
              return e.substring(0, e.length - 1);
            } else {
              return e;
            }
          })
        });
      })
    });
  }
};