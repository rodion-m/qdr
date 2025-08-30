Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.generateOptions = function (e, t) {
  if (typeof e == "function") {
    t.callback = e;
  } else if (e) {
    for (var n in e) {
      if (e.hasOwnProperty(n)) {
        t[n] = e[n];
      }
    }
  }
  return t;
};