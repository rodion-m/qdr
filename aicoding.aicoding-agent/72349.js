Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TriggerHelpCmdHandler = undefined;
const r = require("./77893.js");
const i = require("./82763.js");
const s = require("./23530.js");
const o = require("./37038.js");
exports.TriggerHelpCmdHandler = class {
  async executeCMD(...e) {
    let t = r.Global.getCreateSession(o.SessionTypeEnum.CHAT, true);
    if (t.isEmpty(o.SessionTypeEnum.CHAT)) {
      r.Global.postMessageToWebView(i.WebViewMessageTypes.MSG_TYPE_START_NEW_SESSION, {
        sessionId: t[o.SessionTypeEnum.CHAT].sessionId
      });
      await (0, s.waitFnTime)(20);
    }
    r.Global.postMessageToWebView(i.WebViewMessageTypes.MSG_TYPE_TRIGGER_HELP, {
      gmtCreate: new Date().getTime(),
      sessionId: t[o.SessionTypeEnum.CHAT].sessionId
    });
  }
};