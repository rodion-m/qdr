const r = require("./73837.js");
const i = require("./18890.js");
const {
  LEVEL: s
} = require("./15396.js");
const o = module.exports = function (e = {}) {
  i.call(this, {
    objectMode: true,
    highWaterMark: e.highWaterMark
  });
  this.format = e.format;
  this.level = e.level;
  this.handleExceptions = e.handleExceptions;
  this.handleRejections = e.handleRejections;
  this.silent = e.silent;
  if (e.log) {
    this.log = e.log;
  }
  if (e.logv) {
    this.logv = e.logv;
  }
  if (e.close) {
    this.close = e.close;
  }
  this.once("pipe", e => {
    this.levels = e.levels;
    this.parent = e;
  });
  this.once("unpipe", e => {
    if (e === this.parent) {
      this.parent = null;
      if (this.close) {
        this.close();
      }
    }
  });
};
r.inherits(o, i);
o.prototype._write = function (e, t, n) {
  if (this.silent || e.exception === true && !this.handleExceptions) {
    return n(null);
  }
  const r = this.level || this.parent && this.parent.level;
  if (!r || this.levels[r] >= this.levels[e[s]]) {
    if (e && !this.format) {
      return this.log(e, n);
    }
    let t;
    let r;
    try {
      r = this.format.transform(Object.assign({}, e), this.format.options);
    } catch (e) {
      t = e;
    }
    if (t || !r) {
      n();
      if (t) {
        throw t;
      }
      return;
    }
    return this.log(r, n);
  }
  this._writableState.sync = false;
  return n(null);
};
o.prototype._writev = function (e, t) {
  if (this.logv) {
    const n = e.filter(this._accept, this);
    if (n.length) {
      return this.logv(n, t);
    } else {
      return t(null);
    }
  }
  for (let n = 0; n < e.length; n++) {
    if (!this._accept(e[n])) {
      continue;
    }
    if (e[n].chunk && !this.format) {
      this.log(e[n].chunk, e[n].callback);
      continue;
    }
    let r;
    let i;
    try {
      i = this.format.transform(Object.assign({}, e[n].chunk), this.format.options);
    } catch (e) {
      r = e;
    }
    if (r || !i) {
      e[n].callback();
      if (r) {
        t(null);
        throw r;
      }
    } else {
      this.log(i, e[n].callback);
    }
  }
  return t(null);
};
o.prototype._accept = function (e) {
  const t = e.chunk;
  if (this.silent) {
    return false;
  }
  const n = this.level || this.parent && this.parent.level;
  return (t.exception === true || !n || !!(this.levels[n] >= this.levels[t[s]])) && (!!this.handleExceptions || t.exception !== true);
};
o.prototype._nop = function () {};