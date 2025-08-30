var r = require("./4099.js")(function e(t, n) {
  (n = n || {}).namespace = t;
  n.prod = true;
  n.dev = false;
  if (n.force || e.force) {
    return e.yep(n);
  } else {
    return e.nope(n);
  }
});
module.exports = r;