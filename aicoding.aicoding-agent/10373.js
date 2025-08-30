var r = require("./73650.js");
function i(e, t, n) {
  if (typeof e == "function") {
    n = t;
    t = e;
    e = null;
  }
  if (!(n >= 1)) {
    throw new Error("fastqueue concurrency must be equal to or greater than 1");
  }
  var i = r(o);
  var a = null;
  var l = null;
  var c = 0;
  var u = null;
  var d = {
    push: function (r, o) {
      var h = i.get();
      h.context = e;
      h.release = _;
      h.value = r;
      h.callback = o || s;
      h.errorHandler = u;
      if (c >= n || d.paused) {
        if (l) {
          l.next = h;
          l = h;
        } else {
          a = h;
          l = h;
          d.saturated();
        }
      } else {
        c++;
        t.call(e, h.value, h.worked);
      }
    },
    drain: s,
    saturated: s,
    pause: function () {
      d.paused = true;
    },
    paused: false,
    get concurrency() {
      return n;
    },
    set concurrency(e) {
      if (!(e >= 1)) {
        throw new Error("fastqueue concurrency must be equal to or greater than 1");
      }
      n = e;
      if (!d.paused) {
        while (a && c < n) {
          c++;
          _();
        }
      }
    },
    running: function () {
      return c;
    },
    resume: function () {
      if (d.paused) {
        d.paused = false;
        if (a === null) {
          c++;
          _();
          return;
        }
        while (a && c < n) {
          c++;
          _();
        }
      }
    },
    idle: function () {
      return c === 0 && d.length() === 0;
    },
    length: function () {
      for (var e = a, t = 0; e;) {
        e = e.next;
        t++;
      }
      return t;
    },
    getQueue: function () {
      for (var e = a, t = []; e;) {
        t.push(e.value);
        e = e.next;
      }
      return t;
    },
    unshift: function (r, o) {
      var h = i.get();
      h.context = e;
      h.release = _;
      h.value = r;
      h.callback = o || s;
      h.errorHandler = u;
      if (c >= n || d.paused) {
        if (a) {
          h.next = a;
          a = h;
        } else {
          a = h;
          l = h;
          d.saturated();
        }
      } else {
        c++;
        t.call(e, h.value, h.worked);
      }
    },
    empty: s,
    kill: function () {
      a = null;
      l = null;
      d.drain = s;
    },
    killAndDrain: function () {
      a = null;
      l = null;
      d.drain();
      d.drain = s;
    },
    error: function (e) {
      u = e;
    }
  };
  return d;
  function _(r) {
    if (r) {
      i.release(r);
    }
    var s = a;
    if (s && c <= n) {
      if (d.paused) {
        c--;
      } else {
        if (l === a) {
          l = null;
        }
        a = s.next;
        s.next = null;
        t.call(e, s.value, s.worked);
        if (l === null) {
          d.empty();
        }
      }
    } else if (--c === 0) {
      d.drain();
    }
  }
}
function s() {}
function o() {
  this.value = null;
  this.callback = s;
  this.next = null;
  this.release = s;
  this.context = null;
  this.errorHandler = null;
  var e = this;
  this.worked = function (t, n) {
    var r = e.callback;
    var i = e.errorHandler;
    var o = e.value;
    e.value = null;
    e.callback = s;
    if (e.errorHandler) {
      i(t, o);
    }
    r.call(e.context, t, n);
    e.release(e);
  };
}
module.exports = i;
module.exports.promise = function (e, t, n) {
  if (typeof e == "function") {
    n = t;
    t = e;
    e = null;
  }
  var r = i(e, function (e, n) {
    t.call(this, e).then(function (e) {
      n(null, e);
    }, n);
  }, n);
  var o = r.push;
  var a = r.unshift;
  r.push = function (e) {
    var t = new Promise(function (t, n) {
      o(e, function (e, r) {
        if (e) {
          n(e);
        } else {
          t(r);
        }
      });
    });
    t.catch(s);
    return t;
  };
  r.unshift = function (e) {
    var t = new Promise(function (t, n) {
      a(e, function (e, r) {
        if (e) {
          n(e);
        } else {
          t(r);
        }
      });
    });
    t.catch(s);
    return t;
  };
  r.drained = function () {
    return new Promise(function (e) {
      process.nextTick(function () {
        if (r.idle()) {
          e();
        } else {
          var t = r.drain;
          r.drain = function () {
            if (typeof t == "function") {
              t();
            }
            e();
            r.drain = t;
          };
        }
      });
    });
  };
  return r;
};