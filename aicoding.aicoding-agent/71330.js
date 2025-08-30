Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatTaskCmdHandler = undefined;
const r = require("./77893.js");
const i = require("./72249.js");
const s = require("./95552.js");
const o = require("./10460.js");
const a = require("./82763.js");
exports.ChatTaskCmdHandler = class {
  constructor(e, t) {
    this.triggerSource = s.TriggerSource.COMMAND;
    this.chatTaskType = e;
    if (t) {
      this.triggerSource = t;
    }
  }
  async executeCMD(...e) {
    await r.Global.showPanel((0, o.getDefaultActiveChatTab)());
    const t = {
      newSession: true,
      triggerSource: this.triggerSource,
      type: this.chatTaskType
    };
    const n = e[0];
    if (n && n.chatContext) {
      t.chatContext = n.chatContext;
    }
    const s = r.Global.chatTaskCacheFeaturesText.get(this.chatTaskType);
    if (s) {
      t.chatContext = {
        ...t.chatContext,
        text: n?.chatContext?.text || s
      };
    }
    r.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_CLOSE_PROFILE, {
      visible: false
    });
    i.ChatTaskHandleDispatcher.dispatch(this.chatTaskType, t);
  }
};