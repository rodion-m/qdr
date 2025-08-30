var r;
var i = this && this.__createBinding || (Object.create ? function (e, t, n, r = n) {
  var i = Object.getOwnPropertyDescriptor(t, n);
  if (!i || !!("get" in i ? !t.__esModule : i.writable || i.configurable)) {
    i = {
      enumerable: true,
      get: function () {
        return t[n];
      }
    };
  }
  Object.defineProperty(e, r, i);
} : function (e, t, n, r = n) {
  e[r] = t[n];
});
var s = this && this.__setModuleDefault || (Object.create ? function (e, t) {
  Object.defineProperty(e, "default", {
    enumerable: true,
    value: t
  });
} : function (e, t) {
  e.default = t;
});
var o = this && this.__importStar || (r = function (e) {
  r = Object.getOwnPropertyNames || function (e) {
    var t = [];
    for (var n in e) {
      if (Object.prototype.hasOwnProperty.call(e, n)) {
        t[t.length] = n;
      }
    }
    return t;
  };
  return r(e);
}, function (e) {
  if (e && e.__esModule) {
    return e;
  }
  var t = {};
  if (e != null) {
    for (var n = r(e), o = 0; o < n.length; o++) {
      if (n[o] !== "default") {
        i(t, e, n[o]);
      }
    }
  }
  s(t, e);
  return t;
});
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.FreeChatHandler = undefined;
const a = require("./24106.js");
const l = require("./88774.js");
const c = require("./77893.js");
const u = require("./82763.js");
const d = require("./79715.js");
const _ = require("./71118.js");
const h = require("./88061.js");
const f = require("./23530.js");
const p = require("./28175.js");
const m = require("./62481.js");
const g = require("./99028.js");
const y = o(require("./89496.js"));
class b extends d.BaseChatTaskHandler {
  constructor(e) {
    super();
    this.chatTask = e;
  }
  async handle(e) {
    if (c.Global.selectedChatMode === g.ChatModeEnum.AGENT && (!y.workspace.workspaceFolders || y.workspace.workspaceFolders.length === 0)) {
      c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_NO_WORKSPACE, {
        sessionId: e.sessionId,
        requestId: e.requestId,
        gmtCreate: new Date().getTime(),
        chatContext: e.chatContext,
        content: e.content,
        text: e.content || e.chatContext?.text || ""
      });
      return;
    }
    let t = c.Global.getCreateSession(e.sessionType, true);
    let n = l.ChatActionContextFactory.getInstance();
    let r = (0, _.buildChatAskParam)(t, n, e);
    if (e?.extra) {
      r.extra = e.extra;
    }
    const i = await this.firePreChatMessage(r, e, t, n);
    r.questionText = i;
    let s = t.isNewChatSession(e.sessionType);
    r.isReply = !s;
    const o = this.buildChatContext(e, n);
    r.chatContext = o;
    r.chatTask = this.chatTask;
    (0, _.recordChatSession)(r, t);
    (0, _.registerChatTimeoutTimer)(r, t);
    if (!this.checkCosyStatus()) {
      this.updateStatusbarAndReplayNotRunningMessage(r);
      (0, m.checkStartCosyAsync)();
      return;
    }
    c.Global.languageClient.chatAsk(r);
    (0, h.updateStatusBarToGenerating)();
    this.sendStatistics({
      ...e,
      ...r
    }, this.chatTask);
  }
  relatedChatTask() {
    return this.chatTask;
  }
  buildChatContext(e, t) {
    return {
      ...e.chatContext,
      text: e.content || e.chatContext?.text || "",
      filePath: t?.filePath,
      activeFilePath: e.activeFilePath,
      extra: e.extra
    };
  }
  async firePreChatMessage(e, t, n, r) {
    let i;
    const s = e.sessionType;
    if (n.isEmpty(s)) {
      c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_START_NEW_SESSION, {
        sessionId: n[s].sessionId
      });
      await (0, f.waitFnTime)(20);
    }
    const o = this.buildChatContext(t, r);
    if (n.isEmpty(s) || n.peek(s)?.chatTask === a.ChatTaskEnum.CLEAR_CONTEXT) {
      i = (0, p.buildQuestionText)({
        chatContext: o
      });
      c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_NEW_CHAT_IN_SESSION, {
        sessionId: n[s].sessionId,
        requestId: e.requestId,
        taskType: this.relatedChatTask(),
        chatTask: this.relatedChatTask(),
        gmtCreate: new Date().getTime(),
        chatContext: o,
        questionText: i,
        extra: e.extra
      });
    } else {
      i = (0, p.buildQuestionText)({
        chatContext: o
      });
      c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_REPLAY_CHAT, {
        sessionId: n[s].sessionId,
        requestId: e.requestId,
        gmtCreate: new Date().getTime(),
        chatContext: o,
        questionText: i,
        taskType: this.relatedChatTask(),
        chatTask: this.relatedChatTask(),
        extra: e.extra
      });
    }
    return i;
  }
}
exports.FreeChatHandler = b;