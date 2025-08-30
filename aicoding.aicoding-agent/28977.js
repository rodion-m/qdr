var r = this && this.__importDefault || function (e) {
  if (e && e.__esModule) {
    return e;
  } else {
    return {
      default: e
    };
  }
};
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JoinWaitlistCmdHandler = undefined;
const i = r(require("./89496.js"));
const s = require("./69434.js");
exports.JoinWaitlistCmdHandler = class {
  async executeCMD(...e) {
    i.default.env.openExternal(i.default.Uri.parse((0, s.getFeature)("url_config")?.join));
  }
};