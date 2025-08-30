const r = require("./75135.js");
const i = require("./43456.js");
const s = require("./43403.js");
const o = require("./84113.js");
const a = require("./23862.js");
const l = require("./94426.js");
async function c(e, t) {
  d(e);
  const n = u(e, i.default, t);
  const r = await Promise.all(n);
  return l.array.flatten(r);
}
function u(e, t, n) {
  const i = [].concat(e);
  const s = new a.default(n);
  const o = r.generate(i, s);
  const l = new t(s);
  return o.map(l.read, l);
}
function d(e) {
  if (![].concat(e).every(e => l.string.isString(e) && !l.string.isEmpty(e))) {
    throw new TypeError("Patterns must be a string (non empty) or an array of strings");
  }
}
(function (e) {
  function t(e, t) {
    d(e);
    const n = u(e, o.default, t);
    return l.array.flatten(n);
  }
  function n(e, t) {
    d(e);
    const n = u(e, s.default, t);
    return l.stream.merge(n);
  }
  let i;
  let c;
  e.glob = e;
  e.globSync = t;
  e.globStream = n;
  e.async = e;
  e.sync = t;
  e.stream = n;
  e.generateTasks = function (e, t) {
    d(e);
    const n = [].concat(e);
    const i = new a.default(t);
    return r.generate(n, i);
  };
  e.isDynamicPattern = function (e, t) {
    d(e);
    const n = new a.default(t);
    return l.pattern.isDynamicPattern(e, n);
  };
  e.escapePath = function (e) {
    d(e);
    return l.path.escape(e);
  };
  e.convertPathToPattern = function (e) {
    d(e);
    return l.path.convertPathToPattern(e);
  };
  (function (e) {
    e.escapePath = function (e) {
      d(e);
      return l.path.escapePosixPath(e);
    };
    e.convertPathToPattern = function (e) {
      d(e);
      return l.path.convertPosixPathToPattern(e);
    };
  })(i = e.posix ||= {});
  (function (e) {
    e.escapePath = function (e) {
      d(e);
      return l.path.escapeWindowsPath(e);
    };
    e.convertPathToPattern = function (e) {
      d(e);
      return l.path.convertWindowsPathToPattern(e);
    };
  })(c = e.win32 ||= {});
})(c ||= {});
module.exports = c;