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
exports.AuthReportHandler = undefined;
const i = r(require("./89496.js"));
const s = require("./77893.js");
const o = require("./88061.js");
const a = require("./14499.js");
const l = require("./64302.js");
const c = require("./82763.js");
const u = require("./7137.js");
const d = require("./50117.js");
const _ = require("./51289.js");
const h = require("./32487.js");
const f = require("./75172.js");
exports.AuthReportHandler = class {
  async handle(...e) {
    let t = e[0];
    if (t && s.Global.secretStorage) {
      u.CosyLogger.trace("auth report received. " + JSON.stringify(t, null, 2));
      if (t.id && t.id !== "") {
        (0, l.saveAuth)(t);
        (0, o.updateCosyStatusBar)();
        (0, d.finishLoginProgress)();
        (0, a.showLoginSuccessNotification)();
        (0, h.getAuthGetGrantInfos)(t.id);
        s.Global.postMessageToWebView(c.WebViewMessageTypes.MSG_TYPE_SYNC_LOGIN_STATUS, {
          authStatus: t
        });
        i.default.commands.executeCommand(_.Commands.COSY_START_NEW_CHAT);
        i.default.commands.executeCommand(_.Commands.COSY_START_NEW_DEVELOPER_TASK);
        i.default.commands.executeCommand(_.Commands.COSY_START_NEW_ASSISTANT);
        (0, f.openRecentChat)();
      } else {
        (0, l.doLogoutAction)();
      }
    }
    (0, l.showAuthStatusErroMessageIfNeed)(t);
  }
  interestedMessage() {
    return "auth/report";
  }
};