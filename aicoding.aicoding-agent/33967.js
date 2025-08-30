var r;
var i = require("./7897.js").q;
var s = i.ERR_MISSING_ARGS;
var o = i.ERR_STREAM_DESTROYED;
function a(e) {
  if (e) {
    throw e;
  }
}
function l(e) {
  e();
}
function c(e, t) {
  return e.pipe(t);
}
module.exports = function () {
  for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) {
    t[i] = arguments[i];
  }
  var u;
  var d = function (e) {
    if (e.length) {
      if (typeof e[e.length - 1] != "function") {
        return a;
      } else {
        return e.pop();
      }
    } else {
      return a;
    }
  }(t);
  if (Array.isArray(t[0])) {
    t = t[0];
  }
  if (t.length < 2) {
    throw new s("streams");
  }
  var _ = t.map(function (e, i) {
    var s = i < t.length - 1;
    return function (e, t, i, s) {
      s = function (e) {
        var t = false;
        return function () {
          if (!t) {
            t = true;
            e.apply(undefined, arguments);
          }
        };
      }(s);
      var a = false;
      e.on("close", function () {
        a = true;
      });
      if (r === undefined) {
        r = require("./96706.js");
      }
      r(e, {
        readable: t,
        writable: i
      }, function (e) {
        if (e) {
          return s(e);
        }
        a = true;
        s();
      });
      var l = false;
      return function (t) {
        if (!a && !l) {
          l = true;
          if (function (e) {
            return e.setHeader && typeof e.abort == "function";
          }(e)) {
            return e.abort();
          } else if (typeof e.destroy == "function") {
            return e.destroy();
          } else {
            s(t || new o("pipe"));
            return;
          }
        }
      };
    }(e, s, i > 0, function (e) {
      u ||= e;
      if (e) {
        _.forEach(l);
      }
      if (!s) {
        _.forEach(l);
        d(u);
      }
    });
  });
  return t.reduce(c);
};