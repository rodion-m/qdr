Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ConfigChangeGlobalHandler = undefined;
const r = require("./5712.js");
exports.ConfigChangeGlobalHandler = class {
  handle(...e) {
    (0, r.fetchGlobalConfigSettings)();
    return Promise.resolve(null);
  }
  interestedMessage() {
    return "config/changeGlobal";
  }
};