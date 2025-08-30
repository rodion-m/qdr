var r = require("./2399.js").Buffer;
function i(e, t) {
  this.enc = e.encodingName;
  this.bomAware = e.bomAware;
  if (this.enc === "base64") {
    this.encoder = l;
  } else if (this.enc === "cesu8") {
    this.enc = "utf8";
    this.encoder = c;
    if (r.from("eda0bdedb2a9", "hex").toString() !== "💩") {
      this.decoder = u;
      this.defaultCharUnicode = t.defaultCharUnicode;
    }
  }
}
module.exports = {
  utf8: {
    type: "_internal",
    bomAware: true
  },
  cesu8: {
    type: "_internal",
    bomAware: true
  },
  unicode11utf8: "utf8",
  ucs2: {
    type: "_internal",
    bomAware: true
  },
  utf16le: "ucs2",
  binary: {
    type: "_internal"
  },
  base64: {
    type: "_internal"
  },
  hex: {
    type: "_internal"
  },
  _internal: i
};
i.prototype.encoder = a;
i.prototype.decoder = o;
var s = require("./71576.js").StringDecoder;
function o(e, t) {
  this.decoder = new s(t.enc);
}
function a(e, t) {
  this.enc = t.enc;
}
function l(e, t) {
  this.prevStr = "";
}
function c(e, t) {}
function u(e, t) {
  this.acc = 0;
  this.contBytes = 0;
  this.accBytes = 0;
  this.defaultCharUnicode = t.defaultCharUnicode;
}
s.prototype.end ||= function () {};
o.prototype.write = function (e) {
  if (!r.isBuffer(e)) {
    e = r.from(e);
  }
  return this.decoder.write(e);
};
o.prototype.end = function () {
  return this.decoder.end();
};
a.prototype.write = function (e) {
  return r.from(e, this.enc);
};
a.prototype.end = function () {};
l.prototype.write = function (e) {
  var t = (e = this.prevStr + e).length - e.length % 4;
  this.prevStr = e.slice(t);
  e = e.slice(0, t);
  return r.from(e, "base64");
};
l.prototype.end = function () {
  return r.from(this.prevStr, "base64");
};
c.prototype.write = function (e) {
  var t = r.alloc(e.length * 3);
  var n = 0;
  for (var i = 0; i < e.length; i++) {
    var s = e.charCodeAt(i);
    if (s < 128) {
      t[n++] = s;
    } else if (s < 2048) {
      t[n++] = 192 + (s >>> 6);
      t[n++] = 128 + (s & 63);
    } else {
      t[n++] = 224 + (s >>> 12);
      t[n++] = 128 + (s >>> 6 & 63);
      t[n++] = 128 + (s & 63);
    }
  }
  return t.slice(0, n);
};
c.prototype.end = function () {};
u.prototype.write = function (e) {
  var t = this.acc;
  var n = this.contBytes;
  var r = this.accBytes;
  var i = "";
  for (var s = 0; s < e.length; s++) {
    var o = e[s];
    if ((o & 192) != 128) {
      if (n > 0) {
        i += this.defaultCharUnicode;
        n = 0;
      }
      if (o < 128) {
        i += String.fromCharCode(o);
      } else if (o < 224) {
        t = o & 31;
        n = 1;
        r = 1;
      } else if (o < 240) {
        t = o & 15;
        n = 2;
        r = 1;
      } else {
        i += this.defaultCharUnicode;
      }
    } else if (n > 0) {
      t = t << 6 | o & 63;
      r++;
      if (--n === 0) {
        i += r === 2 && t < 128 && t > 0 || r === 3 && t < 2048 ? this.defaultCharUnicode : String.fromCharCode(t);
      }
    } else {
      i += this.defaultCharUnicode;
    }
  }
  this.acc = t;
  this.contBytes = n;
  this.accBytes = r;
  return i;
};
u.prototype.end = function () {
  var e = 0;
  if (this.contBytes > 0) {
    e += this.defaultCharUnicode;
  }
  return e;
};