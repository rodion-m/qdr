Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ProfileUpdateCommandOfficialOrderEndHandler = undefined;
const r = require("./82763.js");
const i = require("./77893.js");
exports.ProfileUpdateCommandOfficialOrderEndHandler = class {
  async handle(...e) {
    i.Global.postMessageToWebView(r.WebViewMessageTypes.MSG_TYPE_PROFILE_RECEIVE_UPDATE_COMMAND_OFFICIALORDEREND, {
      agree: e[0]
    });
  }
  interestedMessage() {
    return "webview/profile/update/renderPage";
  }
};