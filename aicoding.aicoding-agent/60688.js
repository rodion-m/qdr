var r = require("./2399.js").Buffer;
exports._dbcs = u;
var i = -1;
var s = -2;
var o = -10;
var a = -1000;
var l = new Array(256);
for (var c = 0; c < 256; c++) {
  l[c] = i;
}
function u(e, t) {
  this.encodingName = e.encodingName;
  if (!e) {
    throw new Error("DBCS codec is called without the data.");
  }
  if (!e.table) {
    throw new Error("Encoding '" + this.encodingName + "' has no data.");
  }
  var n = e.table();
  this.decodeTables = [];
  this.decodeTables[0] = l.slice(0);
  this.decodeTableSeq = [];
  for (var r = 0; r < n.length; r++) {
    this._addDecodeChunk(n[r]);
  }
  if (typeof e.gb18030 == "function") {
    this.gb18030 = e.gb18030();
    var o = this.decodeTables.length;
    this.decodeTables.push(l.slice(0));
    var c = this.decodeTables.length;
    this.decodeTables.push(l.slice(0));
    var u = this.decodeTables[0];
    for (r = 129; r <= 254; r++) {
      var d = this.decodeTables[a - u[r]];
      for (var _ = 48; _ <= 57; _++) {
        if (d[_] === i) {
          d[_] = a - o;
        } else if (d[_] > a) {
          throw new Error("gb18030 decode tables conflict at byte 2");
        }
        var h = this.decodeTables[a - d[_]];
        for (var f = 129; f <= 254; f++) {
          if (h[f] === i) {
            h[f] = a - c;
          } else {
            if (h[f] === a - c) {
              continue;
            }
            if (h[f] > a) {
              throw new Error("gb18030 decode tables conflict at byte 3");
            }
          }
          var p = this.decodeTables[a - h[f]];
          for (var m = 48; m <= 57; m++) {
            if (p[m] === i) {
              p[m] = s;
            }
          }
        }
      }
    }
  }
  this.defaultCharUnicode = t.defaultCharUnicode;
  this.encodeTable = [];
  this.encodeTableSeq = [];
  var g = {};
  if (e.encodeSkipVals) {
    for (r = 0; r < e.encodeSkipVals.length; r++) {
      var y = e.encodeSkipVals[r];
      if (typeof y == "number") {
        g[y] = true;
      } else {
        for (_ = y.from; _ <= y.to; _++) {
          g[_] = true;
        }
      }
    }
  }
  this._fillEncodeTable(0, 0, g);
  if (e.encodeAdd) {
    for (var b in e.encodeAdd) {
      if (Object.prototype.hasOwnProperty.call(e.encodeAdd, b)) {
        this._setEncodeChar(b.charCodeAt(0), e.encodeAdd[b]);
      }
    }
  }
  this.defCharSB = this.encodeTable[0][t.defaultCharSingleByte.charCodeAt(0)];
  if (this.defCharSB === i) {
    this.defCharSB = this.encodeTable[0]["?"];
  }
  if (this.defCharSB === i) {
    this.defCharSB = "?".charCodeAt(0);
  }
}
function d(e, t) {
  this.leadSurrogate = -1;
  this.seqObj = undefined;
  this.encodeTable = t.encodeTable;
  this.encodeTableSeq = t.encodeTableSeq;
  this.defaultCharSingleByte = t.defCharSB;
  this.gb18030 = t.gb18030;
}
function _(e, t) {
  this.nodeIdx = 0;
  this.prevBytes = [];
  this.decodeTables = t.decodeTables;
  this.decodeTableSeq = t.decodeTableSeq;
  this.defaultCharUnicode = t.defaultCharUnicode;
  this.gb18030 = t.gb18030;
}
function h(e, t) {
  if (e[0] > t) {
    return -1;
  }
  for (var n = 0, r = e.length; n < r - 1;) {
    var i = n + (r - n + 1 >> 1);
    if (e[i] <= t) {
      n = i;
    } else {
      r = i;
    }
  }
  return n;
}
u.prototype.encoder = d;
u.prototype.decoder = _;
u.prototype._getDecodeTrieNode = function (e) {
  var t = [];
  for (; e > 0; e >>>= 8) {
    t.push(e & 255);
  }
  if (t.length == 0) {
    t.push(0);
  }
  var n = this.decodeTables[0];
  for (var r = t.length - 1; r > 0; r--) {
    var s = n[t[r]];
    if (s == i) {
      n[t[r]] = a - this.decodeTables.length;
      this.decodeTables.push(n = l.slice(0));
    } else {
      if (!(s <= a)) {
        throw new Error("Overwrite byte in " + this.encodingName + ", addr: " + e.toString(16));
      }
      n = this.decodeTables[a - s];
    }
  }
  return n;
};
u.prototype._addDecodeChunk = function (e) {
  var t = parseInt(e[0], 16);
  var n = this._getDecodeTrieNode(t);
  t &= 255;
  for (var r = 1; r < e.length; r++) {
    var i = e[r];
    if (typeof i == "string") {
      for (var s = 0; s < i.length;) {
        var a = i.charCodeAt(s++);
        if (a >= 55296 && a < 56320) {
          var l = i.charCodeAt(s++);
          if (!(l >= 56320) || !(l < 57344)) {
            throw new Error("Incorrect surrogate pair in " + this.encodingName + " at chunk " + e[0]);
          }
          n[t++] = 65536 + (a - 55296) * 1024 + (l - 56320);
        } else if (a > 4080 && a <= 4095) {
          for (var c = 4095 - a + 2, u = [], d = 0; d < c; d++) {
            u.push(i.charCodeAt(s++));
          }
          n[t++] = o - this.decodeTableSeq.length;
          this.decodeTableSeq.push(u);
        } else {
          n[t++] = a;
        }
      }
    } else {
      if (typeof i != "number") {
        throw new Error("Incorrect type '" + typeof i + "' given in " + this.encodingName + " at chunk " + e[0]);
      }
      var _ = n[t - 1] + 1;
      for (s = 0; s < i; s++) {
        n[t++] = _++;
      }
    }
  }
  if (t > 255) {
    throw new Error("Incorrect chunk in " + this.encodingName + " at addr " + e[0] + ": too long" + t);
  }
};
u.prototype._getEncodeBucket = function (e) {
  var t = e >> 8;
  if (this.encodeTable[t] === undefined) {
    this.encodeTable[t] = l.slice(0);
  }
  return this.encodeTable[t];
};
u.prototype._setEncodeChar = function (e, t) {
  var n = this._getEncodeBucket(e);
  var r = e & 255;
  if (n[r] <= o) {
    this.encodeTableSeq[o - n[r]][-1] = t;
  } else if (n[r] == i) {
    n[r] = t;
  }
};
u.prototype._setEncodeSequence = function (e, t) {
  var n;
  var r = e[0];
  var s = this._getEncodeBucket(r);
  var a = r & 255;
  if (s[a] <= o) {
    n = this.encodeTableSeq[o - s[a]];
  } else {
    n = {};
    if (s[a] !== i) {
      n[-1] = s[a];
    }
    s[a] = o - this.encodeTableSeq.length;
    this.encodeTableSeq.push(n);
  }
  for (var l = 1; l < e.length - 1; l++) {
    var c = n[r];
    if (typeof c == "object") {
      n = c;
    } else {
      n = n[r] = {};
      if (c !== undefined) {
        n[-1] = c;
      }
    }
  }
  n[r = e[e.length - 1]] = t;
};
u.prototype._fillEncodeTable = function (e, t, n) {
  var r = this.decodeTables[e];
  var i = false;
  var s = {};
  for (var l = 0; l < 256; l++) {
    var c = r[l];
    var u = t + l;
    if (!n[u]) {
      if (c >= 0) {
        this._setEncodeChar(c, u);
        i = true;
      } else if (c <= a) {
        var d = a - c;
        if (!s[d]) {
          var _ = u << 8 >>> 0;
          if (this._fillEncodeTable(d, _, n)) {
            i = true;
          } else {
            s[d] = true;
          }
        }
      } else if (c <= o) {
        this._setEncodeSequence(this.decodeTableSeq[o - c], u);
        i = true;
      }
    }
  }
  return i;
};
d.prototype.write = function (e) {
  var t = r.alloc(e.length * (this.gb18030 ? 4 : 3));
  var n = this.leadSurrogate;
  var s = this.seqObj;
  var a = -1;
  var l = 0;
  var c = 0;
  while (true) {
    if (a === -1) {
      if (l == e.length) {
        break;
      }
      var u = e.charCodeAt(l++);
    } else {
      u = a;
      a = -1;
    }
    if (u >= 55296 && u < 57344) {
      if (u < 56320) {
        if (n === -1) {
          n = u;
          continue;
        }
        n = u;
        u = i;
      } else if (n !== -1) {
        u = 65536 + (n - 55296) * 1024 + (u - 56320);
        n = -1;
      } else {
        u = i;
      }
    } else if (n !== -1) {
      a = u;
      u = i;
      n = -1;
    }
    var d = i;
    if (s !== undefined && u != i) {
      var _ = s[u];
      if (typeof _ == "object") {
        s = _;
        continue;
      }
      if (typeof _ == "number") {
        d = _;
      } else if (_ == null && (_ = s[-1]) !== undefined) {
        d = _;
        a = u;
      }
      s = undefined;
    } else if (u >= 0) {
      var f = this.encodeTable[u >> 8];
      if (f !== undefined) {
        d = f[u & 255];
      }
      if (d <= o) {
        s = this.encodeTableSeq[o - d];
        continue;
      }
      if (d == i && this.gb18030) {
        var p = h(this.gb18030.uChars, u);
        if (p != -1) {
          d = this.gb18030.gbChars[p] + (u - this.gb18030.uChars[p]);
          t[c++] = 129 + Math.floor(d / 12600);
          d %= 12600;
          t[c++] = 48 + Math.floor(d / 1260);
          d %= 1260;
          t[c++] = 129 + Math.floor(d / 10);
          d %= 10;
          t[c++] = 48 + d;
          continue;
        }
      }
    }
    if (d === i) {
      d = this.defaultCharSingleByte;
    }
    if (d < 256) {
      t[c++] = d;
    } else if (d < 65536) {
      t[c++] = d >> 8;
      t[c++] = d & 255;
    } else if (d < 16777216) {
      t[c++] = d >> 16;
      t[c++] = d >> 8 & 255;
      t[c++] = d & 255;
    } else {
      t[c++] = d >>> 24;
      t[c++] = d >>> 16 & 255;
      t[c++] = d >>> 8 & 255;
      t[c++] = d & 255;
    }
  }
  this.seqObj = s;
  this.leadSurrogate = n;
  return t.slice(0, c);
};
d.prototype.end = function () {
  if (this.leadSurrogate !== -1 || this.seqObj !== undefined) {
    var e = r.alloc(10);
    var t = 0;
    if (this.seqObj) {
      var n = this.seqObj[-1];
      if (n !== undefined) {
        if (n < 256) {
          e[t++] = n;
        } else {
          e[t++] = n >> 8;
          e[t++] = n & 255;
        }
      }
      this.seqObj = undefined;
    }
    if (this.leadSurrogate !== -1) {
      e[t++] = this.defaultCharSingleByte;
      this.leadSurrogate = -1;
    }
    return e.slice(0, t);
  }
};
d.prototype.findIdx = h;
_.prototype.write = function (e) {
  var t = r.alloc(e.length * 2);
  var n = this.nodeIdx;
  var l = this.prevBytes;
  var c = this.prevBytes.length;
  var u = -this.prevBytes.length;
  for (var d = 0, _ = 0; d < e.length; d++) {
    var f;
    var p = d >= 0 ? e[d] : l[d + c];
    if ((f = this.decodeTables[n][p]) >= 0) ;else if (f === i) {
      f = this.defaultCharUnicode.charCodeAt(0);
      d = u;
    } else if (f === s) {
      if (d >= 3) {
        var m = (e[d - 3] - 129) * 12600 + (e[d - 2] - 48) * 1260 + (e[d - 1] - 129) * 10 + (p - 48);
      } else {
        m = (l[d - 3 + c] - 129) * 12600 + ((d - 2 >= 0 ? e[d - 2] : l[d - 2 + c]) - 48) * 1260 + ((d - 1 >= 0 ? e[d - 1] : l[d - 1 + c]) - 129) * 10 + (p - 48);
      }
      var g = h(this.gb18030.gbChars, m);
      f = this.gb18030.uChars[g] + m - this.gb18030.gbChars[g];
    } else {
      if (f <= a) {
        n = a - f;
        continue;
      }
      if (!(f <= o)) {
        throw new Error("iconv-lite internal error: invalid decoding table value " + f + " at " + n + "/" + p);
      }
      for (var y = this.decodeTableSeq[o - f], b = 0; b < y.length - 1; b++) {
        f = y[b];
        t[_++] = f & 255;
        t[_++] = f >> 8;
      }
      f = y[y.length - 1];
    }
    if (f >= 65536) {
      var w = (f -= 65536) >> 10 | 55296;
      t[_++] = w & 255;
      t[_++] = w >> 8;
      f = f & 1023 | 56320;
    }
    t[_++] = f & 255;
    t[_++] = f >> 8;
    n = 0;
    u = d + 1;
  }
  this.nodeIdx = n;
  this.prevBytes = u >= 0 ? Array.prototype.slice.call(e, u) : l.slice(u + c).concat(Array.prototype.slice.call(e));
  return t.slice(0, _).toString("ucs2");
};
_.prototype.end = function () {
  var e = "";
  for (; this.prevBytes.length > 0;) {
    e += this.defaultCharUnicode;
    var t = this.prevBytes.slice(1);
    this.prevBytes = [];
    this.nodeIdx = 0;
    if (t.length > 0) {
      e += this.write(t);
    }
  }
  this.prevBytes = [];
  this.nodeIdx = 0;
  return e;
};