var r = require("./32296.js");
module.exports = function (e) {
  var t;
  var n = 0;
  function i() {
    if (!n) {
      n = 1;
      t = e.apply(this, arguments);
      e = null;
    }
    return t;
  }
  i.displayName = r(e);
  return i;
};