Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.statSync = exports.stat = exports.Settings = undefined;
const r = require("./2654.js");
const i = require("./88946.js");
const s = require("./18328.js");
function o(e = {}) {
  if (e instanceof s.default) {
    return e;
  } else {
    return new s.default(e);
  }
}
exports.Settings = s.default;
exports.stat = function (e, t, n) {
  if (typeof t != "function") {
    r.read(e, o(t), n);
  } else {
    r.read(e, o(), t);
  }
};
exports.statSync = function (e, t) {
  const n = o(t);
  return i.read(e, n);
};