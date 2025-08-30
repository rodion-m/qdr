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
exports.BaseNewChatTaskHandler = undefined;
const i = require("./12862.js");
const s = require("./88774.js");
const o = require("./77893.js");
const a = require("./82763.js");
const l = require("./79715.js");
const c = require("./32487.js");
const u = require("./31477.js");
const d = require("./88061.js");
const _ = require("./14499.js");
const h = require("./71118.js");
const f = require("./27734.js");
const p = r(require("./89496.js"));
const m = require("./51289.js");
const g = require("./24106.js");
const y = require("./23530.js");
const b = require("./28175.js");
const w = require("./7137.js");
const T = require("./62481.js");
class E extends l.BaseChatTaskHandler {
  async handle(e) {
    let t = o.Global.getCreateSession(e.sessionType, true);
    let n = s.ChatActionContextFactory.getInstance();
    const r = e.type === g.ChatTaskEnum.CUSTOM_COMMAND;
    const a = r && e?.chatContext?.customCommand?.requiredContextProviders?.find(e => e.name === "selectedCode")?.required !== true;
    if (e?.type !== g.ChatTaskEnum.TERMINAL_EXPLAIN && !a && (!n || !n.sourceCode || n.sourceCode.trim() === "")) {
      (0, _.showNoSelectCodeNotification)();
      return;
    }
    if (!(await this.checkLoginAndAuth())) {
      return;
    }
    if (!t.isEmpty(e.sessionType) && !t.isLastAnswerFinished(e.sessionType)) {
      return;
    }
    let l = (0, h.buildChatAskParam)(t, n, e);
    if (e?.extra) {
      l.extra = e.extra;
    } else if ((0, h.isNeedSelectedCodeTask)(e?.type) && o.Global.editorSelection?.selectedCode.text) {
      const e = o.Global.customExtension?.contextProviders?.find(e => e.name === "selectedCode");
      const t = o.Global.editorSelection;
      if (e) {
        const n = t.selectedCode.range?.start?.line + 1;
        const r = t.selectedCode.range?.end?.line + 1;
        const i = `${t.currentFile.filePath}#L${n}-L${r}`;
        l.extra = {
          context: [{
            identifier: e?.identifier,
            name: "selectedCode",
            displayName: "selectedCode",
            componentType: "comboBox",
            selectedItem: {
              name: i,
              identifier: i,
              extra: {
                filePath: t.currentFile.filePath,
                fileName: t.currentFile.fileName,
                startLine: n,
                endLine: r
              },
              content: t.selectedCode.text
            }
          }]
        };
      }
    }
    if (r && e?.chatContext?.customCommand?.requiredContextProviders?.length) {
      let t = false;
      e?.chatContext?.customCommand?.requiredContextProviders.filter(e => e.required).forEach(n => {
        if (n.name === "userInput") {
          const n = new RegExp("{{([^}]*)}}", "g");
          const r = e?.chatContext.text.replace(n, "").trim();
          if (!r) {
            (0, _.showNoUserInputNotification)();
            t = true;
          }
        } else if (!l.extra.context?.find(e => e.name === n.name)) {
          if (n.name === "file") {
            p.default.window.showErrorMessage(i.L10nUtils.t("notification.show.no.select.file"));
          } else {
            p.default.window.showErrorMessage(`${i.L10nUtils.t("notification.show.no.required.ctx")} ${n.name}`);
          }
          t = true;
        }
      });
      if (t) {
        return;
      }
    }
    const {
      questionText: c,
      taskTitle: u
    } = await this.firePreChatMessage(l, e, t, n);
    l.questionText = c;
    (0, d.updateStatusBarToGenerating)();
    l.chatContext = this.buildChatContext(e, n);
    l.chatTask = r ? e?.chatContext?.customCommand?.identifier : this.relatedChatTask();
    l.taskDefinitionType = r ? "custom" : "system";
    l.isReply = !t.isNewChatSession(e.sessionType);
    if (!this.checkCosyStatus()) {
      this.updateStatusbarAndReplayNotRunningMessage(l);
      (0, T.checkStartCosyAsync)();
      return;
    }
    w.CosyLogger.debug("current answer start with requestId: " + l.requestId);
    o.Global.languageClient.chatAsk(l);
    (0, h.recordChatSession)(l, t);
    (0, h.registerChatTimeoutTimer)(l, t);
    this.postHandle(e, l, t);
  }
  async checkLoginAndAuth() {
    let e = o.Global.authStatus;
    if (e === undefined || e.status === f.AuthStatusStatusEnum.NOT_LOGIN) {
      p.default.window.showErrorMessage(i.L10nUtils.t("login2use.msg"));
      (0, _.showNotLoginNotification)();
      return false;
    } else {
      return e.status !== f.AuthStatusStatusEnum.LOGIN || e.whitelist !== f.AuthStatusWhitelistEnum.NOT_WHITELIST || (e.orgId ? p.default.window.showErrorMessage((0, c.getOrgNoAccessText)(e)) : (0, _.showLoginNoPermissionNotification)(e), false);
    }
  }
  postHandle(e, t, n) {
    this.sendStatistics({
      ...e,
      ...t
    }, this.relatedChatTask());
  }
  async firePreChatMessage(e, t, n, r) {
    const i = e.sessionType;
    const s = (0, u.getTaskTitleByType)(this.relatedChatTask());
    const l = this.buildChatContext(t, r);
    const c = (0, b.buildQuestionText)({
      taskTitle: s,
      chatContext: l
    });
    if (n.isEmpty(i)) {
      o.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_START_NEW_SESSION, {
        sessionId: n[i].sessionId
      });
      await (0, y.waitFnTime)(100);
    }
    const d = t.type === g.ChatTaskEnum.CUSTOM_COMMAND && !t?.chatContext?.customCommand?.needClearContext;
    if (!n.isEmpty(i) && n.peek(i)?.chatTask !== g.ChatTaskEnum.CLEAR_CONTEXT && !d) {
      let t = {
        sessionId: n[i].sessionId,
        requestId: e.requestId
      };
      await p.default.commands.executeCommand(m.Commands.COSY_CLEAR_CONTEXT, t);
      await (0, y.waitFnTime)(100);
    }
    o.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_NEW_CHAT_IN_SESSION, {
      taskTitle: s,
      sessionId: n[i].sessionId,
      requestId: e.requestId,
      taskType: this.relatedChatTask(),
      chatTask: this.relatedChatTask(),
      gmtCreate: new Date().getTime(),
      chatContext: l,
      questionText: c,
      extra: e.extra
    });
    return {
      questionText: c,
      taskTitle: s
    };
  }
}
exports.BaseNewChatTaskHandler = E;