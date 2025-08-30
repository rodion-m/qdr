Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ProfileUpdateDataPolicyHandler = undefined;
const r = require("./82763.js");
const i = require("./77893.js");
exports.ProfileUpdateDataPolicyHandler = class {
  async handle(...e) {
    i.Global.postMessageToWebView(r.WebViewMessageTypes.MSG_TYPE_PROFILE_RECEIVE_UPDATE_DATAPOLICY, {
      agree: e[0].agree
    });
  }
  interestedMessage() {
    return "webview/profile/update/dataPolicy";
  }
};