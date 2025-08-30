var r;
module.exports = v;
v.ReadableState = M;
require("./82361.js").EventEmitter;
var i;
function s(e, t) {
  return e.listeners(t).length;
}
var o = require("./71160.js");
var a = require("./14300.js").Buffer;
var l = (typeof global != "undefined" ? global : typeof window != "undefined" ? window : typeof self != "undefined" ? self : {}).Uint8Array || function () {};
var c = require("./73837.js");
i = c && c.debuglog ? c.debuglog("stream") : function () {};
var u;
var d;
var _;
var h = require("./39428.js");
var f = require("./80502.js");
var p = require("./17727.js").getHighWaterMark;
var m = require("./7897.js").q;
var g = m.ERR_INVALID_ARG_TYPE;
var y = m.ERR_STREAM_PUSH_AFTER_EOF;
var b = m.ERR_METHOD_NOT_IMPLEMENTED;
var w = m.ERR_STREAM_UNSHIFT_AFTER_END_EVENT;
require("./94378.js")(v, o);
var T = f.errorOrDestroy;
var E = ["error", "close", "destroy", "pause", "resume"];
function M(e, t, i) {
  r = r || require("./46068.js");
  e = e || {};
  if (typeof i != "boolean") {
    i = t instanceof r;
  }
  this.objectMode = !!e.objectMode;
  if (i) {
    this.objectMode = this.objectMode || !!e.readableObjectMode;
  }
  this.highWaterMark = p(this, e, "readableHighWaterMark", i);
  this.buffer = new h();
  this.length = 0;
  this.pipes = null;
  this.pipesCount = 0;
  this.flowing = null;
  this.ended = false;
  this.endEmitted = false;
  this.reading = false;
  this.sync = true;
  this.needReadable = false;
  this.emittedReadable = false;
  this.readableListening = false;
  this.resumeScheduled = false;
  this.paused = true;
  this.emitClose = e.emitClose !== false;
  this.autoDestroy = !!e.autoDestroy;
  this.destroyed = false;
  this.defaultEncoding = e.defaultEncoding || "utf8";
  this.awaitDrain = 0;
  this.readingMore = false;
  this.decoder = null;
  this.encoding = null;
  if (e.encoding) {
    u ||= require("./32553.js").s;
    this.decoder = new u(e.encoding);
    this.encoding = e.encoding;
  }
}
function v(e) {
  r = r || require("./46068.js");
  if (!(this instanceof v)) {
    return new v(e);
  }
  var t = this instanceof r;
  this._readableState = new M(e, this, t);
  this.readable = true;
  if (e) {
    if (typeof e.read == "function") {
      this._read = e.read;
    }
    if (typeof e.destroy == "function") {
      this._destroy = e.destroy;
    }
  }
  o.call(this);
}
function S(e, t, n, r, s) {
  i("readableAddChunk", t);
  var o;
  var c = e._readableState;
  if (t === null) {
    c.reading = false;
    (function (e, t) {
      i("onEofChunk");
      if (!t.ended) {
        if (t.decoder) {
          var n = t.decoder.end();
          if (n && n.length) {
            t.buffer.push(n);
            t.length += t.objectMode ? 1 : n.length;
          }
        }
        t.ended = true;
        if (t.sync) {
          O(e);
        } else {
          t.needReadable = false;
          if (!t.emittedReadable) {
            t.emittedReadable = true;
            k(e);
          }
        }
      }
    })(e, c);
  } else {
    if (!s) {
      o = function (e, t) {
        var n;
        var r;
        r = t;
        if (!a.isBuffer(r) && !(r instanceof l) && typeof t != "string" && t !== undefined && !e.objectMode) {
          n = new g("chunk", ["string", "Buffer", "Uint8Array"], t);
        }
        return n;
      }(c, t);
    }
    if (o) {
      T(e, o);
    } else if (c.objectMode || t && t.length > 0) {
      if (typeof t != "string" && !c.objectMode && Object.getPrototypeOf(t) !== a.prototype) {
        t = function (e) {
          return a.from(e);
        }(t);
      }
      if (r) {
        if (c.endEmitted) {
          T(e, new w());
        } else {
          C(e, c, t, true);
        }
      } else if (c.ended) {
        T(e, new y());
      } else {
        if (c.destroyed) {
          return false;
        }
        c.reading = false;
        if (c.decoder && !n) {
          t = c.decoder.write(t);
          if (c.objectMode || t.length !== 0) {
            C(e, c, t, false);
          } else {
            I(e, c);
          }
        } else {
          C(e, c, t, false);
        }
      }
    } else if (!r) {
      c.reading = false;
      I(e, c);
    }
  }
  return !c.ended && (c.length < c.highWaterMark || c.length === 0);
}
function C(e, t, n, r) {
  if (t.flowing && t.length === 0 && !t.sync) {
    t.awaitDrain = 0;
    e.emit("data", n);
  } else {
    t.length += t.objectMode ? 1 : n.length;
    if (r) {
      t.buffer.unshift(n);
    } else {
      t.buffer.push(n);
    }
    if (t.needReadable) {
      O(e);
    }
  }
  I(e, t);
}
Object.defineProperty(v.prototype, "destroyed", {
  enumerable: false,
  get: function () {
    return this._readableState !== undefined && this._readableState.destroyed;
  },
  set: function (e) {
    if (this._readableState) {
      this._readableState.destroyed = e;
    }
  }
});
v.prototype.destroy = f.destroy;
v.prototype._undestroy = f.undestroy;
v.prototype._destroy = function (e, t) {
  t(e);
};
v.prototype.push = function (e, t) {
  var n;
  var r = this._readableState;
  if (r.objectMode) {
    n = true;
  } else if (typeof e == "string") {
    if ((t = t || r.defaultEncoding) !== r.encoding) {
      e = a.from(e, t);
      t = "";
    }
    n = true;
  }
  return S(this, e, t, false, n);
};
v.prototype.unshift = function (e) {
  return S(this, e, null, true, false);
};
v.prototype.isPaused = function () {
  return this._readableState.flowing === false;
};
v.prototype.setEncoding = function (e) {
  u ||= require("./32553.js").s;
  var t = new u(e);
  this._readableState.decoder = t;
  this._readableState.encoding = this._readableState.decoder.encoding;
  for (var r = this._readableState.buffer.head, i = ""; r !== null;) {
    i += t.write(r.data);
    r = r.next;
  }
  this._readableState.buffer.clear();
  if (i !== "") {
    this._readableState.buffer.push(i);
  }
  this._readableState.length = i.length;
  return this;
};
var L = 1073741824;
function P(e, t) {
  if (e <= 0 || t.length === 0 && t.ended) {
    return 0;
  } else if (t.objectMode) {
    return 1;
  } else if (e != e) {
    if (t.flowing && t.length) {
      return t.buffer.head.data.length;
    } else {
      return t.length;
    }
  } else {
    if (e > t.highWaterMark) {
      t.highWaterMark = function (e) {
        if (e >= L) {
          e = L;
        } else {
          e--;
          e |= e >>> 1;
          e |= e >>> 2;
          e |= e >>> 4;
          e |= e >>> 8;
          e |= e >>> 16;
          e++;
        }
        return e;
      }(e);
    }
    if (e <= t.length) {
      return e;
    } else if (t.ended) {
      return t.length;
    } else {
      t.needReadable = true;
      return 0;
    }
  }
}
function O(e) {
  var t = e._readableState;
  i("emitReadable", t.needReadable, t.emittedReadable);
  t.needReadable = false;
  if (!t.emittedReadable) {
    i("emitReadable", t.flowing);
    t.emittedReadable = true;
    process.nextTick(k, e);
  }
}
function k(e) {
  var t = e._readableState;
  i("emitReadable_", t.destroyed, t.length, t.ended);
  if (!t.destroyed && (!!t.length || !!t.ended)) {
    e.emit("readable");
    t.emittedReadable = false;
  }
  t.needReadable = !t.flowing && !t.ended && t.length <= t.highWaterMark;
  R(e);
}
function I(e, t) {
  if (!t.readingMore) {
    t.readingMore = true;
    process.nextTick(D, e, t);
  }
}
function D(e, t) {
  while (!t.reading && !t.ended && (t.length < t.highWaterMark || t.flowing && t.length === 0)) {
    var n = t.length;
    i("maybeReadMore read 0");
    e.read(0);
    if (n === t.length) {
      break;
    }
  }
  t.readingMore = false;
}
function x(e) {
  var t = e._readableState;
  t.readableListening = e.listenerCount("readable") > 0;
  if (t.resumeScheduled && !t.paused) {
    t.flowing = true;
  } else if (e.listenerCount("data") > 0) {
    e.resume();
  }
}
function A(e) {
  i("readable nexttick read 0");
  e.read(0);
}
function N(e, t) {
  i("resume", t.reading);
  if (!t.reading) {
    e.read(0);
  }
  t.resumeScheduled = false;
  e.emit("resume");
  R(e);
  if (t.flowing && !t.reading) {
    e.read(0);
  }
}
function R(e) {
  var t = e._readableState;
  for (i("flow", t.flowing); t.flowing && e.read() !== null;);
}
function Y(e, t) {
  if (t.length === 0) {
    return null;
  } else {
    if (t.objectMode) {
      n = t.buffer.shift();
    } else if (!e || e >= t.length) {
      n = t.decoder ? t.buffer.join("") : t.buffer.length === 1 ? t.buffer.first() : t.buffer.concat(t.length);
      t.buffer.clear();
    } else {
      n = t.buffer.consume(e, t.decoder);
    }
    return n;
  }
  var n;
}
function j(e) {
  var t = e._readableState;
  i("endReadable", t.endEmitted);
  if (!t.endEmitted) {
    t.ended = true;
    process.nextTick(G, t, e);
  }
}
function G(e, t) {
  i("endReadableNT", e.endEmitted, e.length);
  if (!e.endEmitted && e.length === 0 && (e.endEmitted = true, t.readable = false, t.emit("end"), e.autoDestroy)) {
    var n = t._writableState;
    if (!n || n.autoDestroy && n.finished) {
      t.destroy();
    }
  }
}
function F(e, t) {
  for (var n = 0, r = e.length; n < r; n++) {
    if (e[n] === t) {
      return n;
    }
  }
  return -1;
}
v.prototype.read = function (e) {
  i("read", e);
  e = parseInt(e, 10);
  var t = this._readableState;
  var n = e;
  if (e !== 0) {
    t.emittedReadable = false;
  }
  if (e === 0 && t.needReadable && ((t.highWaterMark !== 0 ? t.length >= t.highWaterMark : t.length > 0) || t.ended)) {
    i("read: emitReadable", t.length, t.ended);
    if (t.length === 0 && t.ended) {
      j(this);
    } else {
      O(this);
    }
    return null;
  }
  if ((e = P(e, t)) === 0 && t.ended) {
    if (t.length === 0) {
      j(this);
    }
    return null;
  }
  var r;
  var s = t.needReadable;
  i("need readable", s);
  if (t.length === 0 || t.length - e < t.highWaterMark) {
    i("length less than watermark", s = true);
  }
  if (t.ended || t.reading) {
    i("reading or ended", s = false);
  } else if (s) {
    i("do read");
    t.reading = true;
    t.sync = true;
    if (t.length === 0) {
      t.needReadable = true;
    }
    this._read(t.highWaterMark);
    t.sync = false;
    if (!t.reading) {
      e = P(n, t);
    }
  }
  if ((r = e > 0 ? Y(e, t) : null) === null) {
    t.needReadable = t.length <= t.highWaterMark;
    e = 0;
  } else {
    t.length -= e;
    t.awaitDrain = 0;
  }
  if (t.length === 0) {
    if (!t.ended) {
      t.needReadable = true;
    }
    if (n !== e && t.ended) {
      j(this);
    }
  }
  if (r !== null) {
    this.emit("data", r);
  }
  return r;
};
v.prototype._read = function (e) {
  T(this, new b("_read()"));
};
v.prototype.pipe = function (e, t) {
  var n = this;
  var r = this._readableState;
  switch (r.pipesCount) {
    case 0:
      r.pipes = e;
      break;
    case 1:
      r.pipes = [r.pipes, e];
      break;
    default:
      r.pipes.push(e);
  }
  r.pipesCount += 1;
  i("pipe count=%d opts=%j", r.pipesCount, t);
  var o = t && t.end === false || e === process.stdout || e === process.stderr ? f : a;
  function a() {
    i("onend");
    e.end();
  }
  if (r.endEmitted) {
    process.nextTick(o);
  } else {
    n.once("end", o);
  }
  e.on("unpipe", function t(s, o) {
    i("onunpipe");
    if (s === n && o && o.hasUnpiped === false) {
      o.hasUnpiped = true;
      i("cleanup");
      e.removeListener("close", _);
      e.removeListener("finish", h);
      e.removeListener("drain", l);
      e.removeListener("error", d);
      e.removeListener("unpipe", t);
      n.removeListener("end", a);
      n.removeListener("end", f);
      n.removeListener("data", u);
      c = true;
      if (!!r.awaitDrain && (!e._writableState || !!e._writableState.needDrain)) {
        l();
      }
    }
  });
  var l = function (e) {
    return function () {
      var t = e._readableState;
      i("pipeOnDrain", t.awaitDrain);
      if (t.awaitDrain) {
        t.awaitDrain--;
      }
      if (t.awaitDrain === 0 && s(e, "data")) {
        t.flowing = true;
        R(e);
      }
    };
  }(n);
  e.on("drain", l);
  var c = false;
  function u(t) {
    i("ondata");
    var s = e.write(t);
    i("dest.write", s);
    if (s === false) {
      if ((r.pipesCount === 1 && r.pipes === e || r.pipesCount > 1 && F(r.pipes, e) !== -1) && !c) {
        i("false write response, pause", r.awaitDrain);
        r.awaitDrain++;
      }
      n.pause();
    }
  }
  function d(t) {
    i("onerror", t);
    f();
    e.removeListener("error", d);
    if (s(e, "error") === 0) {
      T(e, t);
    }
  }
  function _() {
    e.removeListener("finish", h);
    f();
  }
  function h() {
    i("onfinish");
    e.removeListener("close", _);
    f();
  }
  function f() {
    i("unpipe");
    n.unpipe(e);
  }
  n.on("data", u);
  (function (e, t, n) {
    if (typeof e.prependListener == "function") {
      return e.prependListener(t, n);
    }
    if (e._events && e._events[t]) {
      if (Array.isArray(e._events[t])) {
        e._events[t].unshift(n);
      } else {
        e._events[t] = [n, e._events[t]];
      }
    } else {
      e.on(t, n);
    }
  })(e, "error", d);
  e.once("close", _);
  e.once("finish", h);
  e.emit("pipe", n);
  if (!r.flowing) {
    i("pipe resume");
    n.resume();
  }
  return e;
};
v.prototype.unpipe = function (e) {
  var t = this._readableState;
  var n = {
    hasUnpiped: false
  };
  if (t.pipesCount === 0) {
    return this;
  }
  if (t.pipesCount === 1) {
    if (!e || e === t.pipes) {
      e ||= t.pipes;
      t.pipes = null;
      t.pipesCount = 0;
      t.flowing = false;
      if (e) {
        e.emit("unpipe", this, n);
      }
    }
    return this;
  }
  if (!e) {
    var r = t.pipes;
    var i = t.pipesCount;
    t.pipes = null;
    t.pipesCount = 0;
    t.flowing = false;
    for (var s = 0; s < i; s++) {
      r[s].emit("unpipe", this, {
        hasUnpiped: false
      });
    }
    return this;
  }
  var o = F(t.pipes, e);
  if (o !== -1) {
    t.pipes.splice(o, 1);
    t.pipesCount -= 1;
    if (t.pipesCount === 1) {
      t.pipes = t.pipes[0];
    }
    e.emit("unpipe", this, n);
  }
  return this;
};
v.prototype.on = function (e, t) {
  var n = o.prototype.on.call(this, e, t);
  var r = this._readableState;
  if (e === "data") {
    r.readableListening = this.listenerCount("readable") > 0;
    if (r.flowing !== false) {
      this.resume();
    }
  } else if (e === "readable") {
    if (!r.endEmitted && !r.readableListening) {
      r.readableListening = r.needReadable = true;
      r.flowing = false;
      r.emittedReadable = false;
      i("on readable", r.length, r.reading);
      if (r.length) {
        O(this);
      } else if (!r.reading) {
        process.nextTick(A, this);
      }
    }
  }
  return n;
};
v.prototype.addListener = v.prototype.on;
v.prototype.removeListener = function (e, t) {
  var n = o.prototype.removeListener.call(this, e, t);
  if (e === "readable") {
    process.nextTick(x, this);
  }
  return n;
};
v.prototype.removeAllListeners = function (e) {
  var t = o.prototype.removeAllListeners.apply(this, arguments);
  if (e === "readable" || e === undefined) {
    process.nextTick(x, this);
  }
  return t;
};
v.prototype.resume = function () {
  var e = this._readableState;
  if (!e.flowing) {
    i("resume");
    e.flowing = !e.readableListening;
    (function (e, t) {
      if (!t.resumeScheduled) {
        t.resumeScheduled = true;
        process.nextTick(N, e, t);
      }
    })(this, e);
  }
  e.paused = false;
  return this;
};
v.prototype.pause = function () {
  i("call pause flowing=%j", this._readableState.flowing);
  if (this._readableState.flowing !== false) {
    i("pause");
    this._readableState.flowing = false;
    this.emit("pause");
  }
  this._readableState.paused = true;
  return this;
};
v.prototype.wrap = function (e) {
  var t = this;
  var n = this._readableState;
  var r = false;
  e.on("end", function () {
    i("wrapped end");
    if (n.decoder && !n.ended) {
      var e = n.decoder.end();
      if (e && e.length) {
        t.push(e);
      }
    }
    t.push(null);
  });
  e.on("data", function (s) {
    i("wrapped data");
    if (n.decoder) {
      s = n.decoder.write(s);
    }
    if (!n.objectMode || s != null) {
      if (n.objectMode || s && s.length) {
        if (!t.push(s)) {
          r = true;
          e.pause();
        }
      }
    }
  });
  for (var s in e) {
    if (this[s] === undefined && typeof e[s] == "function") {
      this[s] = function (t) {
        return function () {
          return e[t].apply(e, arguments);
        };
      }(s);
    }
  }
  for (var o = 0; o < E.length; o++) {
    e.on(E[o], this.emit.bind(this, E[o]));
  }
  this._read = function (t) {
    i("wrapped _read", t);
    if (r) {
      r = false;
      e.resume();
    }
  };
  return this;
};
if (typeof Symbol == "function") {
  v.prototype[Symbol.asyncIterator] = function () {
    if (d === undefined) {
      d = require("./35604.js");
    }
    return d(this);
  };
}
Object.defineProperty(v.prototype, "readableHighWaterMark", {
  enumerable: false,
  get: function () {
    return this._readableState.highWaterMark;
  }
});
Object.defineProperty(v.prototype, "readableBuffer", {
  enumerable: false,
  get: function () {
    return this._readableState && this._readableState.buffer;
  }
});
Object.defineProperty(v.prototype, "readableFlowing", {
  enumerable: false,
  get: function () {
    return this._readableState.flowing;
  },
  set: function (e) {
    if (this._readableState) {
      this._readableState.flowing = e;
    }
  }
});
v._fromList = Y;
Object.defineProperty(v.prototype, "readableLength", {
  enumerable: false,
  get: function () {
    return this._readableState.length;
  }
});
if (typeof Symbol == "function") {
  v.from = function (e, t) {
    if (_ === undefined) {
      _ = require("./77285.js");
    }
    return _(v, e, t);
  };
}