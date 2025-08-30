var r = require("./46830.js");
var i = require("./71017.js").posix.dirname;
var s = require("./22037.js").platform() === "win32";
var o = /\\/g;
var a = /[\{\[].*[\}\]]$/;
var l = /(^|[^\\])([\{\[]|\([^\)]+$)/;
var c = /\\([\!\*\?\|\[\]\(\)\{\}])/g;
module.exports = function (e, t) {
  if (Object.assign({
    flipBackslashes: true
  }, t).flipBackslashes && s && e.indexOf("/") < 0) {
    e = e.replace(o, "/");
  }
  if (a.test(e)) {
    e += "/";
  }
  e += "a";
  do {
    e = i(e);
  } while (r(e) || l.test(e));
  return e.replace(c, "$1");
};