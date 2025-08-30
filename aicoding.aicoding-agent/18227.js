Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.UploadImageResultHandler = undefined;
const r = require("./77893.js");
const i = require("./82763.js");
const s = require("./7137.js");
exports.UploadImageResultHandler = class {
  async handle(...e) {
    const t = e[0];
    s.CosyLogger.info(`get Image: ${JSON.stringify(t)}`);
    if (t.errorCode !== "") {
      r.Global.postMessageToWebView(i.WebViewMessageTypes.MSG_TYPE_UPDATE_UPLOAD_IMAGE_STATUS, {
        message: {
          imageUrl: "",
          requestId: t.result?.requestId,
          status: "error"
        }
      });
    } else if (!(r.Global.uploadTimeoutImages || []).includes(t.result.requestId)) {
      s.CosyLogger.info(`get Image success: ${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}`);
      r.Global.updateUploadSuccessImages(t.result.requestId);
      r.Global.postMessageToWebView(i.WebViewMessageTypes.MSG_TYPE_UPDATE_UPLOAD_IMAGE_STATUS, {
        message: {
          imageUrl: t.result?.imageUrl,
          requestId: t.result?.requestId,
          status: "success"
        }
      });
    }
  }
  interestedMessage() {
    return "image/uploadResultNotification";
  }
};