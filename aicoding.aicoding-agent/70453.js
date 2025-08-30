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
exports.ChatFinishMessageHandler = undefined;
exports.handleFinish = m;
exports.handleDelete = function (e) {
  s.Global.activeSession?.deleteHistory(e);
};
const i = r(require("./89496.js"));
const s = require("./77893.js");
const o = require("./36052.js");
const a = require("./82763.js");
const l = require("./88061.js");
const c = require("./82415.js");
const u = require("./12862.js");
const d = require("./7137.js");
const _ = require("./71118.js");
const h = require("./99028.js");
const f = require("./60068.js");
const p = require("./41809.js");
async function m(e, t, n, r = false) {
  let i = new o.ChatReplyRequestParam(e, t);
  let c = await s.Global.languageClient.replyRequest("", i);
  if (c && c.isSuccess) {
    let i = c.displayTasks;
    if (i !== null && i.length > 0 && !r) {
      (function (e) {
        try {
          if (u.L10nUtils.lang === "en") {
            e.forEach(e => {
              if (e.displayEnText) {
                e.displayText = e.displayEnText;
              }
            });
          }
        } catch (e) {
          d.CosyLogger.error("processDisplayTitleWithLang error", e);
        }
      })(i);
      s.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_POST_ASK_FINISH_TASK, {
        sessionId: t,
        requestId: e,
        tasks: i,
        extra: {
          sessionType: n || s.Global.activeChatTab
        }
      });
    }
  }
  s.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_CHAT_FINISH, {
    sessionId: t,
    requestId: e,
    extra: {
      sessionType: n || s.Global.activeChatTab
    }
  });
  if (r) {
    (0, l.showCosyDefaultStatus)();
  }
  if (s.Global.activeSession?.[n]?.historyStack?.[s.Global.activeSession?.[n]?.historyStack.length - 1].requestId === e) {
    s.Global.activeSession?.finishLastAnswer(n);
    if (s.Global.ideDiffApplyStreamIterator) {
      s.Global.ideDiffApplyStreamIterator.tryToEndStream();
    }
    (0, l.showCosyDefaultStatus)();
  }
}
exports.ChatFinishMessageHandler = class {
  async handle(...e) {
    let t = e[0];
    if (t === null) {
      return;
    }
    if (t.extra?.sessionType === "inline") {
      d.CosyLogger.trace("inlineEdit ChatFinish!!!!!!", t);
      if (s.Global.inlineChatEventManager) {
        s.Global.inlineChatEventManager.handleFinish(t);
      }
      if (t.statusCode !== 200) {
        let e;
        try {
          JSON.parse(t.reason);
          e = (0, c.exceptionTranslate)(t.statusCode, t.requestId, t.reason);
        } catch (n) {
          e = (0, c.exceptionTranslate)(t.statusCode, t.requestId, t.reason) || t.reason;
        }
        i.default.window.showErrorMessage(e);
      }
      await s.Global.inlineEditDiffController?.updateDiffView({
        requestId: t.requestId,
        streamContent: "",
        status: f.fileStatusEnum.APPLIED
      });
      return;
    }
    if (!t.extra && t.statusCode === 601) {
      if (s.Global.inlineChatEventManager) {
        s.Global.inlineChatEventManager.handleFinish(t);
      }
    }
    const n = t.extra?.sessionType || s.Global.activeSession?.searchSessionTypeByRequestId(t.requestId);
    const r = t.extra?.mode || s.Global.activeSession?.getChatModeByRequestId(t.requestId);
    let o = s.Global.activeSession;
    if (n === "quest") {
      (0, p.sendDataToOwnIde)({
        type: "chat/finish",
        data: {
          ...t
        }
      });
      s.Global.stopQuestSession();
      return;
    }
    if (n && o?.[n] && !o.isLastAnswerFinished(n)) {
      if (t.statusCode === 200) {
        if (s.Global.getCurrentSessionAnswerContent(n) !== "") {
          m(t.requestId, t.sessionId, n);
        } else {
          s.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_STOP_ANSWER, {});
        }
      } else {
        (function (e, t, n) {
          if (s.Global.activeSession?.[t]?.historyStack?.[s.Global.activeSession?.[t]?.historyStack.length - 1].requestId !== e.requestId) {
            return;
          }
          let r = (0, c.exceptionTranslate)(e.statusCode, e.requestId, e.reason);
          s.Global.pushPartialAnswerContentToSession(t, r);
          if (e.statusCode === 408) {
            if (n === h.ChatModeEnum.AGENT) {
              s.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_CHAT_FINISH_WITH_CONTINUE, {
                requestId: e.requestId,
                errorMsg: u.L10nUtils.t("exception.server.timeout.resume"),
                tasks: [(0, _.createContinuePostTask)()],
                tasksTips: u.L10nUtils.t("exception.server.timeout.resume"),
                overwrite: false,
                extra: {
                  sessionType: t
                }
              });
            } else {
              s.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_CHAT_FINISH_WITH_SERVER_TIMEOUT, {
                requestId: e.requestId,
                errorMsg: r,
                tasks: [(0, _.createRetryPostTask)()],
                overwrite: false,
                extra: {
                  sessionType: t
                }
              });
            }
          } else if (e.statusCode === 80408) {
            s.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_CHAT_FINISH_WITH_MODEL_EXCEPTION, {
              requestId: e.requestId,
              overwrite: false,
              tasks: [(0, _.createContinuePostTask)(), (0, _.createRetryPostTask)()],
              tasksTips: r,
              extra: {
                sessionType: t
              }
            });
          } else if (e.statusCode === 40429 && n === h.ChatModeEnum.AGENT) {
            s.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_CHAT_FINISH_WITH_CONTINUE, {
              requestId: e.requestId,
              errorMsg: r,
              tasks: [(0, _.createContinuePostTask)()],
              tasksTips: r,
              overwrite: false,
              extra: {
                sessionType: t
              }
            });
          } else if (e.statusCode === 601) {
            s.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_CHAT_FILTER_STATUS_BLOCKED, {
              requestId: e.requestId,
              overwrite: false,
              tasks: [],
              text: r
            });
          } else if (e.statusCode === 602) {
            i.default.window.showErrorMessage(u.L10nUtils.t("notification.cmd.not.found"));
          } else if (e.statusCode === 10605) {
            try {
              s.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_CHAT_MODEL_QUEUE_STOP_FINISH, {
                requestId: e.requestId,
                overwrite: false,
                errorMsg: r,
                tasks: [],
                extra: {
                  sessionType: t
                }
              });
            } catch (e) {}
          } else {
            let n = "";
            try {
              const t = JSON.parse(e?.reason);
              const r = t.code;
              if ([112, 113, 114].includes(r)) {
                n = JSON.parse(t.message).pricingUrl;
              }
            } catch (e) {}
            s.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_CHAT_FINISH_WITH_ERROR, {
              requestId: e.requestId,
              errorMsg: e.statusCode === 418 ? r : "",
              tasks: [429, 500].includes(e.statusCode) ? [(0, _.createRetryPostTask)()] : [],
              tasksTips: e.statusCode === 418 ? "" : r,
              overwrite: e.statusCode === 418,
              extra: {
                sessionType: t,
                pricingUrl: n
              }
            });
          }
          s.Global.activeSession?.terminatedLastAnswer(t);
          (0, l.showCosyDefaultStatus)();
        })(t, n, r);
      }
    }
  }
  interestedMessage() {
    return "chat/finish";
  }
};