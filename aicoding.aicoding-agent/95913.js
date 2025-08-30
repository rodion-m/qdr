function n() {}
function r(e, t, n, r, i) {
  var s;
  var o = [];
  for (; t;) {
    o.push(t);
    s = t.previousComponent;
    delete t.previousComponent;
    t = s;
  }
  o.reverse();
  for (var a = 0, l = o.length, c = 0, u = 0; a < l; a++) {
    var d = o[a];
    if (d.removed) {
      d.value = e.join(r.slice(u, u + d.count));
      u += d.count;
    } else {
      if (!d.added && i) {
        var _ = n.slice(c, c + d.count);
        _ = _.map(function (e, t) {
          var n = r[u + t];
          if (n.length > e.length) {
            return n;
          } else {
            return e;
          }
        });
        d.value = e.join(_);
      } else {
        d.value = e.join(n.slice(c, c + d.count));
      }
      c += d.count;
      if (!d.added) {
        u += d.count;
      }
    }
  }
  return o;
}
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = n;
n.prototype = {
  diff: function (e, t) {
    var i = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    var s = i.callback;
    if (typeof i == "function") {
      s = i;
      i = {};
    }
    var o = this;
    function a(e) {
      e = o.postProcess(e, i);
      if (s) {
        setTimeout(function () {
          s(e);
        }, 0);
        return true;
      } else {
        return e;
      }
    }
    e = this.castInput(e, i);
    t = this.castInput(t, i);
    e = this.removeEmpty(this.tokenize(e, i));
    var l = (t = this.removeEmpty(this.tokenize(t, i))).length;
    var c = e.length;
    var u = 1;
    var d = l + c;
    if (i.maxEditLength != null) {
      d = Math.min(d, i.maxEditLength);
    }
    var _ = i.timeout ?? Infinity;
    var h = Date.now() + _;
    var f = [{
      oldPos: -1,
      lastComponent: undefined
    }];
    var p = this.extractCommon(f[0], t, e, 0, i);
    if (f[0].oldPos + 1 >= c && p + 1 >= l) {
      return a(r(o, f[0].lastComponent, t, e, o.useLongestToken));
    }
    var m = -Infinity;
    var g = Infinity;
    function y() {
      for (var n = Math.max(m, -u); n <= Math.min(g, u); n += 2) {
        var s = undefined;
        var d = f[n - 1];
        var _ = f[n + 1];
        if (d) {
          f[n - 1] = undefined;
        }
        var h = false;
        if (_) {
          var y = _.oldPos - n;
          h = _ && y >= 0 && y < l;
        }
        var b = d && d.oldPos + 1 < c;
        if (h || b) {
          s = !b || h && d.oldPos < _.oldPos ? o.addToPath(_, true, false, 0, i) : o.addToPath(d, false, true, 1, i);
          p = o.extractCommon(s, t, e, n, i);
          if (s.oldPos + 1 >= c && p + 1 >= l) {
            return a(r(o, s.lastComponent, t, e, o.useLongestToken));
          }
          f[n] = s;
          if (s.oldPos + 1 >= c) {
            g = Math.min(g, n - 1);
          }
          if (p + 1 >= l) {
            m = Math.max(m, n + 1);
          }
        } else {
          f[n] = undefined;
        }
      }
      u++;
    }
    if (s) {
      (function e() {
        setTimeout(function () {
          if (u > d || Date.now() > h) {
            return s();
          }
          if (!y()) {
            e();
          }
        }, 0);
      })();
    } else {
      while (u <= d && Date.now() <= h) {
        var b = y();
        if (b) {
          return b;
        }
      }
    }
  },
  addToPath: function (e, t, n, r, i) {
    var s = e.lastComponent;
    if (s && !i.oneChangePerToken && s.added === t && s.removed === n) {
      return {
        oldPos: e.oldPos + r,
        lastComponent: {
          count: s.count + 1,
          added: t,
          removed: n,
          previousComponent: s.previousComponent
        }
      };
    } else {
      return {
        oldPos: e.oldPos + r,
        lastComponent: {
          count: 1,
          added: t,
          removed: n,
          previousComponent: s
        }
      };
    }
  },
  extractCommon: function (e, t, n, r, i) {
    for (var s = t.length, o = n.length, a = e.oldPos, l = a - r, c = 0; l + 1 < s && a + 1 < o && this.equals(n[a + 1], t[l + 1], i);) {
      l++;
      a++;
      c++;
      if (i.oneChangePerToken) {
        e.lastComponent = {
          count: 1,
          previousComponent: e.lastComponent,
          added: false,
          removed: false
        };
      }
    }
    if (c && !i.oneChangePerToken) {
      e.lastComponent = {
        count: c,
        previousComponent: e.lastComponent,
        added: false,
        removed: false
      };
    }
    e.oldPos = a;
    return l;
  },
  equals: function (e, t, n) {
    if (n.comparator) {
      return n.comparator(e, t);
    } else {
      return e === t || n.ignoreCase && e.toLowerCase() === t.toLowerCase();
    }
  },
  removeEmpty: function (e) {
    var t = [];
    for (var n = 0; n < e.length; n++) {
      if (e[n]) {
        t.push(e[n]);
      }
    }
    return t;
  },
  castInput: function (e) {
    return e;
  },
  tokenize: function (e) {
    return Array.from(e);
  },
  join: function (e) {
    return e.join("");
  },
  postProcess: function (e) {
    return e;
  }
};