var r = require("./2399.js").Buffer;
function i() {}
function s() {}
function o() {
  this.overflowByte = -1;
}
function a(e, t) {
  this.iconv = t;
}
function l(e, t) {
  if ((e = e || {}).addBOM === undefined) {
    e.addBOM = true;
  }
  this.encoder = t.iconv.getEncoder("utf-16le", e);
}
function c(e, t) {
  this.decoder = null;
  this.initialBufs = [];
  this.initialBufsLen = 0;
  this.options = e || {};
  this.iconv = t.iconv;
}
function u(e, t) {
  var n = [];
  var r = 0;
  var i = 0;
  var s = 0;
  e: for (var o = 0; o < e.length; o++) {
    for (var a = e[o], l = 0; l < a.length; l++) {
      n.push(a[l]);
      if (n.length === 2) {
        if (r === 0) {
          if (n[0] === 255 && n[1] === 254) {
            return "utf-16le";
          }
          if (n[0] === 254 && n[1] === 255) {
            return "utf-16be";
          }
        }
        if (n[0] === 0 && n[1] !== 0) {
          s++;
        }
        if (n[0] !== 0 && n[1] === 0) {
          i++;
        }
        n.length = 0;
        if (++r >= 100) {
          break e;
        }
      }
    }
  }
  if (s > i) {
    return "utf-16be";
  } else if (s < i) {
    return "utf-16le";
  } else {
    return t || "utf-16le";
  }
}
exports.utf16be = i;
i.prototype.encoder = s;
i.prototype.decoder = o;
i.prototype.bomAware = true;
s.prototype.write = function (e) {
  for (var t = r.from(e, "ucs2"), n = 0; n < t.length; n += 2) {
    var i = t[n];
    t[n] = t[n + 1];
    t[n + 1] = i;
  }
  return t;
};
s.prototype.end = function () {};
o.prototype.write = function (e) {
  if (e.length == 0) {
    return "";
  }
  var t = r.alloc(e.length + 1);
  var n = 0;
  var i = 0;
  for (this.overflowByte !== -1 && (t[0] = e[0], t[1] = this.overflowByte, n = 1, i = 2); n < e.length - 1; n += 2, i += 2) {
    t[i] = e[n + 1];
    t[i + 1] = e[n];
  }
  this.overflowByte = n == e.length - 1 ? e[e.length - 1] : -1;
  return t.slice(0, i).toString("ucs2");
};
o.prototype.end = function () {
  this.overflowByte = -1;
};
exports.utf16 = a;
a.prototype.encoder = l;
a.prototype.decoder = c;
l.prototype.write = function (e) {
  return this.encoder.write(e);
};
l.prototype.end = function () {
  return this.encoder.end();
};
c.prototype.write = function (e) {
  if (!this.decoder) {
    this.initialBufs.push(e);
    this.initialBufsLen += e.length;
    if (this.initialBufsLen < 16) {
      return "";
    }
    var t = u(this.initialBufs, this.options.defaultEncoding);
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
c.prototype.end = function () {
  if (!this.decoder) {
    var e = u(this.initialBufs, this.options.defaultEncoding);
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