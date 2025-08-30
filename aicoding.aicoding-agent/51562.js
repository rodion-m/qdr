Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatAnswerMessageHandler = undefined;
const r = require("./77893.js");
const i = require("./82763.js");
const s = require("./60068.js");
const o = require("./7137.js");
const a = require("./41809.js");
exports.ChatAnswerMessageHandler = class {
  async handle(...e) {
    let t = e[0];
    const n = t.extra?.sessionType;
    if (t === null) {
      return;
    }
    if (n === "quest") {
      (0, a.sendDataToOwnIde)({
        type: "chat/answer",
        data: {
          ...t
        }
      });
      return;
    }
    if (t.extra.sessionType === "inline") {
      o.CosyLogger.trace("inlineEdit chatAnswer", t);
      if (r.Global.inlineChatEventManager) {
        r.Global.inlineChatEventManager.handleAnswer(t);
      }
      await r.Global.inlineEditDiffController?.updateDiffView({
        requestId: t.requestId,
        streamContent: t.text,
        status: s.fileStatusEnum.APPLYING
      });
      return;
    }
    if (r.Global.mainCosyView === undefined) {
      return;
    }
    let l = r.Global.activeSession;
    if (n && l?.[n] && !l.isLastAnswerFinished(n)) {
      if (r.Global.activeSession) {
        r.Global.activeSession?.continueLastAnswer(n);
      }
      r.Global.pushPartialAnswerContentToSession(n, t.text);
      r.Global.postMessageToWebView(i.WebViewMessageTypes.MSG_TYPE_CHAT_ANSWER, {
        requestId: t.requestId,
        text: t.text,
        isFiltered: t.isFiltered,
        overwrite: t.overwrite,
        timestamp: t.timestamp || new Date().getTime(),
        extra: t.extra
      });
    } else if (!n) {
      o.CosyLogger.error("Qoder: sessionType is undefined");
    }
  }
  interestedMessage() {
    return "chat/answer";
  }
};