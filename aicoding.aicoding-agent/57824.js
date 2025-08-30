var t = 1000;
var n = t * 60;
var r = n * 60;
var i = r * 24;
var s = i * 7;
function o(e, t, n, r) {
  var i = t >= n * 1.5;
  return Math.round(e / n) + " " + r + (i ? "s" : "");
}
module.exports = function (e, a) {
  a = a || {};
  var l;
  var c;
  var u = typeof e;
  if (u === "string" && e.length > 0) {
    return function (e) {
      if (!((e = String(e)).length > 100)) {
        var o = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(e);
        if (o) {
          var a = parseFloat(o[1]);
          switch ((o[2] || "ms").toLowerCase()) {
            case "years":
            case "year":
            case "yrs":
            case "yr":
            case "y":
              return a * 31557600000;
            case "weeks":
            case "week":
            case "w":
              return a * s;
            case "days":
            case "day":
            case "d":
              return a * i;
            case "hours":
            case "hour":
            case "hrs":
            case "hr":
            case "h":
              return a * r;
            case "minutes":
            case "minute":
            case "mins":
            case "min":
            case "m":
              return a * n;
            case "seconds":
            case "second":
            case "secs":
            case "sec":
            case "s":
              return a * t;
            case "milliseconds":
            case "millisecond":
            case "msecs":
            case "msec":
            case "ms":
              return a;
            default:
              return;
          }
        }
      }
    }(e);
  }
  if (u === "number" && isFinite(e)) {
    if (a.long) {
      l = e;
      if ((c = Math.abs(l)) >= i) {
        return o(l, c, i, "day");
      } else if (c >= r) {
        return o(l, c, r, "hour");
      } else if (c >= n) {
        return o(l, c, n, "minute");
      } else if (c >= t) {
        return o(l, c, t, "second");
      } else {
        return l + " ms";
      }
    } else {
      return function (e) {
        var s = Math.abs(e);
        if (s >= i) {
          return Math.round(e / i) + "d";
        } else if (s >= r) {
          return Math.round(e / r) + "h";
        } else if (s >= n) {
          return Math.round(e / n) + "m";
        } else if (s >= t) {
          return Math.round(e / t) + "s";
        } else {
          return e + "ms";
        }
      }(e);
    }
  }
  throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(e));
};