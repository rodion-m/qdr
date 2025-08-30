var r = Object.keys || function (e) {
  var t = [];
  for (var n in e) {
    t.push(n);
  }
  return t;
};
module.exports = c;
var i = require("./93680.js");
var s = require("./13450.js");
require("./94378.js")(c, i);
for (var o = r(s.prototype), a = 0; a < o.length; a++) {
  var l = o[a];
  c.prototype[l] ||= s.prototype[l];
}
function c(e) {
  if (!(this instanceof c)) {
    return new c(e);
  }
  i.call(this, e);
  s.call(this, e);
  this.allowHalfOpen = true;
  if (e) {
    if (e.readable === false) {
      this.readable = false;
    }
    if (e.writable === false) {
      this.writable = false;
    }
    if (e.allowHalfOpen === false) {
      this.allowHalfOpen = false;
      this.once("end", u);
    }
  }
}
function u() {
  if (!this._writableState.ended) {
    process.nextTick(d, this);
  }
}
function d(e) {
  e.end();
}
Object.defineProperty(c.prototype, "writableHighWaterMark", {
  enumerable: false,
  get: function () {
    return this._writableState.highWaterMark;
  }
});
Object.defineProperty(c.prototype, "writableBuffer", {
  enumerable: false,
  get: function () {
    return this._writableState && this._writableState.getBuffer();
  }
});
Object.defineProperty(c.prototype, "writableLength", {
  enumerable: false,
  get: function () {
    return this._writableState.length;
  }
});
Object.defineProperty(c.prototype, "destroyed", {
  enumerable: false,
  get: function () {
    return this._readableState !== undefined && this._writableState !== undefined && this._readableState.destroyed && this._writableState.destroyed;
  },
  set: function (e) {
    if (this._readableState !== undefined && this._writableState !== undefined) {
      this._readableState.destroyed = e;
      this._writableState.destroyed = e;
    }
  }
});