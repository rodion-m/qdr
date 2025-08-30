Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ProfileSendNotificationHandler = undefined;
const r = require("./82763.js");
const i = require("./77893.js");
const s = require("./41809.js");
exports.ProfileSendNotificationHandler = class {
  async handle(...e) {
    const t = e[0];
    i.Global.postMessageToWebView(r.WebViewMessageTypes.MSG_TYPE_PROFILE_RECEIVE_SENDNOTIFICATION, {
      notification_id: t.notification_id,
      errorMsg: t.error_msg
    });
    (0, s.sendDataToOwnIde)({
      type: "profile:sendNotification",
      data: {
        notification_id: t.notification_id,
        error_msg: t.error_msg
      }
    });
  }
  interestedMessage() {
    return "webview/sendNotification";
  }
};