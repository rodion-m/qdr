var r = require("./2399.js").Buffer;
function i(e, t) {
  this.iconv = t;
}
exports.utf7 = i;
exports.unicode11utf7 = "utf7";
i.prototype.encoder = o;
i.prototype.decoder = a;
i.prototype.bomAware = true;
var s = /[^A-Za-z0-9'\(\),-\.\/:\? \n\r\t]+/g;
function o(e, t) {
  this.iconv = t.iconv;
}
function a(e, t) {
  this.iconv = t.iconv;
  this.inBase64 = false;
  this.base64Accum = "";
}
o.prototype.write = function (e) {
  return r.from(e.replace(s, function (e) {
    return "+" + (e === "+" ? "" : this.iconv.encode(e, "utf16-be").toString("base64").replace(/=+$/, "")) + "-";
  }.bind(this)));
};
o.prototype.end = function () {};
var l = /[A-Za-z0-9\/+]/;
var c = [];
for (var u = 0; u < 256; u++) {
  c[u] = l.test(String.fromCharCode(u));
}
var d = "+".charCodeAt(0);
var _ = "-".charCodeAt(0);
var h = "&".charCodeAt(0);
function f(e, t) {
  this.iconv = t;
}
function p(e, t) {
  this.iconv = t.iconv;
  this.inBase64 = false;
  this.base64Accum = r.alloc(6);
  this.base64AccumIdx = 0;
}
function m(e, t) {
  this.iconv = t.iconv;
  this.inBase64 = false;
  this.base64Accum = "";
}
a.prototype.write = function (e) {
  var t = "";
  var n = 0;
  var i = this.inBase64;
  var s = this.base64Accum;
  for (var o = 0; o < e.length; o++) {
    if (i) {
      if (!c[e[o]]) {
        if (o == n && e[o] == _) {
          t += "+";
        } else {
          var a = s + this.iconv.decode(e.slice(n, o), "ascii");
          t += this.iconv.decode(r.from(a, "base64"), "utf16-be");
        }
        if (e[o] != _) {
          o--;
        }
        n = o + 1;
        i = false;
        s = "";
      }
    } else if (e[o] == d) {
      t += this.iconv.decode(e.slice(n, o), "ascii");
      n = o + 1;
      i = true;
    }
  }
  if (i) {
    var l = (a = s + this.iconv.decode(e.slice(n), "ascii")).length - a.length % 8;
    s = a.slice(l);
    a = a.slice(0, l);
    t += this.iconv.decode(r.from(a, "base64"), "utf16-be");
  } else {
    t += this.iconv.decode(e.slice(n), "ascii");
  }
  this.inBase64 = i;
  this.base64Accum = s;
  return t;
};
a.prototype.end = function () {
  var e = "";
  if (this.inBase64 && this.base64Accum.length > 0) {
    e = this.iconv.decode(r.from(this.base64Accum, "base64"), "utf16-be");
  }
  this.inBase64 = false;
  this.base64Accum = "";
  return e;
};
exports.utf7imap = f;
f.prototype.encoder = p;
f.prototype.decoder = m;
f.prototype.bomAware = true;
p.prototype.write = function (e) {
  var t = this.inBase64;
  var n = this.base64Accum;
  var i = this.base64AccumIdx;
  var s = r.alloc(e.length * 5 + 10);
  var o = 0;
  for (var a = 0; a < e.length; a++) {
    var l = e.charCodeAt(a);
    if (l >= 32 && l <= 126) {
      if (t) {
        if (i > 0) {
          o += s.write(n.slice(0, i).toString("base64").replace(/\//g, ",").replace(/=+$/, ""), o);
          i = 0;
        }
        s[o++] = _;
        t = false;
      }
      if (!t) {
        s[o++] = l;
        if (l === h) {
          s[o++] = _;
        }
      }
    } else {
      if (!t) {
        s[o++] = h;
        t = true;
      }
      if (t) {
        n[i++] = l >> 8;
        n[i++] = l & 255;
        if (i == n.length) {
          o += s.write(n.toString("base64").replace(/\//g, ","), o);
          i = 0;
        }
      }
    }
  }
  this.inBase64 = t;
  this.base64AccumIdx = i;
  return s.slice(0, o);
};
p.prototype.end = function () {
  var e = r.alloc(10);
  var t = 0;
  if (this.inBase64) {
    if (this.base64AccumIdx > 0) {
      t += e.write(this.base64Accum.slice(0, this.base64AccumIdx).toString("base64").replace(/\//g, ",").replace(/=+$/, ""), t);
      this.base64AccumIdx = 0;
    }
    e[t++] = _;
    this.inBase64 = false;
  }
  return e.slice(0, t);
};
var g = c.slice();
g[",".charCodeAt(0)] = true;
m.prototype.write = function (e) {
  var t = "";
  var n = 0;
  var i = this.inBase64;
  var s = this.base64Accum;
  for (var o = 0; o < e.length; o++) {
    if (i) {
      if (!g[e[o]]) {
        if (o == n && e[o] == _) {
          t += "&";
        } else {
          var a = s + this.iconv.decode(e.slice(n, o), "ascii").replace(/,/g, "/");
          t += this.iconv.decode(r.from(a, "base64"), "utf16-be");
        }
        if (e[o] != _) {
          o--;
        }
        n = o + 1;
        i = false;
        s = "";
      }
    } else if (e[o] == h) {
      t += this.iconv.decode(e.slice(n, o), "ascii");
      n = o + 1;
      i = true;
    }
  }
  if (i) {
    var l = (a = s + this.iconv.decode(e.slice(n), "ascii").replace(/,/g, "/")).length - a.length % 8;
    s = a.slice(l);
    a = a.slice(0, l);
    t += this.iconv.decode(r.from(a, "base64"), "utf16-be");
  } else {
    t += this.iconv.decode(e.slice(n), "ascii");
  }
  this.inBase64 = i;
  this.base64Accum = s;
  return t;
};
m.prototype.end = function () {
  var e = "";
  if (this.inBase64 && this.base64Accum.length > 0) {
    e = this.iconv.decode(r.from(this.base64Accum, "base64"), "utf16-be");
  }
  this.inBase64 = false;
  this.base64Accum = "";
  return e;
};