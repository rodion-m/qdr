function r(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function i(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] ?? {};
    if (t % 2) {
      r(Object(n), true).forEach(function (t) {
        s(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      r(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function s(e, t, n) {
  if ((t = a(t)) in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function o(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if ("value" in r) {
      r.writable = true;
    }
    Object.defineProperty(e, a(r.key), r);
  }
}
function a(e) {
  var t = function (e) {
    if (typeof e != "object" || e === null) {
      return e;
    }
    var t = e[Symbol.toPrimitive];
    if (t !== undefined) {
      var n = t.call(e, "string");
      if (typeof n != "object") {
        return n;
      }
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(e);
  }(e);
  if (typeof t == "symbol") {
    return t;
  } else {
    return String(t);
  }
}
var l = require("./14300.js").Buffer;
var c = require("./73837.js").inspect;
var u = c && c.custom || "inspect";
function d(e, t, n) {
  l.prototype.copy.call(e, t, n);
}
module.exports = function () {
  function e() {
    (function (e, t) {
      if (!(e instanceof t)) {
        throw new TypeError("Cannot call a class as a function");
      }
    })(this, e);
    this.head = null;
    this.tail = null;
    this.length = 0;
  }
  var t;
  var n;
  t = e;
  if (n = [{
    key: "push",
    value: function (e) {
      var t = {
        data: e,
        next: null
      };
      if (this.length > 0) {
        this.tail.next = t;
      } else {
        this.head = t;
      }
      this.tail = t;
      ++this.length;
    }
  }, {
    key: "unshift",
    value: function (e) {
      var t = {
        data: e,
        next: this.head
      };
      if (this.length === 0) {
        this.tail = t;
      }
      this.head = t;
      ++this.length;
    }
  }, {
    key: "shift",
    value: function () {
      if (this.length !== 0) {
        var e = this.head.data;
        if (this.length === 1) {
          this.head = this.tail = null;
        } else {
          this.head = this.head.next;
        }
        --this.length;
        return e;
      }
    }
  }, {
    key: "clear",
    value: function () {
      this.head = this.tail = null;
      this.length = 0;
    }
  }, {
    key: "join",
    value: function (e) {
      if (this.length === 0) {
        return "";
      }
      for (var t = this.head, n = "" + t.data; t = t.next;) {
        n += e + t.data;
      }
      return n;
    }
  }, {
    key: "concat",
    value: function (e) {
      if (this.length === 0) {
        return l.alloc(0);
      }
      var t = l.allocUnsafe(e >>> 0);
      for (var n = this.head, r = 0; n;) {
        d(n.data, t, r);
        r += n.data.length;
        n = n.next;
      }
      return t;
    }
  }, {
    key: "consume",
    value: function (e, t) {
      var n;
      if (e < this.head.data.length) {
        n = this.head.data.slice(0, e);
        this.head.data = this.head.data.slice(e);
      } else {
        n = e === this.head.data.length ? this.shift() : t ? this._getString(e) : this._getBuffer(e);
      }
      return n;
    }
  }, {
    key: "first",
    value: function () {
      return this.head.data;
    }
  }, {
    key: "_getString",
    value: function (e) {
      var t = this.head;
      var n = 1;
      var r = t.data;
      for (e -= r.length; t = t.next;) {
        var i = t.data;
        var s = e > i.length ? i.length : e;
        if (s === i.length) {
          r += i;
        } else {
          r += i.slice(0, e);
        }
        if ((e -= s) === 0) {
          if (s === i.length) {
            ++n;
            if (t.next) {
              this.head = t.next;
            } else {
              this.head = this.tail = null;
            }
          } else {
            this.head = t;
            t.data = i.slice(s);
          }
          break;
        }
        ++n;
      }
      this.length -= n;
      return r;
    }
  }, {
    key: "_getBuffer",
    value: function (e) {
      var t = l.allocUnsafe(e);
      var n = this.head;
      var r = 1;
      n.data.copy(t);
      e -= n.data.length;
      while (n = n.next) {
        var i = n.data;
        var s = e > i.length ? i.length : e;
        i.copy(t, t.length - e, 0, s);
        if ((e -= s) === 0) {
          if (s === i.length) {
            ++r;
            if (n.next) {
              this.head = n.next;
            } else {
              this.head = this.tail = null;
            }
          } else {
            this.head = n;
            n.data = i.slice(s);
          }
          break;
        }
        ++r;
      }
      this.length -= r;
      return t;
    }
  }, {
    key: u,
    value: function (e, t) {
      return c(this, i(i({}, t), {}, {
        depth: 0,
        customInspect: false
      }));
    }
  }]) {
    o(t.prototype, n);
  }
  Object.defineProperty(t, "prototype", {
    writable: false
  });
  return e;
}();