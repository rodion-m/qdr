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
var a = this && this.__importDefault || function (e) {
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
exports.normalizePath = undefined;
exports.replaceCursorLocation = function (e) {
  return e.replace(y, "$0");
};
exports.getPromiseWithAbort = function (e) {
  let t = {};
  let n = new Promise(function (e, n) {
    setTimeout(e, 300000);
    t.abort = n;
    t.finish = e;
  });
  t.promiseWrapper = Promise.race([e, n]);
  return t;
};
exports.parseCursorLocation = function (e, t, n) {
  if (n && t.indexOf(n) === 0) {
    t = t.slice(n.length);
  }
  let r;
  let i = t.split("\n");
  let s = e.line;
  let o = false;
  for (let e = 0; e < i.length; e++) {
    if (i[e].indexOf("$0") > -1) {
      r = i[e];
      if (e === 0) {
        o = true;
      }
      break;
    }
    s += 1;
  }
  if (r === undefined) {
    return function (e, t) {
      if (t.length === 1) {
        let n = e.character + t[0].length;
        return new l.Position(e.line, n);
      }
      {
        let n = e.line + t.length - 1;
        let r = t[t.length - 1].length;
        return new l.Position(n, r);
      }
    }(e, i);
  } else {
    return function (e, t, n, r, i) {
      let s = n.indexOf("$0");
      if (i && e.character > 0) {
        s = e.character + s;
      }
      return new l.Position(r, s);
    }(e, 0, r, s, o);
  }
};
exports.getTextWithLineTirm = function (e) {
  return b(e).join("\n");
};
exports.getLinesCountOfTextWithLineTirm = function (e) {
  return b(e).length;
};
exports.getLinesCountOfText = function (e) {
  try {
    const t = "\n";
    return e.split(t).length;
  } catch (e) {}
  return 1;
};
exports.matchCodeSnippets = function (e, t) {
  if (!t || !e) {
    return false;
  }
  const n = e.replace(/\s/g, "");
  const r = t?.replace(/\s/g, "");
  return n === r;
};
exports.isRemote = w;
exports.isWebIde = T;
exports.isRemoteOrWebIde = function () {
  return w() || T();
};
exports.needLoginByGenerateUrl = function () {
  return c.env.remoteName === "dsw-gateway-cn-hangzhou.data.aliyun.com";
};
exports.isTestcaseFile = function (e) {
  if (!e) {
    return false;
  }
  const t = u.default.basename(e);
  return !!t && (!!t.endsWith("Test.java") || !!t.endsWith("test.java") || !!t.endsWith(".test.js") || !!t.endsWith(".test.ts") || !!t.endsWith(".test.tsx") || !!t.endsWith(".test.jsx") || !!t.endsWith(".spec.js") || !!t.endsWith(".spec.ts") || !!t.endsWith(".spec.tsx") || !!t.endsWith(".spec.jsx") || !!t.endsWith("_test.py") || !!/^test_.+\.py$/.test(t) || !!t.endsWith("_test.c") || !!t.endsWith("_test.cpp") || !!t.endsWith("_test.go"));
};
exports.parseQueryString = function (e) {
  const t = {};
  if (e) {
    if (e.startsWith("?")) {
      e = e.substring(1);
    }
    e.split("&").forEach(e => {
      const [n, r] = e.split("=");
      if (n) {
        t[n] = r;
      }
    });
    return t;
  } else {
    return t;
  }
};
exports.getDedicatedEndpoint = function () {
  return "";
};
exports.isTextInGitConflict = function (e) {
  return !!e && e.includes("<<<<<<<") && e.includes("=======") && e.includes(">>>>>>>");
};
exports.getSavedFileContent = async function (e) {
  try {
    const t = await c.workspace.fs.readFile(e);
    return Buffer.from(t).toString("utf8");
  } catch (e) {
    console.error("Failed to readFile:", e);
    return;
  }
};
exports.getExpandedRange = function (e, t) {
  return new c.Range(t.lineAt(e.start.line).range.start, t.lineAt(e.end.line).range.end);
};
exports.getProblemMessageFromDiagnostic = function (e) {
  return `${e.message} ${e.source}${e.code ? `(${E(e.code)})` : ""}`;
};
exports.getDiagnosticCode = E;
exports.isJSON = function (e) {
  try {
    JSON.parse(e);
    return true;
  } catch {
    return false;
  }
};
exports.getEnableTabs = M;
exports.getDefaultActiveChatTab = function () {
  return M()[0] || p.SessionTypeEnum.ASSISTANT;
};
exports.getAgentChatType = function () {
  if ((0, f.getFeature)("enableAiAssistant")) {
    return p.SessionTypeEnum.ASSISTANT;
  } else {
    return p.SessionTypeEnum.DEVELOPER;
  }
};
exports.getModelsKeyByChatMode = function (e) {
  if (!e) {
    return;
  }
  return {
    [m.ChatModeEnum.AGENT]: p.SessionTypeEnum.ASSISTANT,
    [m.ChatModeEnum.CHAT]: p.SessionTypeEnum.CHAT,
    [m.ChatModeEnum.EDIT]: p.SessionTypeEnum.DEVELOPER,
    [m.ChatModeEnum.DESIGN]: p.SessionTypeEnum.QUEST
  }[e];
};
exports.isFileExist = function (e) {
  try {
    d.default.statSync(e.fsPath);
    return true;
  } catch {
    return false;
  }
};
exports.isAnswerGenerating = function (e) {
  return !!e && Object.values(p.SessionTypeEnum).some(t => {
    const n = e[t];
    return !!n && !!n.historyStack && n.historyStack.some(e => e.answerStatus === g.ChatAnswerStatus.INITED || e.answerStatus === g.ChatAnswerStatus.CONTINUING);
  });
};
const l = require("./89496.js");
const c = o(require("./89496.js"));
const u = a(require("./71017.js"));
const d = a(require("./57147.js"));
const _ = require("./77893.js");
const h = require("./90297.js");
const f = require("./69434.js");
const p = require("./37038.js");
const m = require("./99028.js");
const g = require("./58694.js");
const y = "<|cursor|>";
function b(e) {
  let t = e.split("\n");
  const n = [];
  t.forEach(e => {
    if (e.replace(/\s+/g, "")) {
      n.push(e);
    }
  });
  return n;
}
function w() {
  return _.Global.runMode === h.VscodeRunMode.REMOTE;
}
function T() {
  return c.env.uiKind === c.UIKind.Web || c.env.appName === "code-server";
}
function E(e) {
  if (e) {
    return (typeof e == "object" ? e.value : e).toString();
  }
}
function M() {
  const e = [];
  if ((0, f.getFeature)("enableAiAssistant")) {
    e.push(p.SessionTypeEnum.ASSISTANT);
  }
  if ((0, f.getFeature)("enableAiChat")) {
    e.push(p.SessionTypeEnum.CHAT);
  }
  if ((0, f.getFeature)("enableAiDeveloper")) {
    e.push(p.SessionTypeEnum.DEVELOPER);
  }
  return e;
}
exports.normalizePath = e => e.replace(/[\/\\]/g, u.default.sep);