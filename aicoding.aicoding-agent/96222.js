Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RetryTaskHandler = undefined;
const r = require("./24106.js");
const i = require("./52426.js");
const s = require("./88774.js");
const o = require("./77893.js");
const a = require("./79715.js");
const l = require("./71118.js");
const c = require("./88061.js");
const u = require("./62481.js");
const d = require("./31477.js");
class _ extends a.BaseChatTaskHandler {
  handle(e) {
    let t = o.Global.getCreateSession(e.sessionType, true);
    let n = s.ChatActionContextFactory.getInstance();
    let i = (0, l.buildChatAskParam)(t, n, e);
    let a = (0, l.buildRetryChatMessage)(i, e, t, n);
    o.Global.postMessageToWebView(a.type, a);
    if (!this.checkCosyStatus()) {
      this.updateStatusbarAndReplayNotRunningMessage(i);
      (0, u.checkStartCosyAsync)();
      return;
    }
    i.isReply = true;
    i.chatTask = r.ChatTaskEnum.RETRY_TASK;
    i.questionText = (0, d.getTaskTitleByType)(r.ChatTaskEnum.RETRY_TASK);
    i.chatContext = {
      filePath: n?.filePath,
      activeFilePath: e.activeFilePath
    };
    let _ = this.restoreHistoryAskAnswer(t, i.chatTask, e.sessionType);
    if (_ !== null) {
      i.chatContext = {
        ..._.questionObject
      };
      const t = _.questionObject?.extra;
      if (t) {
        i.extra = {
          ...t,
          ...(e.extra || {})
        };
      }
    }
    (0, c.updateStatusBarToGenerating)();
    o.Global.languageClient.chatAsk(i);
    (0, l.recordChatSession)(i, t);
    (0, l.registerChatTimeoutTimer)(i, t);
    this.sendStatistics(e, r.ChatTaskEnum.RETRY_TASK);
  }
  restoreHistoryAskAnswer(e, t, n) {
    let s = this.getLastAskAnswer(e, n);
    if (!s) {
      return null;
    }
    let o = new i.AskAnswer();
    o.chatTask = r.ChatTaskEnum.RETRY_TASK;
    o.question = s.question;
    o.questionObject = s.questionObject;
    o.like = 0;
    return o;
  }
  getLastAskAnswer(e, t) {
    if (e.isEmpty(t)) {
      return null;
    }
    let n = e[t].historyStack;
    for (let e = n.length - 1; e >= 0; e--) {
      if (n[e].chatTask === r.ChatTaskEnum.CLEAR_CONTEXT) {
        return null;
      }
      if (n[e].chatTask !== r.ChatTaskEnum.RETRY_TASK) {
        return n[e];
      }
    }
    return null;
  }
}
exports.RetryTaskHandler = _;