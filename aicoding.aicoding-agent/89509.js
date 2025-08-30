var r = require("./14300.js");
var i = r.Buffer;
function s(e, t) {
  for (var n in e) {
    t[n] = e[n];
  }
}
function o(e, t, n) {
  return i(e, t, n);
}
if (i.from && i.alloc && i.allocUnsafe && i.allocUnsafeSlow) {
  module.exports = r;
} else {
  s(r, exports);
  exports.Buffer = o;
}
s(i, o);
o.from = function (e, t, n) {
  if (typeof e == "number") {
    throw new TypeError("Argument must not be a number");
  }
  return i(e, t, n);
};
o.alloc = function (e, t, n) {
  if (typeof e != "number") {
    throw new TypeError("Argument must be a number");
  }
  var r = i(e);
  if (t !== undefined) {
    if (typeof n == "string") {
      r.fill(t, n);
    } else {
      r.fill(t);
    }
  } else {
    r.fill(0);
  }
  return r;
};
o.allocUnsafe = function (e) {
  if (typeof e != "number") {
    throw new TypeError("Argument must be a number");
  }
  return i(e);
};
o.allocUnsafeSlow = function (e) {
  if (typeof e != "number") {
    throw new TypeError("Argument must be a number");
  }
  return r.SlowBuffer(e);
};