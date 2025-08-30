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
exports.LoaclModelCompletionItemSelectedHandler = undefined;
const a = require("./77893.js");
const l = require("./27116.js");
const c = require("./7137.js");
const u = require("./84210.js");
const d = o(require("./71017.js"));
const _ = require("./71620.js");
exports.LoaclModelCompletionItemSelectedHandler = class {
  async executeCMD(...e) {
    (function (e, t, n) {
      const r = a.Global.extensionContext.workspaceState.get(l.Constants.TEXT_CHANGE_DETAILS_ACCEPT) || [];
      const i = e.length ? 1 : 0;
      const s = e.length || 0;
      r.push({
        acceptNewLineCount: i,
        acceptCharLength: s,
        totalNewLineCount: 0,
        totalCharLength: 0,
        nonLingmaPastedCharLength: 0,
        nonLingmaPastedNewLineCount: 0,
        acceptDeveloperNewLineCount: 0,
        acceptDeveloperCharLength: 0,
        acceptAssistantNewLineCount: 0,
        acceptAssistantCharLength: 0,
        acceptInlineEditNewLineCount: 0,
        acceptInlineEditCharLength: 0,
        language: (0, u.getLanguageByFileName)(d.basename(n.fileName)),
        source: _.TextChangeDetailSource.COMPLETION,
        uri: n.uri.fsPath,
        lineNumber: t,
        startTimestamp: Date.now(),
        endTimestamp: Date.now(),
        editorTypingCount: 0
      });
      a.Global.extensionContext.workspaceState.update(l.Constants.TEXT_CHANGE_DETAILS_ACCEPT, r);
    })(e[0], e[1], e[2]);
    c.CosyLogger.trace("Accept Local Model Completion.");
  }
};