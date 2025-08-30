Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./51440.js");
require("./4942.js");
const i = require("./6474.js");
const s = new r.transports.File({
  filename: `${i.CosyConfig.getCosyDataPath()}/logs/ext.log`,
  maxsize: 2097152,
  maxFiles: 1,
  tailable: true
});
const o = (0, r.createLogger)({
  level: "info",
  format: r.format.combine(r.format.timestamp({
    format: "YYYY-MM-DD HH:mm:ss"
  }), r.format.printf(e => `${e.timestamp} ${e.level}: ${e.message}`)),
  transports: [s]
});
exports.default = o;