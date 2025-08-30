Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.convertPosixPathToPattern = exports.convertWindowsPathToPattern = exports.convertPathToPattern = exports.escapePosixPath = exports.escapeWindowsPath = exports.escape = exports.removeLeadingDotSegment = exports.makeAbsolute = exports.unixify = undefined;
const r = require("./22037.js");
const i = require("./71017.js");
const s = r.platform() === "win32";
const o = /(\\?)([()*?[\]{|}]|^!|[!+@](?=\()|\\(?![!()*+?@[\]{|}]))/g;
const a = /(\\?)([()[\]{}]|^!|[!+@](?=\())/g;
const l = /^\\\\([.?])/;
const c = /\\(?![!()+@[\]{}])/g;
function u(e) {
  return e.replace(a, "\\$2");
}
function d(e) {
  return e.replace(o, "\\$2");
}
function _(e) {
  return u(e).replace(l, "//$1").replace(c, "/");
}
function h(e) {
  return d(e);
}
exports.unixify = function (e) {
  return e.replace(/\\/g, "/");
};
exports.makeAbsolute = function (e, t) {
  return i.resolve(e, t);
};
exports.removeLeadingDotSegment = function (e) {
  if (e.charAt(0) === ".") {
    const t = e.charAt(1);
    if (t === "/" || t === "\\") {
      return e.slice(2);
    }
  }
  return e;
};
exports.escape = s ? u : d;
exports.escapeWindowsPath = u;
exports.escapePosixPath = d;
exports.convertPathToPattern = s ? _ : h;
exports.convertWindowsPathToPattern = _;
exports.convertPosixPathToPattern = h;