Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.NetworkRecoverHandler = undefined;
const r = require("./64302.js");
exports.NetworkRecoverHandler = class {
  async handle(...e) {
    (0, r.syncLocalAuth)(true);
  }
  interestedMessage() {
    return "system/network_recover";
  }
};