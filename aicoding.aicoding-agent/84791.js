module.exports = u;
var r = require("./7897.js").q;
var i = r.ERR_METHOD_NOT_IMPLEMENTED;
var s = r.ERR_MULTIPLE_CALLBACK;
var o = r.ERR_TRANSFORM_ALREADY_TRANSFORMING;
var a = r.ERR_TRANSFORM_WITH_LENGTH_0;
var l = require("./46068.js");
function c(e, t) {
  var n = this._transformState;
  n.transforming = false;
  var r = n.writecb;
  if (r === null) {
    return this.emit("error", new s());
  }
  n.writechunk = null;
  n.writecb = null;
  if (t != null) {
    this.push(t);
  }
  r(e);
  var i = this._readableState;
  i.reading = false;
  if (i.needReadable || i.length < i.highWaterMark) {
    this._read(i.highWaterMark);
  }
}
function u(e) {
  if (!(this instanceof u)) {
    return new u(e);
  }
  l.call(this, e);
  this._transformState = {
    afterTransform: c.bind(this),
    needTransform: false,
    transforming: false,
    writecb: null,
    writechunk: null,
    writeencoding: null
  };
  this._readableState.needReadable = true;
  this._readableState.sync = false;
  if (e) {
    if (typeof e.transform == "function") {
      this._transform = e.transform;
    }
    if (typeof e.flush == "function") {
      this._flush = e.flush;
    }
  }
  this.on("prefinish", d);
}
function d() {
  var e = this;
  if (typeof this._flush != "function" || this._readableState.destroyed) {
    _(this, null, null);
  } else {
    this._flush(function (t, n) {
      _(e, t, n);
    });
  }
}
function _(e, t, n) {
  if (t) {
    return e.emit("error", t);
  }
  if (n != null) {
    e.push(n);
  }
  if (e._writableState.length) {
    throw new a();
  }
  if (e._transformState.transforming) {
    throw new o();
  }
  return e.push(null);
}
require("./94378.js")(u, l);
u.prototype.push = function (e, t) {
  this._transformState.needTransform = false;
  return l.prototype.push.call(this, e, t);
};
u.prototype._transform = function (e, t, n) {
  n(new i("_transform()"));
};
u.prototype._write = function (e, t, n) {
  var r = this._transformState;
  r.writecb = n;
  r.writechunk = e;
  r.writeencoding = t;
  if (!r.transforming) {
    var i = this._readableState;
    if (r.needTransform || i.needReadable || i.length < i.highWaterMark) {
      this._read(i.highWaterMark);
    }
  }
};
u.prototype._read = function (e) {
  var t = this._transformState;
  if (t.writechunk === null || t.transforming) {
    t.needTransform = true;
  } else {
    t.transforming = true;
    this._transform(t.writechunk, t.writeencoding, t.afterTransform);
  }
};
u.prototype._destroy = function (e, t) {
  l.prototype._destroy.call(this, e, function (e) {
    t(e);
  });
};