var r = require("./89509.js").Buffer;
var i = r.isEncoding || function (e) {
  switch ((e = "" + e) && e.toLowerCase()) {
    case "hex":
    case "utf8":
    case "utf-8":
    case "ascii":
    case "binary":
    case "base64":
    case "ucs2":
    case "ucs-2":
    case "utf16le":
    case "utf-16le":
    case "raw":
      return true;
    default:
      return false;
  }
};
function s(e) {
  var t;
  this.encoding = function (e) {
    var t = function (e) {
      if (!e) {
        return "utf8";
      }
      var t;
      for (;;) {
        switch (e) {
          case "utf8":
          case "utf-8":
            return "utf8";
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return "utf16le";
          case "latin1":
          case "binary":
            return "latin1";
          case "base64":
          case "ascii":
          case "hex":
            return e;
          default:
            if (t) {
              return;
            }
            e = ("" + e).toLowerCase();
            t = true;
        }
      }
    }(e);
    if (typeof t != "string" && (r.isEncoding === i || !i(e))) {
      throw new Error("Unknown encoding: " + e);
    }
    return t || e;
  }(e);
  switch (this.encoding) {
    case "utf16le":
      this.text = l;
      this.end = c;
      t = 4;
      break;
    case "utf8":
      this.fillLast = a;
      t = 4;
      break;
    case "base64":
      this.text = u;
      this.end = d;
      t = 3;
      break;
    default:
      this.write = _;
      this.end = h;
      return;
  }
  this.lastNeed = 0;
  this.lastTotal = 0;
  this.lastChar = r.allocUnsafe(t);
}
function o(e) {
  if (e <= 127) {
    return 0;
  } else if (e >> 5 == 6) {
    return 2;
  } else if (e >> 4 == 14) {
    return 3;
  } else if (e >> 3 == 30) {
    return 4;
  } else if (e >> 6 == 2) {
    return -1;
  } else {
    return -2;
  }
}
function a(e) {
  var t = this.lastTotal - this.lastNeed;
  var n = function (e, t) {
    if ((t[0] & 192) != 128) {
      e.lastNeed = 0;
      return "�";
    }
    if (e.lastNeed > 1 && t.length > 1) {
      if ((t[1] & 192) != 128) {
        e.lastNeed = 1;
        return "�";
      }
      if (e.lastNeed > 2 && t.length > 2 && (t[2] & 192) != 128) {
        e.lastNeed = 2;
        return "�";
      }
    }
  }(this, e);
  if (n !== undefined) {
    return n;
  } else if (this.lastNeed <= e.length) {
    e.copy(this.lastChar, t, 0, this.lastNeed);
    return this.lastChar.toString(this.encoding, 0, this.lastTotal);
  } else {
    e.copy(this.lastChar, t, 0, e.length);
    this.lastNeed -= e.length;
    return;
  }
}
function l(e, t) {
  if ((e.length - t) % 2 == 0) {
    var n = e.toString("utf16le", t);
    if (n) {
      var r = n.charCodeAt(n.length - 1);
      if (r >= 55296 && r <= 56319) {
        this.lastNeed = 2;
        this.lastTotal = 4;
        this.lastChar[0] = e[e.length - 2];
        this.lastChar[1] = e[e.length - 1];
        return n.slice(0, -1);
      }
    }
    return n;
  }
  this.lastNeed = 1;
  this.lastTotal = 2;
  this.lastChar[0] = e[e.length - 1];
  return e.toString("utf16le", t, e.length - 1);
}
function c(e) {
  var t = e && e.length ? this.write(e) : "";
  if (this.lastNeed) {
    var n = this.lastTotal - this.lastNeed;
    return t + this.lastChar.toString("utf16le", 0, n);
  }
  return t;
}
function u(e, t) {
  var n = (e.length - t) % 3;
  if (n === 0) {
    return e.toString("base64", t);
  } else {
    this.lastNeed = 3 - n;
    this.lastTotal = 3;
    if (n === 1) {
      this.lastChar[0] = e[e.length - 1];
    } else {
      this.lastChar[0] = e[e.length - 2];
      this.lastChar[1] = e[e.length - 1];
    }
    return e.toString("base64", t, e.length - n);
  }
}
function d(e) {
  var t = e && e.length ? this.write(e) : "";
  if (this.lastNeed) {
    return t + this.lastChar.toString("base64", 0, 3 - this.lastNeed);
  } else {
    return t;
  }
}
function _(e) {
  return e.toString(this.encoding);
}
function h(e) {
  if (e && e.length) {
    return this.write(e);
  } else {
    return "";
  }
}
exports.s = s;
s.prototype.write = function (e) {
  if (e.length === 0) {
    return "";
  }
  var t;
  var n;
  if (this.lastNeed) {
    if ((t = this.fillLast(e)) === undefined) {
      return "";
    }
    n = this.lastNeed;
    this.lastNeed = 0;
  } else {
    n = 0;
  }
  if (n < e.length) {
    if (t) {
      return t + this.text(e, n);
    } else {
      return this.text(e, n);
    }
  } else {
    return t || "";
  }
};
s.prototype.end = function (e) {
  var t = e && e.length ? this.write(e) : "";
  if (this.lastNeed) {
    return t + "�";
  } else {
    return t;
  }
};
s.prototype.text = function (e, t) {
  var n = function (e, t, n) {
    var r = t.length - 1;
    if (r < n) {
      return 0;
    }
    var i = o(t[r]);
    if (i >= 0) {
      if (i > 0) {
        e.lastNeed = i - 1;
      }
      return i;
    } else if (--r < n || i === -2) {
      return 0;
    } else if ((i = o(t[r])) >= 0) {
      if (i > 0) {
        e.lastNeed = i - 2;
      }
      return i;
    } else if (--r < n || i === -2) {
      return 0;
    } else if ((i = o(t[r])) >= 0) {
      if (i > 0) {
        if (i === 2) {
          i = 0;
        } else {
          e.lastNeed = i - 3;
        }
      }
      return i;
    } else {
      return 0;
    }
  }(this, e, t);
  if (!this.lastNeed) {
    return e.toString("utf8", t);
  }
  this.lastTotal = n;
  var r = e.length - (n - this.lastNeed);
  e.copy(this.lastChar, 0, r);
  return e.toString("utf8", t, r);
};
s.prototype.fillLast = function (e) {
  if (this.lastNeed <= e.length) {
    e.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed);
    return this.lastChar.toString(this.encoding, 0, this.lastTotal);
  }
  e.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, e.length);
  this.lastNeed -= e.length;
};