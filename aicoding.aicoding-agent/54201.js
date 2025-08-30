const r = require("./73837.js");
const {
  LEVEL: i
} = require("./15396.js");
const s = require("./51746.js");
const o = module.exports = function (e = {}) {
  s.call(this, e);
  if (!e.transport || typeof e.transport.log != "function") {
    throw new Error("Invalid transport, must be an object with a log method.");
  }
  this.transport = e.transport;
  this.level = this.level || e.transport.level;
  this.handleExceptions = this.handleExceptions || e.transport.handleExceptions;
  this._deprecated();
  if (!this.transport.__winstonError) {
    this.transport.__winstonError = function (e) {
      this.emit("error", e, this.transport);
    }.bind(this);
    this.transport.on("error", this.transport.__winstonError);
  }
};
r.inherits(o, s);
o.prototype._write = function (e, t, n) {
  if (this.silent || e.exception === true && !this.handleExceptions) {
    return n(null);
  }
  if (!this.level || this.levels[this.level] >= this.levels[e[i]]) {
    this.transport.log(e[i], e.message, e, this._nop);
  }
  n(null);
};
o.prototype._writev = function (e, t) {
  for (let t = 0; t < e.length; t++) {
    if (this._accept(e[t])) {
      this.transport.log(e[t].chunk[i], e[t].chunk.message, e[t].chunk, this._nop);
      e[t].callback();
    }
  }
  return t(null);
};
o.prototype._deprecated = function () {
  console.error([`${this.transport.name} is a legacy winston transport. Consider upgrading: `, "- Upgrade docs: https://github.com/winstonjs/winston/blob/master/UPGRADE-3.0.md"].join("\n"));
};
o.prototype.close = function () {
  if (this.transport.close) {
    this.transport.close();
  }
  if (this.transport.__winstonError) {
    this.transport.removeListener("error", this.transport.__winstonError);
    this.transport.__winstonError = null;
  }
};