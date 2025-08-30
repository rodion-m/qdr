const {
  LEVEL: r
} = require("./15396.js");
const i = require("./40448.js");
const s = require("./9848.js");
const o = require("./93420.js")("winston:create-logger");
module.exports = function (e = {}) {
  e.levels = e.levels || i.npm.levels;
  class t extends s {
    constructor(e) {
      super(e);
    }
  }
  const n = new t(e);
  Object.keys(e.levels).forEach(function (e) {
    o("Define prototype method for \"%s\"", e);
    if (e !== "log") {
      t.prototype[e] = function (...t) {
        const i = this || n;
        if (t.length === 1) {
          const [s] = t;
          const o = s && s.message && s || {
            message: s
          };
          o.level = o[r] = e;
          i._addDefaultMeta(o);
          i.write(o);
          return this || n;
        }
        if (t.length === 0) {
          i.log(e, "");
          return i;
        } else {
          return i.log(e, ...t);
        }
      };
      t.prototype[function (e) {
        return "is" + e.charAt(0).toUpperCase() + e.slice(1) + "Enabled";
      }(e)] = function () {
        return (this || n).isLevelEnabled(e);
      };
    } else {
      console.warn("Level \"log\" not defined: conflicts with the method \"log\". Use a different level name.");
    }
  });
  return n;
};