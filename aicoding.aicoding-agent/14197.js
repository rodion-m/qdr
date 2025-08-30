Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatPublishNoticeHandler = undefined;
const r = require("./82763.js");
const i = require("./77893.js");
const s = require("./71118.js");
const o = require("./10460.js");
const a = require("./41809.js");
const l = require("./82415.js");
const c = require("./37038.js");
const u = require("./12862.js");
exports.ChatPublishNoticeHandler = class {
  handle(...e) {
    let t = e[0];
    if (t === null) {
      return;
    }
    const n = (0, o.getAgentChatType)();
    const d = i.Global.activeSession?.[n]?.sessionId;
    if (t.sessionId !== d) {
      (0, a.sendDataToOwnIde)({
        type: "chat/publish/notice",
        data: {
          sessionId: t.sessionId,
          chatPublishNoticeParam: e[0]
        }
      });
      return;
    }
    const _ = i.Global.activeSession?.searchSessionTypeByRequestId(t.requestId);
    const h = (0, l.exceptionTranslate)(t.data?.reasonForCode, t.requestId, "");
    i.Global.postMessageToWebView(r.WebViewMessageTypes.MSG_TYPE_CHAT_RESUME_WITH_MODEL, {
      requestId: t.requestId,
      overwrite: false,
      tasks: [(0, s.createResumePostTask)(t)],
      tasksTips: t.data?.reasonForCode === 10605 ? u.L10nUtils.t("exception.answer.model.in.queue.when.answering") : h,
      extra: {
        sessionType: _ === c.SessionTypeEnum.CHAT ? _ : c.SessionTypeEnum.ASSISTANT
      }
    });
  }
  interestedMessage() {
    return "chat/publish/notice";
  }
};