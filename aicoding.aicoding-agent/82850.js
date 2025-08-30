const {
  format: r
} = require("./73837.js");
exports.warn = {
  deprecated: e => () => {
    throw new Error(r("{ %s } was removed in winston@3.0.0.", e));
  },
  useFormat: e => () => {
    throw new Error([r("{ %s } was removed in winston@3.0.0.", e), "Use a custom winston.format = winston.format(function) instead."].join("\n"));
  },
  forFunctions(e, n, r) {
    r.forEach(r => {
      e[r] = exports.warn[n](r);
    });
  },
  forProperties(e, n, r) {
    r.forEach(r => {
      const i = exports.warn[n](r);
      Object.defineProperty(e, r, {
        get: i,
        set: i
      });
    });
  }
};