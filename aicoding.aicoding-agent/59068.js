var r = require("./2399.js").Buffer;
function i(e, t) {
  if (!e) {
    throw new Error("SBCS codec is called without the data.");
  }
  if (!e.chars || e.chars.length !== 128 && e.chars.length !== 256) {
    throw new Error("Encoding '" + e.type + "' has incorrect 'chars' (must be of len 128 or 256)");
  }
  if (e.chars.length === 128) {
    var n = "";
    for (var i = 0; i < 128; i++) {
      n += String.fromCharCode(i);
    }
    e.chars = n + e.chars;
  }
  this.decodeBuf = r.from(e.chars, "ucs2");
  var s = r.alloc(65536, t.defaultCharSingleByte.charCodeAt(0));
  for (i = 0; i < e.chars.length; i++) {
    s[e.chars.charCodeAt(i)] = i;
  }
  this.encodeBuf = s;
}
function s(e, t) {
  this.encodeBuf = t.encodeBuf;
}
function o(e, t) {
  this.decodeBuf = t.decodeBuf;
}
exports._sbcs = i;
i.prototype.encoder = s;
i.prototype.decoder = o;
s.prototype.write = function (e) {
  var t = r.alloc(e.length);
  for (var n = 0; n < e.length; n++) {
    t[n] = this.encodeBuf[e.charCodeAt(n)];
  }
  return t;
};
s.prototype.end = function () {};
o.prototype.write = function (e) {
  var t = this.decodeBuf;
  var n = r.alloc(e.length * 2);
  var i = 0;
  var s = 0;
  for (var o = 0; o < e.length; o++) {
    i = e[o] * 2;
    n[s = o * 2] = t[i];
    n[s + 1] = t[i + 1];
  }
  return n.toString("ucs2");
};
o.prototype.end = function () {};