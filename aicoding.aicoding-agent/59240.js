export class TimeoutError extends Error {
  constructor(e) {
    super(e);
    this.name = "TimeoutError";
  }
}
class i extends Error {
  constructor(e) {
    super();
    this.name = "AbortError";
    this.message = e;
  }
}
const s = e => globalThis.DOMException === undefined ? new i(e) : new DOMException(e);
const o = e => {
  const t = e.reason === undefined ? s("This operation was aborted.") : e.reason;
  if (t instanceof Error) {
    return t;
  } else {
    return s(t);
  }
};
const a = Symbol("resolveValue");
export default async function l(e, t = {}) {
  const {
    interval: n = 20,
    timeout: i = Number.POSITIVE_INFINITY,
    before: s = true
  } = t;
  let l;
  let c = false;
  const u = new Promise((t, r) => {
    const i = async () => {
      try {
        const r = await e();
        if (typeof r == "object" && r[a]) {
          t(r[a]);
        } else {
          if (typeof r != "boolean") {
            throw new TypeError("Expected condition to return a boolean");
          }
          if (r === true) {
            t();
          } else if (!c) {
            l = setTimeout(i, n);
          }
        }
      } catch (e) {
        r(e);
      }
    };
    if (s) {
      i();
    } else {
      l = setTimeout(i, n);
    }
  });
  if (i === Number.POSITIVE_INFINITY) {
    return u;
  }
  try {
    return await function (e, t) {
      const {
        milliseconds: n,
        fallback: i,
        message: s,
        customTimers: a = {
          setTimeout,
          clearTimeout
        }
      } = t;
      let l;
      let c;
      const u = new Promise((u, d) => {
        if (typeof n != "number" || Math.sign(n) !== 1) {
          throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${n}\``);
        }
        if (t.signal) {
          const {
            signal: e
          } = t;
          if (e.aborted) {
            d(o(e));
          }
          c = () => {
            d(o(e));
          };
          e.addEventListener("abort", c, {
            once: true
          });
        }
        if (n === Number.POSITIVE_INFINITY) {
          e.then(u, d);
          return;
        }
        const _ = new TimeoutError();
        l = a.setTimeout.call(undefined, () => {
          if (i) {
            try {
              u(i());
            } catch (e) {
              d(e);
            }
          } else {
            if (typeof e.cancel == "function") {
              e.cancel();
            }
            if (s === false) {
              u();
            } else if (s instanceof Error) {
              d(s);
            } else {
              _.message = s ?? `Promise timed out after ${n} milliseconds`;
              d(_);
            }
          }
        }, n);
        (async () => {
          try {
            u(await e);
          } catch (e) {
            d(e);
          }
        })();
      }).finally(() => {
        u.clear();
        if (c && t.signal) {
          t.signal.removeEventListener("abort", c);
        }
      });
      u.clear = () => {
        a.clearTimeout.call(undefined, l);
        l = undefined;
      };
      return u;
    }(u, typeof i == "number" ? {
      milliseconds: i
    } : i);
  } finally {
    c = true;
    clearTimeout(l);
  }
}
l.resolveWith = e => ({
  [a]: e
});