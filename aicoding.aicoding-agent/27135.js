Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Emitter = exports.Event = undefined;
const r = require("./30147.js");
var i;
(function (e) {
  const t = {
    dispose() {}
  };
  e.None = function () {
    return t;
  };
})(i || (exports.Event = i = {}));
class s {
  add(e, t = null, n) {
    if (!this._callbacks) {
      this._callbacks = [];
      this._contexts = [];
    }
    this._callbacks.push(e);
    this._contexts.push(t);
    if (Array.isArray(n)) {
      n.push({
        dispose: () => this.remove(e, t)
      });
    }
  }
  remove(e, t = null) {
    if (!this._callbacks) {
      return;
    }
    let n = false;
    for (let r = 0, i = this._callbacks.length; r < i; r++) {
      if (this._callbacks[r] === e) {
        if (this._contexts[r] === t) {
          this._callbacks.splice(r, 1);
          this._contexts.splice(r, 1);
          return;
        }
        n = true;
      }
    }
    if (n) {
      throw new Error("When adding a listener with a context, you should remove it with the same context");
    }
  }
  invoke(...e) {
    if (!this._callbacks) {
      return [];
    }
    const t = [];
    const n = this._callbacks.slice(0);
    const i = this._contexts.slice(0);
    for (let s = 0, o = n.length; s < o; s++) {
      try {
        t.push(n[s].apply(i[s], e));
      } catch (e) {
        (0, r.default)().console.error(e);
      }
    }
    return t;
  }
  isEmpty() {
    return !this._callbacks || this._callbacks.length === 0;
  }
  dispose() {
    this._callbacks = undefined;
    this._contexts = undefined;
  }
}
class o {
  constructor(e) {
    this._options = e;
  }
  get event() {
    this._event ||= (e, t, n) => {
      this._callbacks ||= new s();
      if (this._options && this._options.onFirstListenerAdd && this._callbacks.isEmpty()) {
        this._options.onFirstListenerAdd(this);
      }
      this._callbacks.add(e, t);
      const r = {
        dispose: () => {
          if (this._callbacks) {
            this._callbacks.remove(e, t);
            r.dispose = o._noop;
            if (this._options && this._options.onLastListenerRemove && this._callbacks.isEmpty()) {
              this._options.onLastListenerRemove(this);
            }
          }
        }
      };
      if (Array.isArray(n)) {
        n.push(r);
      }
      return r;
    };
    return this._event;
  }
  fire(e) {
    if (this._callbacks) {
      this._callbacks.invoke.call(this._callbacks, e);
    }
  }
  dispose() {
    if (this._callbacks) {
      this._callbacks.dispose();
      this._callbacks = undefined;
    }
  }
}
exports.Emitter = o;
o._noop = function () {};