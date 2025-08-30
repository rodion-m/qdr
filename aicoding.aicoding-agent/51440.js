const r = require("./60562.js");
const {
  warn: i
} = require("./82850.js");
exports.version = require("./12561.js").version;
exports.transports = require("./89840.js");
exports.config = require("./40448.js");
exports.addColors = r.levels;
exports.format = r.format;
exports.createLogger = require("./95658.js");
exports.Logger = require("./9848.js");
exports.ExceptionHandler = require("./5120.js");
exports.RejectionHandler = require("./35724.js");
exports.Container = require("./66099.js");
exports.Transport = require("./71037.js");
exports.loggers = new exports.Container();
const s = exports.createLogger();
Object.keys(exports.config.npm.levels).concat(["log", "query", "stream", "add", "remove", "clear", "profile", "startTimer", "handleExceptions", "unhandleExceptions", "handleRejections", "unhandleRejections", "configure", "child"]).forEach(e => exports[e] = (...t) => s[e](...t));
Object.defineProperty(exports, "level", {
  get: () => s.level,
  set(e) {
    s.level = e;
  }
});
Object.defineProperty(exports, "exceptions", {
  get: () => s.exceptions
});
Object.defineProperty(exports, "rejections", {
  get: () => s.rejections
});
["exitOnError"].forEach(e => {
  Object.defineProperty(exports, e, {
    get: () => s[e],
    set(t) {
      s[e] = t;
    }
  });
});
Object.defineProperty(exports, "default", {
  get: () => ({
    exceptionHandlers: s.exceptionHandlers,
    rejectionHandlers: s.rejectionHandlers,
    transports: s.transports
  })
});
i.deprecated(exports, "setLevels");
i.forFunctions(exports, "useFormat", ["cli"]);
i.forProperties(exports, "useFormat", ["padLevels", "stripColors"]);
i.forFunctions(exports, "deprecated", ["addRewriter", "addFilter", "clone", "extend"]);
i.forProperties(exports, "deprecated", ["emitErrs", "levelLength"]);