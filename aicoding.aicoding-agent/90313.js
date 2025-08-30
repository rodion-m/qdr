Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CodeRelatedChatTaskHandler = undefined;
const r = require("./48147.js");
const i = require("./24106.js");
const s = require("./77893.js");
class o extends r.BaseNewChatTaskHandler {
  constructor(e) {
    super();
    this.chatTask = e;
  }
  buildChatContext(e, t) {
    let n = [];
    if (e.chatContext?.features) {
      n = e.chatContext?.features;
    } else if (i.FEATURE_NAME[this.chatTask]) {
      n = [{
        id: this.chatTask,
        name: i.FEATURE_NAME[this.chatTask],
        type: "command"
      }];
    }
    let r = s.Global.chatTaskCacheFeaturesText.get(this.chatTask);
    const o = {
      features: n,
      ...t,
      ...e.chatContext,
      text: e.content || e.chatContext?.text || e.text || r,
      activeFilePath: e.activeFilePath,
      language: t.fileLanguage
    };
    if (e.chatContext?.features?.length > 0 && !e.chatContext?.text && (e.text || r)) {
      o.text = e.chatContext?.text;
    }
    return o;
  }
  relatedChatTask() {
    return this.chatTask;
  }
}
exports.CodeRelatedChatTaskHandler = o;