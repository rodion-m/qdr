Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LRUCache = undefined;
const n = typeof performance == "object" && performance && typeof performance.now == "function" ? performance : Date;
const r = new Set();
const i = typeof process == "object" && process ? process : {};
const s = (e, t, n, r) => {
  if (typeof i.emitWarning == "function") {
    i.emitWarning(e, t, n, r);
  } else {
    console.error(`[${n}] ${t}: ${e}`);
  }
};
let o = globalThis.AbortController;
let a = globalThis.AbortSignal;
if (o === undefined) {
  a = class {
    onabort;
    _onabort = [];
    reason;
    aborted = false;
    addEventListener(e, t) {
      this._onabort.push(t);
    }
  };
  o = class {
    constructor() {
      t();
    }
    signal = new a();
    abort(e) {
      if (!this.signal.aborted) {
        this.signal.reason = e;
        this.signal.aborted = true;
        for (const t of this.signal._onabort) {
          t(e);
        }
        this.signal.onabort?.(e);
      }
    }
  };
  let e = i.env?.LRU_CACHE_IGNORE_AC_WARNING !== "1";
  const t = () => {
    if (e) {
      e = false;
      s("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", t);
    }
  };
}
Symbol("type");
const l = e => e && e === Math.floor(e) && e > 0 && isFinite(e);
const c = e => l(e) ? e <= Math.pow(2, 8) ? Uint8Array : e <= Math.pow(2, 16) ? Uint16Array : e <= Math.pow(2, 32) ? Uint32Array : e <= Number.MAX_SAFE_INTEGER ? u : null : null;
class u extends Array {
  constructor(e) {
    super(e);
    this.fill(0);
  }
}
class d {
  heap;
  length;
  static #e = false;
  static create(e) {
    const t = c(e);
    if (!t) {
      return [];
    }
    d.#e = true;
    const n = new d(e, t);
    d.#e = false;
    return n;
  }
  constructor(e, t) {
    if (!d.#e) {
      throw new TypeError("instantiate Stack using Stack.create(n)");
    }
    this.heap = new t(e);
    this.length = 0;
  }
  push(e) {
    this.heap[this.length++] = e;
  }
  pop() {
    return this.heap[--this.length];
  }
}
class _ {
  #t;
  #n;
  #r;
  #i;
  #s;
  #o;
  ttl;
  ttlResolution;
  ttlAutopurge;
  updateAgeOnGet;
  updateAgeOnHas;
  allowStale;
  noDisposeOnSet;
  noUpdateTTL;
  maxEntrySize;
  sizeCalculation;
  noDeleteOnFetchRejection;
  noDeleteOnStaleGet;
  allowStaleOnFetchAbort;
  allowStaleOnFetchRejection;
  ignoreFetchAbort;
  #a;
  #l;
  #c;
  #u;
  #d;
  #_;
  #h;
  #f;
  #p;
  #m;
  #g;
  #y;
  #b;
  #w;
  #T;
  #E;
  #M;
  static unsafeExposeInternals(e) {
    return {
      starts: e.#b,
      ttls: e.#w,
      sizes: e.#y,
      keyMap: e.#c,
      keyList: e.#u,
      valList: e.#d,
      next: e.#_,
      prev: e.#h,
      get head() {
        return e.#f;
      },
      get tail() {
        return e.#p;
      },
      free: e.#m,
      isBackgroundFetch: t => e.#v(t),
      backgroundFetch: (t, n, r, i) => e.#S(t, n, r, i),
      moveToTail: t => e.#C(t),
      indexes: t => e.#L(t),
      rindexes: t => e.#P(t),
      isStale: t => e.#O(t)
    };
  }
  get max() {
    return this.#t;
  }
  get maxSize() {
    return this.#n;
  }
  get calculatedSize() {
    return this.#l;
  }
  get size() {
    return this.#a;
  }
  get fetchMethod() {
    return this.#s;
  }
  get memoMethod() {
    return this.#o;
  }
  get dispose() {
    return this.#r;
  }
  get disposeAfter() {
    return this.#i;
  }
  constructor(e) {
    const {
      max: t = 0,
      ttl: n,
      ttlResolution: i = 1,
      ttlAutopurge: o,
      updateAgeOnGet: a,
      updateAgeOnHas: u,
      allowStale: h,
      dispose: f,
      disposeAfter: p,
      noDisposeOnSet: m,
      noUpdateTTL: g,
      maxSize: y = 0,
      maxEntrySize: b = 0,
      sizeCalculation: w,
      fetchMethod: T,
      memoMethod: E,
      noDeleteOnFetchRejection: M,
      noDeleteOnStaleGet: v,
      allowStaleOnFetchRejection: S,
      allowStaleOnFetchAbort: C,
      ignoreFetchAbort: L
    } = e;
    if (t !== 0 && !l(t)) {
      throw new TypeError("max option must be a nonnegative integer");
    }
    const P = t ? c(t) : Array;
    if (!P) {
      throw new Error("invalid max value: " + t);
    }
    this.#t = t;
    this.#n = y;
    this.maxEntrySize = b || this.#n;
    this.sizeCalculation = w;
    if (this.sizeCalculation) {
      if (!this.#n && !this.maxEntrySize) {
        throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
      }
      if (typeof this.sizeCalculation != "function") {
        throw new TypeError("sizeCalculation set to non-function");
      }
    }
    if (E !== undefined && typeof E != "function") {
      throw new TypeError("memoMethod must be a function if defined");
    }
    this.#o = E;
    if (T !== undefined && typeof T != "function") {
      throw new TypeError("fetchMethod must be a function if specified");
    }
    this.#s = T;
    this.#E = !!T;
    this.#c = new Map();
    this.#u = new Array(t).fill(undefined);
    this.#d = new Array(t).fill(undefined);
    this.#_ = new P(t);
    this.#h = new P(t);
    this.#f = 0;
    this.#p = 0;
    this.#m = d.create(t);
    this.#a = 0;
    this.#l = 0;
    if (typeof f == "function") {
      this.#r = f;
    }
    if (typeof p == "function") {
      this.#i = p;
      this.#g = [];
    } else {
      this.#i = undefined;
      this.#g = undefined;
    }
    this.#T = !!this.#r;
    this.#M = !!this.#i;
    this.noDisposeOnSet = !!m;
    this.noUpdateTTL = !!g;
    this.noDeleteOnFetchRejection = !!M;
    this.allowStaleOnFetchRejection = !!S;
    this.allowStaleOnFetchAbort = !!C;
    this.ignoreFetchAbort = !!L;
    if (this.maxEntrySize !== 0) {
      if (this.#n !== 0 && !l(this.#n)) {
        throw new TypeError("maxSize must be a positive integer if specified");
      }
      if (!l(this.maxEntrySize)) {
        throw new TypeError("maxEntrySize must be a positive integer if specified");
      }
      this.#k();
    }
    this.allowStale = !!h;
    this.noDeleteOnStaleGet = !!v;
    this.updateAgeOnGet = !!a;
    this.updateAgeOnHas = !!u;
    this.ttlResolution = l(i) || i === 0 ? i : 1;
    this.ttlAutopurge = !!o;
    this.ttl = n || 0;
    if (this.ttl) {
      if (!l(this.ttl)) {
        throw new TypeError("ttl must be a positive integer if specified");
      }
      this.#I();
    }
    if (this.#t === 0 && this.ttl === 0 && this.#n === 0) {
      throw new TypeError("At least one of max, maxSize, or ttl is required");
    }
    if (!this.ttlAutopurge && !this.#t && !this.#n) {
      const e = "LRU_CACHE_UNBOUNDED";
      if ((e => !r.has(e))(e)) {
        r.add(e);
        s("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", e, _);
      }
    }
  }
  getRemainingTTL(e) {
    if (this.#c.has(e)) {
      return Infinity;
    } else {
      return 0;
    }
  }
  #I() {
    const e = new u(this.#t);
    const t = new u(this.#t);
    this.#w = e;
    this.#b = t;
    this.#D = (r, i, s = n.now()) => {
      t[r] = i !== 0 ? s : 0;
      e[r] = i;
      if (i !== 0 && this.ttlAutopurge) {
        const e = setTimeout(() => {
          if (this.#O(r)) {
            this.#x(this.#u[r], "expire");
          }
        }, i + 1);
        if (e.unref) {
          e.unref();
        }
      }
    };
    this.#A = r => {
      t[r] = e[r] !== 0 ? n.now() : 0;
    };
    this.#N = (n, s) => {
      if (e[s]) {
        const o = e[s];
        const a = t[s];
        if (!o || !a) {
          return;
        }
        n.ttl = o;
        n.start = a;
        n.now = r || i();
        const l = n.now - a;
        n.remainingTTL = o - l;
      }
    };
    let r = 0;
    const i = () => {
      const e = n.now();
      if (this.ttlResolution > 0) {
        r = e;
        const t = setTimeout(() => r = 0, this.ttlResolution);
        if (t.unref) {
          t.unref();
        }
      }
      return e;
    };
    this.getRemainingTTL = n => {
      const s = this.#c.get(n);
      if (s === undefined) {
        return 0;
      }
      const o = e[s];
      const a = t[s];
      if (o && a) {
        return o - ((r || i()) - a);
      } else {
        return Infinity;
      }
    };
    this.#O = n => {
      const s = t[n];
      const o = e[n];
      return !!o && !!s && (r || i()) - s > o;
    };
  }
  #A = () => {};
  #N = () => {};
  #D = () => {};
  #O = () => false;
  #k() {
    const e = new u(this.#t);
    this.#l = 0;
    this.#y = e;
    this.#R = t => {
      this.#l -= e[t];
      e[t] = 0;
    };
    this.#Y = (e, t, n, r) => {
      if (this.#v(t)) {
        return 0;
      }
      if (!l(n)) {
        if (!r) {
          throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
        }
        if (typeof r != "function") {
          throw new TypeError("sizeCalculation must be a function");
        }
        n = r(t, e);
        if (!l(n)) {
          throw new TypeError("sizeCalculation return invalid (expect positive integer)");
        }
      }
      return n;
    };
    this.#j = (t, n, r) => {
      e[t] = n;
      if (this.#n) {
        const n = this.#n - e[t];
        while (this.#l > n) {
          this.#G(true);
        }
      }
      this.#l += e[t];
      if (r) {
        r.entrySize = n;
        r.totalCalculatedSize = this.#l;
      }
    };
  }
  #R = e => {};
  #j = (e, t, n) => {};
  #Y = (e, t, n, r) => {
    if (n || r) {
      throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
    }
    return 0;
  };
  *#L({
    allowStale: e = this.allowStale
  } = {}) {
    if (this.#a) {
      for (let t = this.#p; this.#F(t) && (!e && this.#O(t) || (yield t), t !== this.#f);) {
        t = this.#h[t];
      }
    }
  }
  *#P({
    allowStale: e = this.allowStale
  } = {}) {
    if (this.#a) {
      for (let t = this.#f; this.#F(t) && (!e && this.#O(t) || (yield t), t !== this.#p);) {
        t = this.#_[t];
      }
    }
  }
  #F(e) {
    return e !== undefined && this.#c.get(this.#u[e]) === e;
  }
  *entries() {
    for (const e of this.#L()) {
      if (this.#d[e] !== undefined && this.#u[e] !== undefined && !this.#v(this.#d[e])) {
        yield [this.#u[e], this.#d[e]];
      }
    }
  }
  *rentries() {
    for (const e of this.#P()) {
      if (this.#d[e] !== undefined && this.#u[e] !== undefined && !this.#v(this.#d[e])) {
        yield [this.#u[e], this.#d[e]];
      }
    }
  }
  *keys() {
    for (const e of this.#L()) {
      const t = this.#u[e];
      if (t !== undefined && !this.#v(this.#d[e])) {
        yield t;
      }
    }
  }
  *rkeys() {
    for (const e of this.#P()) {
      const t = this.#u[e];
      if (t !== undefined && !this.#v(this.#d[e])) {
        yield t;
      }
    }
  }
  *values() {
    for (const e of this.#L()) {
      if (this.#d[e] !== undefined && !this.#v(this.#d[e])) {
        yield this.#d[e];
      }
    }
  }
  *rvalues() {
    for (const e of this.#P()) {
      if (this.#d[e] !== undefined && !this.#v(this.#d[e])) {
        yield this.#d[e];
      }
    }
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  [Symbol.toStringTag] = "LRUCache";
  find(e, t = {}) {
    for (const n of this.#L()) {
      const r = this.#d[n];
      const i = this.#v(r) ? r.__staleWhileFetching : r;
      if (i !== undefined && e(i, this.#u[n], this)) {
        return this.get(this.#u[n], t);
      }
    }
  }
  forEach(e, t = this) {
    for (const n of this.#L()) {
      const r = this.#d[n];
      const i = this.#v(r) ? r.__staleWhileFetching : r;
      if (i !== undefined) {
        e.call(t, i, this.#u[n], this);
      }
    }
  }
  rforEach(e, t = this) {
    for (const n of this.#P()) {
      const r = this.#d[n];
      const i = this.#v(r) ? r.__staleWhileFetching : r;
      if (i !== undefined) {
        e.call(t, i, this.#u[n], this);
      }
    }
  }
  purgeStale() {
    let e = false;
    for (const t of this.#P({
      allowStale: true
    })) {
      if (this.#O(t)) {
        this.#x(this.#u[t], "expire");
        e = true;
      }
    }
    return e;
  }
  info(e) {
    const t = this.#c.get(e);
    if (t === undefined) {
      return;
    }
    const r = this.#d[t];
    const i = this.#v(r) ? r.__staleWhileFetching : r;
    if (i === undefined) {
      return;
    }
    const s = {
      value: i
    };
    if (this.#w && this.#b) {
      const e = this.#w[t];
      const r = this.#b[t];
      if (e && r) {
        const t = e - (n.now() - r);
        s.ttl = t;
        s.start = Date.now();
      }
    }
    if (this.#y) {
      s.size = this.#y[t];
    }
    return s;
  }
  dump() {
    const e = [];
    for (const t of this.#L({
      allowStale: true
    })) {
      const r = this.#u[t];
      const i = this.#d[t];
      const s = this.#v(i) ? i.__staleWhileFetching : i;
      if (s === undefined || r === undefined) {
        continue;
      }
      const o = {
        value: s
      };
      if (this.#w && this.#b) {
        o.ttl = this.#w[t];
        const e = n.now() - this.#b[t];
        o.start = Math.floor(Date.now() - e);
      }
      if (this.#y) {
        o.size = this.#y[t];
      }
      e.unshift([r, o]);
    }
    return e;
  }
  load(e) {
    this.clear();
    for (const [t, r] of e) {
      if (r.start) {
        const e = Date.now() - r.start;
        r.start = n.now() - e;
      }
      this.set(t, r.value, r);
    }
  }
  set(e, t, n = {}) {
    if (t === undefined) {
      this.delete(e);
      return this;
    }
    const {
      ttl: r = this.ttl,
      start: i,
      noDisposeOnSet: s = this.noDisposeOnSet,
      sizeCalculation: o = this.sizeCalculation,
      status: a
    } = n;
    let {
      noUpdateTTL: l = this.noUpdateTTL
    } = n;
    const c = this.#Y(e, t, n.size || 0, o);
    if (this.maxEntrySize && c > this.maxEntrySize) {
      if (a) {
        a.set = "miss";
        a.maxEntrySizeExceeded = true;
      }
      this.#x(e, "set");
      return this;
    }
    let u = this.#a === 0 ? undefined : this.#c.get(e);
    if (u === undefined) {
      u = this.#a === 0 ? this.#p : this.#m.length !== 0 ? this.#m.pop() : this.#a === this.#t ? this.#G(false) : this.#a;
      this.#u[u] = e;
      this.#d[u] = t;
      this.#c.set(e, u);
      this.#_[this.#p] = u;
      this.#h[u] = this.#p;
      this.#p = u;
      this.#a++;
      this.#j(u, c, a);
      if (a) {
        a.set = "add";
      }
      l = false;
    } else {
      this.#C(u);
      const n = this.#d[u];
      if (t !== n) {
        if (this.#E && this.#v(n)) {
          n.__abortController.abort(new Error("replaced"));
          const {
            __staleWhileFetching: t
          } = n;
          if (t !== undefined && !s) {
            if (this.#T) {
              this.#r?.(t, e, "set");
            }
            if (this.#M) {
              this.#g?.push([t, e, "set"]);
            }
          }
        } else if (!s) {
          if (this.#T) {
            this.#r?.(n, e, "set");
          }
          if (this.#M) {
            this.#g?.push([n, e, "set"]);
          }
        }
        this.#R(u);
        this.#j(u, c, a);
        this.#d[u] = t;
        if (a) {
          a.set = "replace";
          const e = n && this.#v(n) ? n.__staleWhileFetching : n;
          if (e !== undefined) {
            a.oldValue = e;
          }
        }
      } else if (a) {
        a.set = "update";
      }
    }
    if (r !== 0 && !this.#w) {
      this.#I();
    }
    if (this.#w) {
      if (!l) {
        this.#D(u, r, i);
      }
      if (a) {
        this.#N(a, u);
      }
    }
    if (!s && this.#M && this.#g) {
      const e = this.#g;
      let t;
      while (t = e?.shift()) {
        this.#i?.(...t);
      }
    }
    return this;
  }
  pop() {
    try {
      while (this.#a) {
        const e = this.#d[this.#f];
        this.#G(true);
        if (this.#v(e)) {
          if (e.__staleWhileFetching) {
            return e.__staleWhileFetching;
          }
        } else if (e !== undefined) {
          return e;
        }
      }
    } finally {
      if (this.#M && this.#g) {
        const e = this.#g;
        let t;
        while (t = e?.shift()) {
          this.#i?.(...t);
        }
      }
    }
  }
  #G(e) {
    const t = this.#f;
    const n = this.#u[t];
    const r = this.#d[t];
    if (this.#E && this.#v(r)) {
      r.__abortController.abort(new Error("evicted"));
    } else if (this.#T || this.#M) {
      if (this.#T) {
        this.#r?.(r, n, "evict");
      }
      if (this.#M) {
        this.#g?.push([r, n, "evict"]);
      }
    }
    this.#R(t);
    if (e) {
      this.#u[t] = undefined;
      this.#d[t] = undefined;
      this.#m.push(t);
    }
    if (this.#a === 1) {
      this.#f = this.#p = 0;
      this.#m.length = 0;
    } else {
      this.#f = this.#_[t];
    }
    this.#c.delete(n);
    this.#a--;
    return t;
  }
  has(e, t = {}) {
    const {
      updateAgeOnHas: n = this.updateAgeOnHas,
      status: r
    } = t;
    const i = this.#c.get(e);
    if (i !== undefined) {
      const e = this.#d[i];
      if (this.#v(e) && e.__staleWhileFetching === undefined) {
        return false;
      }
      if (!this.#O(i)) {
        if (n) {
          this.#A(i);
        }
        if (r) {
          r.has = "hit";
          this.#N(r, i);
        }
        return true;
      }
      if (r) {
        r.has = "stale";
        this.#N(r, i);
      }
    } else if (r) {
      r.has = "miss";
    }
    return false;
  }
  peek(e, t = {}) {
    const {
      allowStale: n = this.allowStale
    } = t;
    const r = this.#c.get(e);
    if (r === undefined || !n && this.#O(r)) {
      return;
    }
    const i = this.#d[r];
    if (this.#v(i)) {
      return i.__staleWhileFetching;
    } else {
      return i;
    }
  }
  #S(e, t, n, r) {
    const i = t === undefined ? undefined : this.#d[t];
    if (this.#v(i)) {
      return i;
    }
    const s = new o();
    const {
      signal: a
    } = n;
    a?.addEventListener("abort", () => s.abort(a.reason), {
      signal: s.signal
    });
    const l = {
      signal: s.signal,
      options: n,
      context: r
    };
    const c = (r, i = false) => {
      const {
        aborted: o
      } = s.signal;
      const a = n.ignoreFetchAbort && r !== undefined;
      if (n.status) {
        if (o && !i) {
          n.status.fetchAborted = true;
          n.status.fetchError = s.signal.reason;
          if (a) {
            n.status.fetchAbortIgnored = true;
          }
        } else {
          n.status.fetchResolved = true;
        }
      }
      if (o && !a && !i) {
        return u(s.signal.reason);
      }
      const c = d;
      if (this.#d[t] === d) {
        if (r === undefined) {
          if (c.__staleWhileFetching) {
            this.#d[t] = c.__staleWhileFetching;
          } else {
            this.#x(e, "fetch");
          }
        } else {
          if (n.status) {
            n.status.fetchUpdated = true;
          }
          this.set(e, r, l.options);
        }
      }
      return r;
    };
    const u = r => {
      const {
        aborted: i
      } = s.signal;
      const o = i && n.allowStaleOnFetchAbort;
      const a = o || n.allowStaleOnFetchRejection;
      const l = a || n.noDeleteOnFetchRejection;
      const c = d;
      if (this.#d[t] === d) {
        if (l && c.__staleWhileFetching !== undefined) {
          if (!o) {
            this.#d[t] = c.__staleWhileFetching;
          }
        } else {
          this.#x(e, "fetch");
        }
      }
      if (a) {
        if (n.status && c.__staleWhileFetching !== undefined) {
          n.status.returnedStale = true;
        }
        return c.__staleWhileFetching;
      }
      if (c.__returned === c) {
        throw r;
      }
    };
    if (n.status) {
      n.status.fetchDispatched = true;
    }
    const d = new Promise((t, r) => {
      const o = this.#s?.(e, i, l);
      if (o && o instanceof Promise) {
        o.then(e => t(e === undefined ? undefined : e), r);
      }
      s.signal.addEventListener("abort", () => {
        if (!n.ignoreFetchAbort || !!n.allowStaleOnFetchAbort) {
          t(undefined);
          if (n.allowStaleOnFetchAbort) {
            t = e => c(e, true);
          }
        }
      });
    }).then(c, e => {
      if (n.status) {
        n.status.fetchRejected = true;
        n.status.fetchError = e;
      }
      return u(e);
    });
    const _ = Object.assign(d, {
      __abortController: s,
      __staleWhileFetching: i,
      __returned: undefined
    });
    if (t === undefined) {
      this.set(e, _, {
        ...l.options,
        status: undefined
      });
      t = this.#c.get(e);
    } else {
      this.#d[t] = _;
    }
    return _;
  }
  #v(e) {
    if (!this.#E) {
      return false;
    }
    const t = e;
    return !!t && t instanceof Promise && t.hasOwnProperty("__staleWhileFetching") && t.__abortController instanceof o;
  }
  async fetch(e, t = {}) {
    const {
      allowStale: n = this.allowStale,
      updateAgeOnGet: r = this.updateAgeOnGet,
      noDeleteOnStaleGet: i = this.noDeleteOnStaleGet,
      ttl: s = this.ttl,
      noDisposeOnSet: o = this.noDisposeOnSet,
      size: a = 0,
      sizeCalculation: l = this.sizeCalculation,
      noUpdateTTL: c = this.noUpdateTTL,
      noDeleteOnFetchRejection: u = this.noDeleteOnFetchRejection,
      allowStaleOnFetchRejection: d = this.allowStaleOnFetchRejection,
      ignoreFetchAbort: _ = this.ignoreFetchAbort,
      allowStaleOnFetchAbort: h = this.allowStaleOnFetchAbort,
      context: f,
      forceRefresh: p = false,
      status: m,
      signal: g
    } = t;
    if (!this.#E) {
      if (m) {
        m.fetch = "get";
      }
      return this.get(e, {
        allowStale: n,
        updateAgeOnGet: r,
        noDeleteOnStaleGet: i,
        status: m
      });
    }
    const y = {
      allowStale: n,
      updateAgeOnGet: r,
      noDeleteOnStaleGet: i,
      ttl: s,
      noDisposeOnSet: o,
      size: a,
      sizeCalculation: l,
      noUpdateTTL: c,
      noDeleteOnFetchRejection: u,
      allowStaleOnFetchRejection: d,
      allowStaleOnFetchAbort: h,
      ignoreFetchAbort: _,
      status: m,
      signal: g
    };
    let b = this.#c.get(e);
    if (b === undefined) {
      if (m) {
        m.fetch = "miss";
      }
      const t = this.#S(e, b, y, f);
      return t.__returned = t;
    }
    {
      const t = this.#d[b];
      if (this.#v(t)) {
        const e = n && t.__staleWhileFetching !== undefined;
        if (m) {
          m.fetch = "inflight";
          if (e) {
            m.returnedStale = true;
          }
        }
        if (e) {
          return t.__staleWhileFetching;
        } else {
          return t.__returned = t;
        }
      }
      const i = this.#O(b);
      if (!p && !i) {
        if (m) {
          m.fetch = "hit";
        }
        this.#C(b);
        if (r) {
          this.#A(b);
        }
        if (m) {
          this.#N(m, b);
        }
        return t;
      }
      const s = this.#S(e, b, y, f);
      const o = s.__staleWhileFetching !== undefined && n;
      if (m) {
        m.fetch = i ? "stale" : "refresh";
        if (o && i) {
          m.returnedStale = true;
        }
      }
      if (o) {
        return s.__staleWhileFetching;
      } else {
        return s.__returned = s;
      }
    }
  }
  async forceFetch(e, t = {}) {
    const n = await this.fetch(e, t);
    if (n === undefined) {
      throw new Error("fetch() returned undefined");
    }
    return n;
  }
  memo(e, t = {}) {
    const n = this.#o;
    if (!n) {
      throw new Error("no memoMethod provided to constructor");
    }
    const {
      context: r,
      forceRefresh: i,
      ...s
    } = t;
    const o = this.get(e, s);
    if (!i && o !== undefined) {
      return o;
    }
    const a = n(e, o, {
      options: s,
      context: r
    });
    this.set(e, a, s);
    return a;
  }
  get(e, t = {}) {
    const {
      allowStale: n = this.allowStale,
      updateAgeOnGet: r = this.updateAgeOnGet,
      noDeleteOnStaleGet: i = this.noDeleteOnStaleGet,
      status: s
    } = t;
    const o = this.#c.get(e);
    if (o !== undefined) {
      const t = this.#d[o];
      const a = this.#v(t);
      if (s) {
        this.#N(s, o);
      }
      if (this.#O(o)) {
        if (s) {
          s.get = "stale";
        }
        if (a) {
          if (s && n && t.__staleWhileFetching !== undefined) {
            s.returnedStale = true;
          }
          if (n) {
            return t.__staleWhileFetching;
          } else {
            return undefined;
          }
        } else {
          if (!i) {
            this.#x(e, "expire");
          }
          if (s && n) {
            s.returnedStale = true;
          }
          if (n) {
            return t;
          } else {
            return undefined;
          }
        }
      } else {
        if (s) {
          s.get = "hit";
        }
        if (a) {
          return t.__staleWhileFetching;
        } else {
          this.#C(o);
          if (r) {
            this.#A(o);
          }
          return t;
        }
      }
    }
    if (s) {
      s.get = "miss";
    }
  }
  #H(e, t) {
    this.#h[t] = e;
    this.#_[e] = t;
  }
  #C(e) {
    if (e !== this.#p) {
      if (e === this.#f) {
        this.#f = this.#_[e];
      } else {
        this.#H(this.#h[e], this.#_[e]);
      }
      this.#H(this.#p, e);
      this.#p = e;
    }
  }
  delete(e) {
    return this.#x(e, "delete");
  }
  #x(e, t) {
    let n = false;
    if (this.#a !== 0) {
      const r = this.#c.get(e);
      if (r !== undefined) {
        n = true;
        if (this.#a === 1) {
          this.#W(t);
        } else {
          this.#R(r);
          const n = this.#d[r];
          if (this.#v(n)) {
            n.__abortController.abort(new Error("deleted"));
          } else if (this.#T || this.#M) {
            if (this.#T) {
              this.#r?.(n, e, t);
            }
            if (this.#M) {
              this.#g?.push([n, e, t]);
            }
          }
          this.#c.delete(e);
          this.#u[r] = undefined;
          this.#d[r] = undefined;
          if (r === this.#p) {
            this.#p = this.#h[r];
          } else if (r === this.#f) {
            this.#f = this.#_[r];
          } else {
            const e = this.#h[r];
            this.#_[e] = this.#_[r];
            const t = this.#_[r];
            this.#h[t] = this.#h[r];
          }
          this.#a--;
          this.#m.push(r);
        }
      }
    }
    if (this.#M && this.#g?.length) {
      const e = this.#g;
      let t;
      while (t = e?.shift()) {
        this.#i?.(...t);
      }
    }
    return n;
  }
  clear() {
    return this.#W("delete");
  }
  #W(e) {
    for (const t of this.#P({
      allowStale: true
    })) {
      const n = this.#d[t];
      if (this.#v(n)) {
        n.__abortController.abort(new Error("deleted"));
      } else {
        const r = this.#u[t];
        if (this.#T) {
          this.#r?.(n, r, e);
        }
        if (this.#M) {
          this.#g?.push([n, r, e]);
        }
      }
    }
    this.#c.clear();
    this.#d.fill(undefined);
    this.#u.fill(undefined);
    if (this.#w && this.#b) {
      this.#w.fill(0);
      this.#b.fill(0);
    }
    if (this.#y) {
      this.#y.fill(0);
    }
    this.#f = 0;
    this.#p = 0;
    this.#m.length = 0;
    this.#l = 0;
    this.#a = 0;
    if (this.#M && this.#g) {
      const e = this.#g;
      let t;
      while (t = e?.shift()) {
        this.#i?.(...t);
      }
    }
  }
}
exports.LRUCache = _;