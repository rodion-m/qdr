Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Settings = exports.scandirSync = exports.scandir = undefined;
const r = require("./31411.js");
const i = require("./63953.js");
const s = require("./36913.js");
function o(e = {}) {
  if (e instanceof s.default) {
    return e;
  } else {
    return new s.default(e);
  }
}
exports.Settings = s.default;
exports.scandir = function (e, t, n) {
  if (typeof t != "function") {
    r.read(e, o(t), n);
  } else {
    r.read(e, o(), t);
  }
};
exports.scandirSync = function (e, t) {
  const n = o(t);
  return i.read(e, n);
};