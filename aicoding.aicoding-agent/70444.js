Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.EndpointChangeGlobalHandler = undefined;
const r = require("./5712.js");
exports.EndpointChangeGlobalHandler = class {
  handle(...e) {
    (0, r.fetchEndpointSetting)();
    return Promise.resolve(null);
  }
  interestedMessage() {
    return "config/changeEndpoint";
  }
};