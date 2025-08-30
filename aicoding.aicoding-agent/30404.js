require("./88762.js");
const {
  Duplex: r
} = require("./12781.js");
function i(e) {
  e.emit("close");
}
function s() {
  if (!this.destroyed && this._writableState.finished) {
    this.destroy();
  }
}
function o(e) {
  this.removeListener("error", o);
  this.destroy();
  if (this.listenerCount("error") === 0) {
    this.emit("error", e);
  }
}
module.exports = function (e, t) {
  let n = true;
  const a = new r({
    ...t,
    autoDestroy: false,
    emitClose: false,
    objectMode: false,
    writableObjectMode: false
  });
  e.on("message", function (t, n) {
    const r = !n && a._readableState.objectMode ? t.toString() : t;
    if (!a.push(r)) {
      e.pause();
    }
  });
  e.once("error", function (e) {
    if (!a.destroyed) {
      n = false;
      a.destroy(e);
    }
  });
  e.once("close", function () {
    if (!a.destroyed) {
      a.push(null);
    }
  });
  a._destroy = function (t, r) {
    if (e.readyState === e.CLOSED) {
      r(t);
      process.nextTick(i, a);
      return;
    }
    let s = false;
    e.once("error", function (e) {
      s = true;
      r(e);
    });
    e.once("close", function () {
      if (!s) {
        r(t);
      }
      process.nextTick(i, a);
    });
    if (n) {
      e.terminate();
    }
  };
  a._final = function (t) {
    if (e.readyState !== e.CONNECTING) {
      if (e._socket !== null) {
        if (e._socket._writableState.finished) {
          t();
          if (a._readableState.endEmitted) {
            a.destroy();
          }
        } else {
          e._socket.once("finish", function () {
            t();
          });
          e.close();
        }
      }
    } else {
      e.once("open", function () {
        a._final(t);
      });
    }
  };
  a._read = function () {
    if (e.isPaused) {
      e.resume();
    }
  };
  a._write = function (t, n, r) {
    if (e.readyState !== e.CONNECTING) {
      e.send(t, r);
    } else {
      e.once("open", function () {
        a._write(t, n, r);
      });
    }
  };
  a.on("end", s);
  a.on("error", o);
  return a;
};