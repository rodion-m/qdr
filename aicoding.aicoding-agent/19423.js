Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.IdeUpdateHandler = undefined;
const r = require("./7137.js");
const i = require("./14499.js");
exports.IdeUpdateHandler = class {
  handle(...e) {
    let t = e[0];
    let n = t.filePath;
    let s = t.version;
    r.CosyLogger.info(`ide updater: filePath=${n}, version=${s}`);
    (0, i.showExtensionUpdateNotification)(t);
  }
  interestedMessage() {
    return "update/ready";
  }
};