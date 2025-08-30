const {
  kForOnEventAttribute: r,
  kListener: i
} = require("./41872.js");
const s = Symbol("kCode");
const o = Symbol("kData");
const a = Symbol("kError");
const l = Symbol("kMessage");
const c = Symbol("kReason");
const u = Symbol("kTarget");
const d = Symbol("kType");
const _ = Symbol("kWasClean");
class h {
  constructor(e) {
    this[u] = null;
    this[d] = e;
  }
  get target() {
    return this[u];
  }
  get type() {
    return this[d];
  }
}
Object.defineProperty(h.prototype, "target", {
  enumerable: true
});
Object.defineProperty(h.prototype, "type", {
  enumerable: true
});
class f extends h {
  constructor(e, t = {}) {
    super(e);
    this[s] = t.code === undefined ? 0 : t.code;
    this[c] = t.reason === undefined ? "" : t.reason;
    this[_] = t.wasClean !== undefined && t.wasClean;
  }
  get code() {
    return this[s];
  }
  get reason() {
    return this[c];
  }
  get wasClean() {
    return this[_];
  }
}
Object.defineProperty(f.prototype, "code", {
  enumerable: true
});
Object.defineProperty(f.prototype, "reason", {
  enumerable: true
});
Object.defineProperty(f.prototype, "wasClean", {
  enumerable: true
});
class p extends h {
  constructor(e, t = {}) {
    super(e);
    this[a] = t.error === undefined ? null : t.error;
    this[l] = t.message === undefined ? "" : t.message;
  }
  get error() {
    return this[a];
  }
  get message() {
    return this[l];
  }
}
Object.defineProperty(p.prototype, "error", {
  enumerable: true
});
Object.defineProperty(p.prototype, "message", {
  enumerable: true
});
class m extends h {
  constructor(e, t = {}) {
    super(e);
    this[o] = t.data === undefined ? null : t.data;
  }
  get data() {
    return this[o];
  }
}
Object.defineProperty(m.prototype, "data", {
  enumerable: true
});
const g = {
  addEventListener(e, t, n = {}) {
    for (const s of this.listeners(e)) {
      if (!n[r] && s[i] === t && !s[r]) {
        return;
      }
    }
    let s;
    if (e === "message") {
      s = function (e, n) {
        const r = new m("message", {
          data: n ? e : e.toString()
        });
        r[u] = this;
        y(t, this, r);
      };
    } else if (e === "close") {
      s = function (e, n) {
        const r = new f("close", {
          code: e,
          reason: n.toString(),
          wasClean: this._closeFrameReceived && this._closeFrameSent
        });
        r[u] = this;
        y(t, this, r);
      };
    } else if (e === "error") {
      s = function (e) {
        const n = new p("error", {
          error: e,
          message: e.message
        });
        n[u] = this;
        y(t, this, n);
      };
    } else {
      if (e !== "open") {
        return;
      }
      s = function () {
        const e = new h("open");
        e[u] = this;
        y(t, this, e);
      };
    }
    s[r] = !!n[r];
    s[i] = t;
    if (n.once) {
      this.once(e, s);
    } else {
      this.on(e, s);
    }
  },
  removeEventListener(e, t) {
    for (const n of this.listeners(e)) {
      if (n[i] === t && !n[r]) {
        this.removeListener(e, n);
        break;
      }
    }
  }
};
function y(e, t, n) {
  if (typeof e == "object" && e.handleEvent) {
    e.handleEvent.call(e, n);
  } else {
    e.call(t, n);
  }
}
module.exports = {
  CloseEvent: f,
  ErrorEvent: p,
  Event: h,
  EventTarget: g,
  MessageEvent: m
};