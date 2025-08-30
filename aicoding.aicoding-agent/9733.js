Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = function (e) {
  if ((0, r.default)(e)) {
    return function (e) {
      var t = -1;
      var n = e.length;
      return function () {
        if (++t < n) {
          return {
            value: e[t],
            key: t
          };
        } else {
          return null;
        }
      };
    }(e);
  }
  var t;
  var n;
  var s;
  var o;
  var a = (0, i.default)(e);
  if (a) {
    return function (e) {
      var t = -1;
      return function () {
        var n = e.next();
        if (n.done) {
          return null;
        } else {
          t++;
          return {
            value: n.value,
            key: t
          };
        }
      };
    }(a);
  } else {
    n = (t = e) ? Object.keys(t) : [];
    s = -1;
    o = n.length;
    return function e() {
      var r = n[++s];
      if (r === "__proto__") {
        return e();
      } else if (s < o) {
        return {
          value: t[r],
          key: r
        };
      } else {
        return null;
      }
    };
  }
};
var r = s(require("./95616.js"));
var i = s(require("./37818.js"));
function s(e) {
  if (e && e.__esModule) {
    return e;
  } else {
    return {
      default: e
    };
  }
}
module.exports = exports.default;