Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Semaphore = undefined;
const r = require("./30147.js");
exports.Semaphore = class {
  constructor(e = 1) {
    if (e <= 0) {
      throw new Error("Capacity must be greater than 0");
    }
    this._capacity = e;
    this._active = 0;
    this._waiting = [];
  }
  lock(e) {
    return new Promise((t, n) => {
      this._waiting.push({
        thunk: e,
        resolve: t,
        reject: n
      });
      this.runNext();
    });
  }
  get active() {
    return this._active;
  }
  runNext() {
    if (this._waiting.length !== 0 && this._active !== this._capacity) {
      (0, r.default)().timer.setImmediate(() => this.doRunNext());
    }
  }
  doRunNext() {
    if (this._waiting.length === 0 || this._active === this._capacity) {
      return;
    }
    const e = this._waiting.shift();
    this._active++;
    if (this._active > this._capacity) {
      throw new Error("To many thunks active");
    }
    try {
      const t = e.thunk();
      if (t instanceof Promise) {
        t.then(t => {
          this._active--;
          e.resolve(t);
          this.runNext();
        }, t => {
          this._active--;
          e.reject(t);
          this.runNext();
        });
      } else {
        this._active--;
        e.resolve(t);
        this.runNext();
      }
    } catch (t) {
      this._active--;
      e.reject(t);
      this.runNext();
    }
  }
};