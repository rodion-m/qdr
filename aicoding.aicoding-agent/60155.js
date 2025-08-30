const r = require("./12781.js").PassThrough;
const i = Array.prototype.slice;
function s(e, t) {
  if (Array.isArray(e)) {
    for (let n = 0, r = e.length; n < r; n++) {
      e[n] = s(e[n], t);
    }
  } else {
    if (!e._readableState && e.pipe) {
      e = e.pipe(r(t));
    }
    if (!e._readableState || !e.pause || !e.pipe) {
      throw new Error("Only readable stream can be merged.");
    }
    e.pause();
  }
  return e;
}
module.exports = function () {
  const e = [];
  const t = i.call(arguments);
  let n = false;
  let o = t[t.length - 1];
  if (o && !Array.isArray(o) && o.pipe == null) {
    t.pop();
  } else {
    o = {};
  }
  const a = o.end !== false;
  const l = o.pipeError === true;
  if (o.objectMode == null) {
    o.objectMode = true;
  }
  if (o.highWaterMark == null) {
    o.highWaterMark = 65536;
  }
  const c = r(o);
  function u() {
    for (let t = 0, n = arguments.length; t < n; t++) {
      e.push(s(arguments[t], o));
    }
    d();
    return this;
  }
  function d() {
    if (n) {
      return;
    }
    n = true;
    let t = e.shift();
    if (!t) {
      process.nextTick(_);
      return;
    }
    if (!Array.isArray(t)) {
      t = [t];
    }
    let r = t.length + 1;
    function i() {
      if (!(--r > 0)) {
        n = false;
        d();
      }
    }
    function s(e) {
      function t() {
        e.removeListener("merge2UnpipeEnd", t);
        e.removeListener("end", t);
        if (l) {
          e.removeListener("error", n);
        }
        i();
      }
      function n(e) {
        c.emit("error", e);
      }
      if (e._readableState.endEmitted) {
        return i();
      }
      e.on("merge2UnpipeEnd", t);
      e.on("end", t);
      if (l) {
        e.on("error", n);
      }
      e.pipe(c, {
        end: false
      });
      e.resume();
    }
    for (let e = 0; e < t.length; e++) {
      s(t[e]);
    }
    i();
  }
  function _() {
    n = false;
    c.emit("queueDrain");
    if (a) {
      c.end();
    }
  }
  c.setMaxListeners(0);
  c.add = u;
  c.on("unpipe", function (e) {
    e.emit("merge2UnpipeEnd");
  });
  if (t.length) {
    u.apply(null, t);
  }
  return c;
};