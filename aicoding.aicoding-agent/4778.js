const r = require("./57147.js");
const {
  StringDecoder: i
} = require("./71576.js");
const {
  Stream: s
} = require("./70514.js");
function o() {}
module.exports = (e, t) => {
  const n = Buffer.alloc(65536);
  const a = new i("utf8");
  const l = new s();
  let c = "";
  let u = 0;
  let d = 0;
  if (e.start === -1) {
    delete e.start;
  }
  l.readable = true;
  l.destroy = () => {
    l.destroyed = true;
    l.emit("end");
    l.emit("close");
  };
  r.open(e.file, "a+", "0644", (i, s) => {
    if (i) {
      if (t) {
        t(i);
      } else {
        l.emit("error", i);
      }
      l.destroy();
      return;
    }
    (function i() {
      if (!l.destroyed) {
        return r.read(s, n, 0, n.length, u, (r, s) => {
          if (r) {
            if (t) {
              t(r);
            } else {
              l.emit("error", r);
            }
            l.destroy();
            return;
          }
          if (!s) {
            if (c) {
              if (e.start == null || d > e.start) {
                if (t) {
                  t(null, c);
                } else {
                  l.emit("line", c);
                }
              }
              d++;
              c = "";
            }
            return setTimeout(i, 1000);
          }
          let o = a.write(n.slice(0, s));
          if (!t) {
            l.emit("data", o);
          }
          o = (c + o).split(/\n+/);
          const _ = o.length - 1;
          let h = 0;
          for (; h < _; h++) {
            if (e.start == null || d > e.start) {
              if (t) {
                t(null, o[h]);
              } else {
                l.emit("line", o[h]);
              }
            }
            d++;
          }
          c = o[_];
          u += s;
          return i();
        });
      }
      r.close(s, o);
    })();
  });
  if (t) {
    return l.destroy;
  } else {
    return l;
  }
};