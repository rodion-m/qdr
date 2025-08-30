var r = {};
module.exports = r;
r.themes = {};
var i = require("./73837.js");
var s = r.styles = require("./38982.js");
var o = Object.defineProperties;
var a = new RegExp(/[\r\n]+/g);
r.supportsColor = require("./48136.js").supportsColor;
if (r.enabled === undefined) {
  r.enabled = r.supportsColor() !== false;
}
r.enable = function () {
  r.enabled = true;
};
r.disable = function () {
  r.enabled = false;
};
r.stripColors = r.strip = function (e) {
  return ("" + e).replace(/\x1B\[\d+m/g, "");
};
r.stylize = function (e, t) {
  if (!r.enabled) {
    return e + "";
  }
  var n = s[t];
  if (!n && t in r) {
    return r[t](e);
  } else {
    return n.open + e + n.close;
  }
};
var l = /[|\\{}()[\]^$+*?.]/g;
function c(e) {
  var t = function e() {
    return h.apply(e, arguments);
  };
  t._styles = e;
  t.__proto__ = _;
  return t;
}
var u;
u = {};
s.grey = s.gray;
Object.keys(s).forEach(function (e) {
  s[e].closeRe = new RegExp(function (e) {
    if (typeof e != "string") {
      throw new TypeError("Expected a string");
    }
    return e.replace(l, "\\$&");
  }(s[e].close), "g");
  u[e] = {
    get: function () {
      return c(this._styles.concat(e));
    }
  };
});
var d = u;
var _ = o(function () {}, d);
function h() {
  var e = Array.prototype.slice.call(arguments).map(function (e) {
    if (e != null && e.constructor === String) {
      return e;
    } else {
      return i.inspect(e);
    }
  }).join(" ");
  if (!r.enabled || !e) {
    return e;
  }
  var t = e.indexOf("\n") != -1;
  var n = this._styles;
  for (var o = n.length; o--;) {
    var l = s[n[o]];
    e = l.open + e.replace(l.closeRe, l.open) + l.close;
    if (t) {
      e = e.replace(a, function (e) {
        return l.close + e + l.open;
      });
    }
  }
  return e;
}
r.setTheme = function (e) {
  if (typeof e != "string") {
    for (var t in e) {
      (function (t) {
        r[t] = function (n) {
          if (typeof e[t] == "object") {
            var i = n;
            for (var s in e[t]) {
              i = r[e[t][s]](i);
            }
            return i;
          }
          return r[e[t]](n);
        };
      })(t);
    }
  } else {
    console.log("colors.setTheme now only accepts an object, not a string.  If you are trying to set a theme from a file, it is now your (the caller's) responsibility to require the file.  The old syntax looked like colors.setTheme(__dirname + '/../themes/generic-logging.js'); The new syntax looks like colors.setTheme(require(__dirname + '/../themes/generic-logging.js'));");
  }
};
function f(e, t) {
  var n = t.split("");
  return (n = n.map(e)).join("");
}
r.trap = require("./58763.js");
r.zalgo = require("./50750.js");
r.maps = {};
r.maps.america = require("./36278.js")(r);
r.maps.zebra = require("./90848.js")(r);
r.maps.rainbow = require("./38823.js")(r);
r.maps.random = require("./79353.js")(r);
for (var p in r.maps) {
  (function (e) {
    r[e] = function (t) {
      return f(r.maps[e], t);
    };
  })(p);
}
o(r, function () {
  var e = {};
  Object.keys(d).forEach(function (t) {
    e[t] = {
      get: function () {
        return c([t]);
      }
    };
  });
  return e;
}());