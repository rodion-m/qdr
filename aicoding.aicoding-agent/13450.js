function r(e) {
  var t = this;
  this.next = null;
  this.entry = null;
  this.finish = function () {
    (function (e, t) {
      var n = e.entry;
      for (e.entry = null; n;) {
        var r = n.callback;
        t.pendingcb--;
        r(undefined);
        n = n.next;
      }
      t.corkedRequestsFree.next = e;
    })(t, e);
  };
}
var i;
module.exports = v;
v.WritableState = M;
var s;
var o = {
  deprecate: require("./41159.js")
};
var a = require("./71160.js");
var l = require("./14300.js").Buffer;
var c = (typeof global != "undefined" ? global : typeof window != "undefined" ? window : typeof self != "undefined" ? self : {}).Uint8Array || function () {};
var u = require("./80502.js");
var d = require("./17727.js").getHighWaterMark;
var _ = require("./7897.js").q;
var h = _.ERR_INVALID_ARG_TYPE;
var f = _.ERR_METHOD_NOT_IMPLEMENTED;
var p = _.ERR_MULTIPLE_CALLBACK;
var m = _.ERR_STREAM_CANNOT_PIPE;
var g = _.ERR_STREAM_DESTROYED;
var y = _.ERR_STREAM_NULL_VALUES;
var b = _.ERR_STREAM_WRITE_AFTER_END;
var w = _.ERR_UNKNOWN_ENCODING;
var T = u.errorOrDestroy;
function E() {}
function M(e, t, s) {
  i = i || require("./46068.js");
  e = e || {};
  if (typeof s != "boolean") {
    s = t instanceof i;
  }
  this.objectMode = !!e.objectMode;
  if (s) {
    this.objectMode = this.objectMode || !!e.writableObjectMode;
  }
  this.highWaterMark = d(this, e, "writableHighWaterMark", s);
  this.finalCalled = false;
  this.needDrain = false;
  this.ending = false;
  this.ended = false;
  this.finished = false;
  this.destroyed = false;
  var o = e.decodeStrings === false;
  this.decodeStrings = !o;
  this.defaultEncoding = e.defaultEncoding || "utf8";
  this.length = 0;
  this.writing = false;
  this.corked = 0;
  this.sync = true;
  this.bufferProcessing = false;
  this.onwrite = function (e) {
    (function (e, t) {
      var n = e._writableState;
      var r = n.sync;
      var i = n.writecb;
      if (typeof i != "function") {
        throw new p();
      }
      (function (e) {
        e.writing = false;
        e.writecb = null;
        e.length -= e.writelen;
        e.writelen = 0;
      })(n);
      if (t) {
        (function (e, t, n, r, i) {
          --t.pendingcb;
          if (n) {
            process.nextTick(i, r);
            process.nextTick(k, e, t);
            e._writableState.errorEmitted = true;
            T(e, r);
          } else {
            i(r);
            e._writableState.errorEmitted = true;
            T(e, r);
            k(e, t);
          }
        })(e, n, r, t, i);
      } else {
        var s = P(n) || e.destroyed;
        if (!s && !n.corked && !n.bufferProcessing && !!n.bufferedRequest) {
          L(e, n);
        }
        if (r) {
          process.nextTick(C, e, n, s, i);
        } else {
          C(e, n, s, i);
        }
      }
    })(t, e);
  };
  this.writecb = null;
  this.writelen = 0;
  this.bufferedRequest = null;
  this.lastBufferedRequest = null;
  this.pendingcb = 0;
  this.prefinished = false;
  this.errorEmitted = false;
  this.emitClose = e.emitClose !== false;
  this.autoDestroy = !!e.autoDestroy;
  this.bufferedRequestCount = 0;
  this.corkedRequestsFree = new r(this);
}
function v(e) {
  var t = this instanceof (i = i || require("./46068.js"));
  if (!t && !s.call(v, this)) {
    return new v(e);
  }
  this._writableState = new M(e, this, t);
  this.writable = true;
  if (e) {
    if (typeof e.write == "function") {
      this._write = e.write;
    }
    if (typeof e.writev == "function") {
      this._writev = e.writev;
    }
    if (typeof e.destroy == "function") {
      this._destroy = e.destroy;
    }
    if (typeof e.final == "function") {
      this._final = e.final;
    }
  }
  a.call(this);
}
function S(e, t, n, r, i, s, o) {
  t.writelen = r;
  t.writecb = o;
  t.writing = true;
  t.sync = true;
  if (t.destroyed) {
    t.onwrite(new g("write"));
  } else if (n) {
    e._writev(i, t.onwrite);
  } else {
    e._write(i, s, t.onwrite);
  }
  t.sync = false;
}
function C(e, t, n, r) {
  if (!n) {
    (function (e, t) {
      if (t.length === 0 && t.needDrain) {
        t.needDrain = false;
        e.emit("drain");
      }
    })(e, t);
  }
  t.pendingcb--;
  r();
  k(e, t);
}
function L(e, t) {
  t.bufferProcessing = true;
  var n = t.bufferedRequest;
  if (e._writev && n && n.next) {
    var i = t.bufferedRequestCount;
    var s = new Array(i);
    var o = t.corkedRequestsFree;
    o.entry = n;
    var a = 0;
    var l = true;
    for (; n;) {
      s[a] = n;
      if (!n.isBuf) {
        l = false;
      }
      n = n.next;
      a += 1;
    }
    s.allBuffers = l;
    S(e, t, true, t.length, s, "", o.finish);
    t.pendingcb++;
    t.lastBufferedRequest = null;
    if (o.next) {
      t.corkedRequestsFree = o.next;
      o.next = null;
    } else {
      t.corkedRequestsFree = new r(t);
    }
    t.bufferedRequestCount = 0;
  } else {
    while (n) {
      var c = n.chunk;
      var u = n.encoding;
      var d = n.callback;
      S(e, t, false, t.objectMode ? 1 : c.length, c, u, d);
      n = n.next;
      t.bufferedRequestCount--;
      if (t.writing) {
        break;
      }
    }
    if (n === null) {
      t.lastBufferedRequest = null;
    }
  }
  t.bufferedRequest = n;
  t.bufferProcessing = false;
}
function P(e) {
  return e.ending && e.length === 0 && e.bufferedRequest === null && !e.finished && !e.writing;
}
function O(e, t) {
  e._final(function (n) {
    t.pendingcb--;
    if (n) {
      T(e, n);
    }
    t.prefinished = true;
    e.emit("prefinish");
    k(e, t);
  });
}
function k(e, t) {
  var n = P(t);
  if (n && (function (e, t) {
    if (!t.prefinished && !t.finalCalled) {
      if (typeof e._final != "function" || t.destroyed) {
        t.prefinished = true;
        e.emit("prefinish");
      } else {
        t.pendingcb++;
        t.finalCalled = true;
        process.nextTick(O, e, t);
      }
    }
  }(e, t), t.pendingcb === 0 && (t.finished = true, e.emit("finish"), t.autoDestroy))) {
    var r = e._readableState;
    if (!r || r.autoDestroy && r.endEmitted) {
      e.destroy();
    }
  }
  return n;
}
require("./94378.js")(v, a);
M.prototype.getBuffer = function () {
  for (var e = this.bufferedRequest, t = []; e;) {
    t.push(e);
    e = e.next;
  }
  return t;
};
(function () {
  try {
    Object.defineProperty(M.prototype, "buffer", {
      get: o.deprecate(function () {
        return this.getBuffer();
      }, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003")
    });
  } catch (e) {}
})();
if (typeof Symbol == "function" && Symbol.hasInstance && typeof Function.prototype[Symbol.hasInstance] == "function") {
  s = Function.prototype[Symbol.hasInstance];
  Object.defineProperty(v, Symbol.hasInstance, {
    value: function (e) {
      return !!s.call(this, e) || this === v && e && e._writableState instanceof M;
    }
  });
} else {
  s = function (e) {
    return e instanceof this;
  };
}
v.prototype.pipe = function () {
  T(this, new m());
};
v.prototype.write = function (e, t, n) {
  var r;
  var i = this._writableState;
  var s = false;
  var o = !i.objectMode && (r = e, l.isBuffer(r) || r instanceof c);
  if (o && !l.isBuffer(e)) {
    e = function (e) {
      return l.from(e);
    }(e);
  }
  if (typeof t == "function") {
    n = t;
    t = null;
  }
  if (o) {
    t = "buffer";
  } else {
    t ||= i.defaultEncoding;
  }
  if (typeof n != "function") {
    n = E;
  }
  if (i.ending) {
    (function (e, t) {
      var n = new b();
      T(e, n);
      process.nextTick(t, n);
    })(this, n);
  } else if (o || function (e, t, n, r) {
    var i;
    if (n === null) {
      i = new y();
    } else if (typeof n != "string" && !t.objectMode) {
      i = new h("chunk", ["string", "Buffer"], n);
    }
    return !i || (T(e, i), process.nextTick(r, i), false);
  }(this, i, e, n)) {
    i.pendingcb++;
    s = function (e, t, n, r, i, s) {
      if (!n) {
        var o = function (e, t, n) {
          if (!e.objectMode && e.decodeStrings !== false && typeof t == "string") {
            t = l.from(t, n);
          }
          return t;
        }(t, r, i);
        if (r !== o) {
          n = true;
          i = "buffer";
          r = o;
        }
      }
      var a = t.objectMode ? 1 : r.length;
      t.length += a;
      var c = t.length < t.highWaterMark;
      if (!c) {
        t.needDrain = true;
      }
      if (t.writing || t.corked) {
        var u = t.lastBufferedRequest;
        t.lastBufferedRequest = {
          chunk: r,
          encoding: i,
          isBuf: n,
          callback: s,
          next: null
        };
        if (u) {
          u.next = t.lastBufferedRequest;
        } else {
          t.bufferedRequest = t.lastBufferedRequest;
        }
        t.bufferedRequestCount += 1;
      } else {
        S(e, t, false, a, r, i, s);
      }
      return c;
    }(this, i, o, e, t, n);
  }
  return s;
};
v.prototype.cork = function () {
  this._writableState.corked++;
};
v.prototype.uncork = function () {
  var e = this._writableState;
  if (e.corked) {
    e.corked--;
    if (!e.writing && !e.corked && !e.bufferProcessing && !!e.bufferedRequest) {
      L(this, e);
    }
  }
};
v.prototype.setDefaultEncoding = function (e) {
  if (typeof e == "string") {
    e = e.toLowerCase();
  }
  if (!(["hex", "utf8", "utf-8", "ascii", "binary", "base64", "ucs2", "ucs-2", "utf16le", "utf-16le", "raw"].indexOf((e + "").toLowerCase()) > -1)) {
    throw new w(e);
  }
  this._writableState.defaultEncoding = e;
  return this;
};
Object.defineProperty(v.prototype, "writableBuffer", {
  enumerable: false,
  get: function () {
    return this._writableState && this._writableState.getBuffer();
  }
});
Object.defineProperty(v.prototype, "writableHighWaterMark", {
  enumerable: false,
  get: function () {
    return this._writableState.highWaterMark;
  }
});
v.prototype._write = function (e, t, n) {
  n(new f("_write()"));
};
v.prototype._writev = null;
v.prototype.end = function (e, t, n) {
  var r = this._writableState;
  if (typeof e == "function") {
    n = e;
    e = null;
    t = null;
  } else if (typeof t == "function") {
    n = t;
    t = null;
  }
  if (e != null) {
    this.write(e, t);
  }
  if (r.corked) {
    r.corked = 1;
    this.uncork();
  }
  if (!r.ending) {
    (function (e, t, n) {
      t.ending = true;
      k(e, t);
      if (n) {
        if (t.finished) {
          process.nextTick(n);
        } else {
          e.once("finish", n);
        }
      }
      t.ended = true;
      e.writable = false;
    })(this, r, n);
  }
  return this;
};
Object.defineProperty(v.prototype, "writableLength", {
  enumerable: false,
  get: function () {
    return this._writableState.length;
  }
});
Object.defineProperty(v.prototype, "destroyed", {
  enumerable: false,
  get: function () {
    return this._writableState !== undefined && this._writableState.destroyed;
  },
  set: function (e) {
    if (this._writableState) {
      this._writableState.destroyed = e;
    }
  }
});
v.prototype.destroy = u.destroy;
v.prototype._undestroy = u.undestroy;
v.prototype._destroy = function (e, t) {
  t(e);
};