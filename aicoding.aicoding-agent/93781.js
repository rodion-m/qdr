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
exports.ChatProcessStepCallbackHandler = undefined;
const a = require("./77893.js");
const l = require("./82763.js");
const c = o(require("./89496.js"));
var u;
(function (e) {
  e.DOING = "doing";
  e.DONE = "done";
  e.ERROR = "error";
})(u ||= {});
exports.ChatProcessStepCallbackHandler = class {
  handle(...e) {
    let t = e[0];
    const n = c.workspace.workspaceFolders?.[0]?.uri.fsPath;
    if (t === null) {
      return;
    }
    if (a.Global.mainCosyView === undefined) {
      return;
    }
    const r = a.Global.activeSession?.searchSessionTypeByRequestId(t.requestId);
    let i = a.Global.activeSession;
    if (r && i?.[r] && !i.isLastAnswerFinished(r)) {
      if (r && a.Global.activeSession) {
        a.Global.activeSession?.continueLastAnswer(r);
      }
      a.Global.postMessageToWebView(l.WebViewMessageTypes.MSG_TYPE_CHAT_STEP_CALLBACK, {
        ...t,
        rootPath: n
      });
    }
  }
  interestedMessage() {
    return "chat/process_step_callback";
  }
};