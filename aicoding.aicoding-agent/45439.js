Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Settings = exports.walkStream = exports.walkSync = exports.walk = undefined;
const r = require("./9346.js");
const i = require("./40215.js");
const s = require("./64078.js");
const o = require("./48690.js");
function a(e = {}) {
  if (e instanceof o.default) {
    return e;
  } else {
    return new o.default(e);
  }
}
exports.Settings = o.default;
exports.walk = function (e, t, n) {
  if (typeof t != "function") {
    new r.default(e, a(t)).read(n);
  } else {
    new r.default(e, a()).read(t);
  }
};
exports.walkSync = function (e, t) {
  const n = a(t);
  return new s.default(e, n).read();
};
exports.walkStream = function (e, t) {
  const n = a(t);
  return new i.default(e, n).read();
};