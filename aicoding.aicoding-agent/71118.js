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
exports.buildChatAskParam = function (e, t, n) {
  let r = new s.ChatAskParam();
  const i = n.sessionType;
  const o = n.requestId || "";
  r.requestId = o || g.CosyUtils.generateUUID();
  r.codeLanguage = t.fileLanguage;
  r.source = 1;
  r.stream = true;
  r.sessionId = e[i].sessionId;
  r.sessionType = i;
  r.mode = n.mode;
  return r;
};
exports.buildRetryChatMessage = function (e, t, n, r) {
  let i = (0, o.getTaskTitleByType)(l.ChatTaskEnum.RETRY_TASK);
  return {
    type: c.WebViewMessageTypes.MSG_TYPE_REPLAY_CHAT,
    sessionId: n[t.sessionType].sessionId,
    requestId: e.requestId,
    gmtCreate: new Date().getTime(),
    taskTitle: i,
    taskType: l.ChatTaskEnum.RETRY_TASK,
    chatTask: l.ChatTaskEnum.RETRY_TASK,
    questionText: i,
    chatContext: {
      ...e.chatContext,
      filePath: r?.filePath,
      text: i
    },
    extra: {
      ...(e.extra || {}),
      sessionType: t.sessionType,
      mode: t.mode,
      retryQueue: t.extra?.retryQueue || false
    }
  };
};
exports.buildContinueChatMessage = function (e, t, n, r) {
  let i = (0, o.getTaskTitleByType)(l.ChatTaskEnum.CONTINUE_TASK);
  return {
    taskTitle: i,
    type: c.WebViewMessageTypes.MSG_TYPE_REPLAY_CHAT,
    gmtCreate: new Date().getTime(),
    sessionId: n[t.sessionType].sessionId,
    requestId: e.requestId,
    taskType: l.ChatTaskEnum.CONTINUE_TASK,
    chatTask: l.ChatTaskEnum.CONTINUE_TASK,
    chatContext: {
      filePath: r?.filePath,
      text: i
    },
    extra: {
      ...(e.extra || {}),
      sessionType: t.sessionType,
      mode: t.mode
    }
  };
};
exports.buildReplayChatMessage = function (e, t, n, r) {
  let i = t.taskTitle || t.prompt;
  return {
    taskTitle: i,
    type: c.WebViewMessageTypes.MSG_TYPE_REPLAY_CHAT,
    gmtCreate: new Date().getTime(),
    sessionId: n[t.sessionType].sessionId,
    requestId: e.requestId,
    taskType: l.ChatTaskEnum.REPLY_TASK,
    chatTask: l.ChatTaskEnum.REPLY_TASK,
    chatContext: {
      filePath: r?.filePath,
      text: i
    },
    extra: e.extra
  };
};
exports.buildFreeChatInputWithEditorContext = function (e, t, n) {
  const r = {
    text: e,
    code: n,
    language: t
  };
  return r;
};
exports.createRetryPostTask = b;
exports.createContinuePostTask = function () {
  let e = (0, o.getTaskTitleByType)(l.ChatTaskEnum.CONTINUE_TASK);
  return {
    chatTask: l.ChatTaskEnum.CONTINUE_TASK,
    displayText: e,
    prompt: "Continue"
  };
};
exports.createResumePostTask = function (e) {
  return {
    chatTask: l.ChatTaskEnum.RESUME_TASK,
    displayText: p.L10nUtils.t("common.action.cosy.continue"),
    data: e
  };
};
exports.registerChatTimeoutTimer = function (e, t) {
  function n(e, t) {
    const n = t.sessionType;
    let r = u.Global.activeSession;
    let i = r?.peek(n);
    return !!r && !!i && r[n]?.sessionId === e[n]?.sessionId && !r.isEmpty(n) && i.requestId === t.requestId;
  }
  setTimeout(function (e, t, r) {
    if (n(e, t) && r.answerStatus === h.ChatAnswerStatus.INITED) {
      u.Global.activeSession?.terminatedLastAnswer(t.sessionType);
      d.CosyLogger.debug("Chat terminated. sessionId=" + u.Global.activeSession?.[t.sessionType]?.sessionId + ", requestId=" + t.requestId);
      u.Global.postMessageToWebView(c.WebViewMessageTypes.MSG_TYPE_CHAT_FINISH_WITH_ERROR, {
        requestId: t.requestId,
        tasksTips: p.L10nUtils.t("exception.answer.timeout"),
        tasks: [b()],
        extra: {
          sessionType: t.sessionType
        }
      });
      (0, _.showCosyDefaultStatus)();
      u.Global.languageClient.stopChat({
        sessionId: t.sessionId,
        requestId: t.requestId
      });
    }
  }, f.TIMEOUT_ANSWER_FIRST_TOKEN, t, e, t.peek(e.sessionType));
  setTimeout(function (e, t, r) {
    if (n(e, t) && r.answerStatus !== h.ChatAnswerStatus.FINISHED && r.answerStatus !== h.ChatAnswerStatus.TERMINATED) {
      u.Global.activeSession?.terminatedLastAnswer(t.sessionType);
      d.CosyLogger.debug("Chat total Timeout. sessionId=" + u.Global.activeSession?.[t.sessionType]?.sessionId + ", requestId=" + t.requestId);
      u.Global.postMessageToWebView(c.WebViewMessageTypes.MSG_TYPE_CHAT_FINISH_WITH_TASK, {
        requestId: t.requestId,
        tasksTips: `${p.L10nUtils.t("exception.answer.timeout")}`,
        tasks: [b()],
        timestamp: new Date().getTime(),
        extra: {
          sessionType: t.sessionType,
          mode: t.mode
        }
      });
      (0, _.showCosyDefaultStatus)();
      u.Global.languageClient.stopChat({
        sessionId: t.sessionId,
        requestId: t.requestId
      });
    }
  }, f.TIMEOUT_ANSWER_COMPLETE, t, e, t.peek(e.sessionType));
};
exports.verifyAuthStatusBeforeChatAsk = async function (e) {
  let t = "";
  let n = i.AuthErrorOperationEnum.null;
  const r = await u.Global.languageClient.authStatus();
  if (r) {
    if (r.status === i.AuthStatusStatusEnum.LOGIN) {
      if (!r.whitelist || r.whitelist !== i.AuthStatusWhitelistEnum.PASS) {
        if (r.whitelist && r.whitelist === i.AuthStatusWhitelistEnum.NO_LICENCE && r.orgId) {
          t = p.L10nUtils.t("notification.login.onpremise.siteadmin.fail.message");
        } else if (r.whitelist && r.whitelist === i.AuthStatusWhitelistEnum.ORG_EXPIRED && r.orgName) {
          t = p.L10nUtils.t("notification.org.expired.for.whitelist", r.name, r.orgName);
          n = i.AuthErrorOperationEnum.changeIdentity;
        } else if (r.orgId) {
          t = (0, a.getOrgNoAccessText)(r);
          n = i.AuthErrorOperationEnum.changeIdentity;
        } else {
          t = p.L10nUtils.t("notification.no_access.personal.prefix") + r.name + p.L10nUtils.t("notification.no_access.personal.suffix");
        }
      }
    } else if (r.status === i.AuthStatusStatusEnum.NETWORK_ERROR) {
      t = `${p.L10nUtils.t("exception.network.error.full")} [${p.L10nUtils.t("action.view-more")}](${(0, m.getFeature)("url_config")?.network_error})`;
    } else if (r.status === i.AuthStatusStatusEnum.IP_BANNED_ERROR) {
      t = p.L10nUtils.t("exception.auth.login.IPwhitelist");
    } else if (r.status === i.AuthStatusStatusEnum.APP_DISABLED_ERROR) {
      t = p.L10nUtils.t("exception.auth.login.appDisable");
    } else if (r.status === i.AuthStatusStatusEnum.LOGIN_EXPIRED) {
      t = p.L10nUtils.t("exception.auth.login.outdated");
      let e = p.L10nUtils.t("notification.action.join.now.button.text");
      let n = await y.default.window.showErrorMessage(p.L10nUtils.t("exception.auth.login.outdated"), e);
      if (n !== undefined && n === e) {
        y.default.env.openExternal(y.default.Uri.parse((0, m.getFeature)("url_config")?.login));
      }
    } else {
      t = p.L10nUtils.t("WelcomePage.intro");
    }
    if (t) {
      u.Global.activeSession?.terminatedLastAnswer(e.sessionType);
      u.Global.postMessageToWebView(c.WebViewMessageTypes.MSG_TYPE_CHAT_FINISH_WITH_ERROR, {
        requestId: e.requestId,
        errorMsg: t,
        operationType: n,
        tasks: [b()],
        extra: {
          sessionType: e.sessionType
        }
      });
      (0, _.showCosyDefaultStatus)();
      u.Global.languageClient.stopChat({
        sessionId: e.sessionId,
        requestId: e.requestId
      });
    }
  }
  return Promise.resolve(!!t);
};
exports.recordChatSession = function (e, t) {
  let n = {
    ...e
  };
  n.requestId = e.requestId;
  n.sessionId = t[e.sessionType].sessionId;
  n.chatTask = e.chatTask;
  n.questionObject = e.chatContext;
  n.mode = e.mode;
  n.like = 0;
  n.answerStatus = h.ChatAnswerStatus.INITED;
  t.push(e.sessionType, n);
};
exports.isMarkdownContent = function (e) {
  return w.test(e);
};
exports.getCodeLines = function (e) {
  if (e && e.trim() !== "") {
    return e.split("\n").length;
  } else {
    return 0;
  }
};
exports.checkCodeLinesExceed = function (e) {
  return e.length > 12000;
};
exports.isNeedSelectedCodeTask = function (e) {
  return !!e && !![l.ChatTaskEnum.EXPLAIN_CODE, l.ChatTaskEnum.CODE_GENERATE_COMMENT, l.ChatTaskEnum.OPTIMIZE_CODE, l.ChatTaskEnum.GENERATE_TESTCASE].includes(e);
};
const i = require("./27734.js");
const s = require("./44656.js");
const o = require("./31477.js");
const a = require("./32487.js");
const l = require("./24106.js");
const c = require("./82763.js");
const u = require("./77893.js");
const d = require("./7137.js");
const _ = require("./88061.js");
const h = require("./58694.js");
const f = require("./23530.js");
const p = require("./12862.js");
const m = require("./69434.js");
const g = require("./78262.js");
const y = r(require("./89496.js"));
function b() {
  let e = (0, o.getTaskTitleByType)(l.ChatTaskEnum.RETRY_TASK);
  return {
    chatTask: l.ChatTaskEnum.RETRY_TASK,
    displayText: e,
    prompt: "<COSY::RETRY>"
  };
}
const w = /```[\s\S]*?```/;