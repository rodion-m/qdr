Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BaseChatTaskHandler = undefined;
const r = require("./77893.js");
const i = require("./20434.js");
const s = require("./12862.js");
const o = require("./82763.js");
const a = require("./23530.js");
const l = require("./22315.js");
const c = require("./47196.js");
const u = require("./95552.js");
const d = require("./24106.js");
const _ = require("./88061.js");
const h = require("./71118.js");
exports.BaseChatTaskHandler = class {
  async updateStatusbarAndReplayNotRunningMessage(e) {
    let t = s.L10nUtils.t("common.cosy.oops.default.status");
    switch (r.Global.cosyState) {
      case i.CosyStateEnum.PREPARING:
        t = s.L10nUtils.t("common.cosy.oops.preparing.status");
        break;
      case i.CosyStateEnum.CLOSED:
      case i.CosyStateEnum.STARTING:
        t = s.L10nUtils.t("common.cosy.oops.starting.status");
        break;
      case i.CosyStateEnum.RUNNING:
        t = s.L10nUtils.t("common.cosy.oops.disconnect.status");
        (0, _.showCosyDefaultStatus)();
    }
    await (0, a.waitFnTime)(20);
    r.Global.postMessageToWebView(o.WebViewMessageTypes.MSG_TYPE_CHAT_FINISH_WITH_TASK, {
      text: "",
      overwrite: true,
      requestId: e.requestId,
      tasks: [(0, h.createRetryPostTask)()],
      timestamp: new Date().getTime(),
      tasksTips: t,
      extra: {
        sessionType: e.sessionType,
        mode: e.mode
      }
    });
  }
  checkCosyStatus() {
    return r.Global.cosyState === i.CosyStateEnum.RUNNING && r.Global.languageClient && r.Global.languageClient.isWsOpen();
  }
  sendStatistics(e, t) {
    const n = e?.triggerSource || undefined;
    const {
      chatContext: i
    } = e || {};
    let {
      features: s
    } = i || {};
    let o = {};
    if ((!i || !i?.features) && !!d.FEATURE_NAME[t]) {
      s = [{
        id: t,
        name: d.FEATURE_NAME[t],
        type: "command"
      }];
    }
    o = {
      chatTask: t === d.ChatTaskEnum.CUSTOM_COMMAND ? e.chatTask : t,
      features: s && s.length > 0 ? JSON.stringify(s) : "",
      mode: r.Global.selectedChatMode
    };
    if (e.sessionType) {
      o.session_type = e.sessionType;
    }
    if (e.sessionId) {
      o.sessionId = e.sessionId;
    }
    if (e.chatContext?.features?.length > 0) {
      o.taskDefinitionType = e.chatContext?.features[0].type === "custom-command" ? "custom" : "system";
      o.command = (e.chatContext?.features || []).map(e => ({
        identifier: e.id,
        name: e.name
      }));
      o.command = JSON.stringify(o.command);
    }
    o.contexts = (e.chatContext?.extra?.context || []).map(e => ({
      identifier: e.identifier,
      name: e.name,
      sourceType: e.sourceType
    }));
    if (e.chatContext?.extra?.context?.length > 0) {
      o.contexts = JSON.stringify(o.contexts);
    } else {
      o.contexts = "";
    }
    switch (t) {
      case d.ChatTaskEnum.EXPLAIN_CODE:
      case d.ChatTaskEnum.GENERATE_TESTCASE:
      case d.ChatTaskEnum.CODE_GENERATE_COMMENT:
      case d.ChatTaskEnum.OPTIMIZE_CODE:
      case d.ChatTaskEnum.DESCRIPTION_GENERATE_CODE:
      case d.ChatTaskEnum.CUSTOM_COMMAND:
        switch (n) {
          case u.TriggerSource.ASK_PANEL:
            (0, l.asyncSendStatistics)(e.requestId, c.StatEventType.CMD_TRIGGER_TYPE_ASK_PANEL, o);
            break;
          case u.TriggerSource.QUICK_BUTTON:
            (0, l.asyncSendStatistics)(e.requestId, c.StatEventType.CMD_TRIGGER_TYPE_QUICK_BUTTON, o);
            break;
          case u.TriggerSource.METHOD:
            (0, l.asyncSendStatistics)(e.requestId, c.StatEventType.CMD_TRIGGER_TYPE_METHOD, o);
            break;
          case u.TriggerSource.COMMAND:
          case u.TriggerSource.RIGHT_CLICK:
            (0, l.asyncSendStatistics)(e.requestId, c.StatEventType.CMD_TRIGGER_TYPE_RIGHT_CLICK, o);
        }
        break;
      case d.ChatTaskEnum.FREE_INPUT:
      case d.ChatTaskEnum.TERMINAL_COMMAND_GENERATION:
        (0, l.asyncSendStatistics)(e.requestId, c.StatEventType.CHAT_TRIGGER_FREE_INPUT, o);
        break;
      case d.ChatTaskEnum.REPLY_TASK:
      case d.ChatTaskEnum.RETRY_TASK:
      case d.ChatTaskEnum.CONTINUE_TASK:
        (0, l.asyncSendStatistics)(e.requestId, c.StatEventType.CHAT_TRIGGER_QUICK_ASK, o);
        break;
      case d.ChatTaskEnum.CODE_PROBLEM_SOLVE:
        (0, l.asyncSendStatistics)(e.requestId, c.StatEventType.CMD_CODE_PROBLEM_SOLVE, o);
        break;
      case d.ChatTaskEnum.TERMINAL_EXPLAIN:
        (0, l.asyncSendStatistics)(e.requestId, c.StatEventType.CMD_TRIGGER_TYPE_RIGHT_CLICK, o);
        break;
      default:
        (0, l.asyncSendStatistics)(e.requestId, c.StatEventType.COMMON_COMMAND_CHAT_TRIGGER_TYPE, o);
    }
  }
};