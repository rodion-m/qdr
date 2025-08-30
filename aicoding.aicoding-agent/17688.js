var r = require("./2399.js").Buffer;
function i(e, t) {
  this.iconv = t;
  this.bomAware = true;
  this.isLE = e.isLE;
}
function s(e, t) {
  this.isLE = t.isLE;
  this.highSurrogate = 0;
}
function o(e, t) {
  this.isLE = t.isLE;
  this.badChar = t.iconv.defaultCharUnicode.charCodeAt(0);
  this.overflow = [];
}
function a(e, t, n, r) {
  if (n < 0 || n > 1114111) {
    n = r;
  }
  if (n >= 65536) {
    var i = (n -= 65536) >> 10 | 55296;
    e[t++] = i & 255;
    e[t++] = i >> 8;
    n = n & 1023 | 56320;
  }
  e[t++] = n & 255;
  e[t++] = n >> 8;
  return t;
}
function l(e, t) {
  this.iconv = t;
}
function c(e, t) {
  if ((e = e || {}).addBOM === undefined) {
    e.addBOM = true;
  }
  this.encoder = t.iconv.getEncoder(e.defaultEncoding || "utf-32le", e);
}
function u(e, t) {
  this.decoder = null;
  this.initialBufs = [];
  this.initialBufsLen = 0;
  this.options = e || {};
  this.iconv = t.iconv;
}
function d(e, t) {
  var n = [];
  var r = 0;
  var i = 0;
  var s = 0;
  var o = 0;
  var a = 0;
  e: for (var l = 0; l < e.length; l++) {
    for (var c = e[l], u = 0; u < c.length; u++) {
      n.push(c[u]);
      if (n.length === 4) {
        if (r === 0) {
          if (n[0] === 255 && n[1] === 254 && n[2] === 0 && n[3] === 0) {
            return "utf-32le";
          }
          if (n[0] === 0 && n[1] === 0 && n[2] === 254 && n[3] === 255) {
            return "utf-32be";
          }
        }
        if (n[0] !== 0 || n[1] > 16) {
          s++;
        }
        if (n[3] !== 0 || n[2] > 16) {
          i++;
        }
        if (n[0] === 0 && n[1] === 0 && (n[2] !== 0 || n[3] !== 0)) {
          a++;
        }
        if ((n[0] !== 0 || n[1] !== 0) && n[2] === 0 && n[3] === 0) {
          o++;
        }
        n.length = 0;
        if (++r >= 100) {
          break e;
        }
      }
    }
  }
  if (a - s > o - i) {
    return "utf-32be";
  } else if (a - s < o - i) {
    return "utf-32le";
  } else {
    return t || "utf-32le";
  }
}
exports._utf32 = i;
exports.utf32le = {
  type: "_utf32",
  isLE: true
};
exports.utf32be = {
  type: "_utf32",
  isLE: false
};
exports.ucs4le = "utf32le";
exports.ucs4be = "utf32be";
i.prototype.encoder = s;
i.prototype.decoder = o;
s.prototype.write = function (e) {
  for (var t = r.from(e, "ucs2"), n = r.alloc(t.length * 2), i = this.isLE ? n.writeUInt32LE : n.writeUInt32BE, s = 0, o = 0; o < t.length; o += 2) {
    var a = t.readUInt16LE(o);
    var l = a >= 55296 && a < 56320;
    var c = a >= 56320 && a < 57344;
    if (this.highSurrogate) {
      if (!l && c) {
        var u = 65536 + (this.highSurrogate - 55296 << 10 | a - 56320);
        i.call(n, u, s);
        s += 4;
        this.highSurrogate = 0;
        continue;
      }
      i.call(n, this.highSurrogate, s);
      s += 4;
    }
    if (l) {
      this.highSurrogate = a;
    } else {
      i.call(n, a, s);
      s += 4;
      this.highSurrogate = 0;
    }
  }
  if (s < n.length) {
    n = n.slice(0, s);
  }
  return n;
};
s.prototype.end = function () {
  if (this.highSurrogate) {
    var e = r.alloc(4);
    if (this.isLE) {
      e.writeUInt32LE(this.highSurrogate, 0);
    } else {
      e.writeUInt32BE(this.highSurrogate, 0);
    }
    this.highSurrogate = 0;
    return e;
  }
};
o.prototype.write = function (e) {
  if (e.length === 0) {
    return "";
  }
  var t = 0;
  var n = 0;
  var i = r.alloc(e.length + 4);
  var s = 0;
  var o = this.isLE;
  var l = this.overflow;
  var c = this.badChar;
  if (l.length > 0) {
    for (; t < e.length && l.length < 4; t++) {
      l.push(e[t]);
    }
    if (l.length === 4) {
      n = o ? l[t] | l[t + 1] << 8 | l[t + 2] << 16 | l[t + 3] << 24 : l[t + 3] | l[t + 2] << 8 | l[t + 1] << 16 | l[t] << 24;
      l.length = 0;
      s = a(i, s, n, c);
    }
  }
  for (; t < e.length - 3; t += 4) {
    s = a(i, s, n = o ? e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24 : e[t + 3] | e[t + 2] << 8 | e[t + 1] << 16 | e[t] << 24, c);
  }
  for (; t < e.length; t++) {
    l.push(e[t]);
  }
  return i.slice(0, s).toString("ucs2");
};
o.prototype.end = function () {
  this.overflow.length = 0;
};
exports.utf32 = l;
exports.ucs4 = "utf32";
l.prototype.encoder = c;
l.prototype.decoder = u;
c.prototype.write = function (e) {
  return this.encoder.write(e);
};
c.prototype.end = function () {
  return this.encoder.end();
};
u.prototype.write = function (e) {
  if (!this.decoder) {
    this.initialBufs.push(e);
    this.initialBufsLen += e.length;
    if (this.initialBufsLen < 32) {
      return "";
    }
    var t = d(this.initialBufs, this.options.defaultEncoding);
    this.decoder = this.iconv.getDecoder(t, this.options);
    var n = "";
    for (var r = 0; r < this.initialBufs.length; r++) {
      n += this.decoder.write(this.initialBufs[r]);
    }
    this.initialBufs.length = this.initialBufsLen = 0;
    return n;
  }
  return this.decoder.write(e);
};
u.prototype.end = function () {
  if (!this.decoder) {
    var e = d(this.initialBufs, this.options.defaultEncoding);
    this.decoder = this.iconv.getDecoder(e, this.options);
    var t = "";
    for (var n = 0; n < this.initialBufs.length; n++) {
      t += this.decoder.write(this.initialBufs[n]);
    }
    var r = this.decoder.end();
    if (r) {
      t += r;
    }
    this.initialBufs.length = this.initialBufsLen = 0;
    return t;
  }
  return this.decoder.end();
};