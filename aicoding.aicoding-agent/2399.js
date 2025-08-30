var r;
var i = require("./14300.js");
var s = i.Buffer;
var o = {};
for (r in i) {
  if (i.hasOwnProperty(r) && r !== "SlowBuffer" && r !== "Buffer") {
    o[r] = i[r];
  }
}
var a = o.Buffer = {};
for (r in s) {
  if (s.hasOwnProperty(r) && r !== "allocUnsafe" && r !== "allocUnsafeSlow") {
    a[r] = s[r];
  }
}
o.Buffer.prototype = s.prototype;
if (!a.from || a.from === Uint8Array.from) {
  a.from = function (e, t, n) {
    if (typeof e == "number") {
      throw new TypeError("The \"value\" argument must not be of type number. Received type " + typeof e);
    }
    if (e && e.length === undefined) {
      throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e);
    }
    return s(e, t, n);
  };
}
a.alloc ||= function (e, t, n) {
  if (typeof e != "number") {
    throw new TypeError("The \"size\" argument must be of type number. Received type " + typeof e);
  }
  if (e < 0 || e >= 2147483648) {
    throw new RangeError("The value \"" + e + "\" is invalid for option \"size\"");
  }
  var r = s(e);
  if (t && t.length !== 0) {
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
if (!o.kStringMaxLength) {
  try {
    o.kStringMaxLength = process.binding("buffer").kStringMaxLength;
  } catch (e) {}
}
if (!o.constants) {
  o.constants = {
    MAX_LENGTH: o.kMaxLength
  };
  if (o.kStringMaxLength) {
    o.constants.MAX_STRING_LENGTH = o.kStringMaxLength;
  }
}
module.exports = o;