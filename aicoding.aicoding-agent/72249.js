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
exports.ChatTaskHandleDispatcher = undefined;
const a = o(require("./89496.js"));
const l = require("./24106.js");
const c = require("./96222.js");
const u = require("./63128.js");
const d = require("./37592.js");
const _ = require("./74208.js");
const h = require("./53352.js");
const f = require("./90313.js");
const p = require("./77893.js");
const m = require("./69434.js");
const g = require("./6474.js");
const y = require("./10460.js");
const b = require("./37038.js");
const w = require("./41809.js");
const T = require("./84323.js");
const E = require("./44514.js");
class M {
  static initialize() {
    M.btnActionHandlerMap.set(l.ChatTaskEnum.DESCRIPTION_GENERATE_CODE, new h.TextRelatedChatTaskHandler(l.ChatTaskEnum.DESCRIPTION_GENERATE_CODE));
    M.btnActionHandlerMap.set(l.ChatTaskEnum.REPLY_TASK, new d.ReplayTaskHandler());
    M.btnActionHandlerMap.set(l.ChatTaskEnum.RETRY_TASK, new c.RetryTaskHandler());
    M.btnActionHandlerMap.set(l.ChatTaskEnum.CONTINUE_TASK, new u.ContinueTaskHandler());
    M.btnActionHandlerMap.set(l.ChatTaskEnum.RESUME_TASK, new E.ResumeTaskHandler());
    M.btnActionHandlerMap.set(l.ChatTaskEnum.GENERATE_TESTCASE, new f.CodeRelatedChatTaskHandler(l.ChatTaskEnum.GENERATE_TESTCASE));
    M.btnActionHandlerMap.set(l.ChatTaskEnum.EXPLAIN_CODE, new f.CodeRelatedChatTaskHandler(l.ChatTaskEnum.EXPLAIN_CODE));
    M.btnActionHandlerMap.set(l.ChatTaskEnum.OPTIMIZE_CODE, new f.CodeRelatedChatTaskHandler(l.ChatTaskEnum.OPTIMIZE_CODE));
    M.btnActionHandlerMap.set(l.ChatTaskEnum.CODE_GENERATE_COMMENT, new f.CodeRelatedChatTaskHandler(l.ChatTaskEnum.CODE_GENERATE_COMMENT));
    M.btnActionHandlerMap.set(l.ChatTaskEnum.CODE_PROBLEM_SOLVE, new f.CodeRelatedChatTaskHandler(l.ChatTaskEnum.CODE_PROBLEM_SOLVE));
    M.btnActionHandlerMap.set(l.ChatTaskEnum.TERMINAL_EXPLAIN, new f.CodeRelatedChatTaskHandler(l.ChatTaskEnum.TERMINAL_EXPLAIN));
    M.btnActionHandlerMap.set(l.ChatTaskEnum.CUSTOM_COMMAND, new f.CodeRelatedChatTaskHandler(l.ChatTaskEnum.CUSTOM_COMMAND));
    M.btnActionHandlerMap.set(l.ChatTaskEnum.TERMINAL_COMMAND_GENERATION, new _.FreeChatHandler(l.ChatTaskEnum.TERMINAL_COMMAND_GENERATION));
    M.btnActionHandlerMap.set(l.ChatTaskEnum.FREE_INPUT, new _.FreeChatHandler(l.ChatTaskEnum.FREE_INPUT));
  }
  static dispatch(e, t) {
    let n = M.btnActionHandlerMap.get(e);
    let r = t || {};
    let i = null;
    if (a.window.activeTextEditor) {
      const {
        document: e
      } = a.window.activeTextEditor;
      i = e.uri.fsPath?.toLocaleLowerCase().startsWith(g.CosyConfig.getCosyTmpDirPath()?.toLocaleLowerCase()) ? null : e.uri.fsPath;
    }
    r.activeFilePath = i;
    if ([l.ChatTaskEnum.GENERATE_TESTCASE, l.ChatTaskEnum.EXPLAIN_CODE, l.ChatTaskEnum.OPTIMIZE_CODE, l.ChatTaskEnum.CODE_GENERATE_COMMENT, l.ChatTaskEnum.CODE_PROBLEM_SOLVE, l.ChatTaskEnum.TERMINAL_EXPLAIN].includes(e) && (0, m.getFeature)("enableAiChat")) {
      r.sessionType = (0, y.getDefaultActiveChatTab)();
    } else {
      r.sessionType = p.Global.activeChatTab;
    }
    if ((0, y.getDefaultActiveChatTab)() === b.SessionTypeEnum.ASSISTANT) {
      r.mode = p.Global.selectedChatMode;
    }
    if (n) {
      if ((0, w.isOwnIDE)()) {
        (0, T.handleNewEditSubmit)();
      }
      n.handle(r);
    } else {
      console.error("未注册的任务类型:" + e);
    }
  }
}
exports.ChatTaskHandleDispatcher = M;
M.btnActionHandlerMap = new Map();