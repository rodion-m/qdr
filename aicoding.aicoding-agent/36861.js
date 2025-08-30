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
const a = o(require("./89496.js"));
const l = require("./77893.js");
const c = require("./37038.js");
const u = require("./88774.js");
const d = require("./99028.js");
const _ = require("./78262.js");
const h = require("./12862.js");
const f = o(require("./71017.js"));
class p {
  constructor() {
    this.streamIterators = new Map();
  }
  static getInstance() {
    if (!p.instance) {
      p.instance = new p();
      l.Global.inlineChatEventManager = p.instance;
    }
    return p.instance;
  }
  registerIterator(e, t) {
    this.streamIterators.set(e, t);
  }
  unregisterIterator(e) {
    this.streamIterators.delete(e);
  }
  handleAnswer(e) {
    if (e.extra?.sessionType !== "inline") {
      return;
    }
    const t = this.streamIterators.get(e.requestId);
    if (t) {
      t.handleAnswer(e);
    }
  }
  handleFinish(e) {
    if (e.extra && e.extra.sessionType !== "inline") {
      return;
    }
    const t = this.streamIterators.get(e.requestId);
    if (t) {
      t.handleFinish(e);
    }
  }
}
p.instance = null;
class m {
  constructor(e) {
    this.queue = [];
    this.isDone = false;
    this.buffer = "";
    this.requestId = e;
    p.getInstance().registerIterator(e, this);
  }
  handleAnswer(e) {
    if (e.requestId === this.requestId && e.text) {
      this.buffer += e.text;
      const t = this.buffer.split("\n");
      this.buffer = t.pop() || "";
      for (const e of t) {
        if (this.resolveNext) {
          this.resolveNext({
            value: {
              content: e,
              errorCode: null,
              errorMsg: null
            },
            done: false
          });
          this.resolveNext = undefined;
        } else {
          this.queue.push({
            content: e,
            errorCode: null,
            errorMsg: null
          });
        }
      }
    }
  }
  handleFinish(e) {
    if (e.requestId === this.requestId) {
      if (e.statusCode === 601) {
        this.isDone = true;
        if (this.resolveNext) {
          this.resolveNext({
            value: {
              content: "",
              errorCode: 601,
              errorMsg: h.L10nUtils.t("chat.security.filter.status.blocked.response.text")
            },
            done: false
          });
          this.resolveNext({
            value: {
              content: "",
              errorCode: "end",
              errorMsg: "end"
            },
            done: true
          });
          this.resolveNext = undefined;
        }
        return;
      }
      if (this.buffer) {
        if (this.resolveNext) {
          this.resolveNext({
            value: {
              content: this.buffer,
              errorCode: null,
              errorMsg: null
            },
            done: false
          });
          this.resolveNext = undefined;
        } else {
          this.queue.push({
            content: this.buffer,
            errorCode: null,
            errorMsg: null
          });
        }
        this.buffer = "";
      }
      this.isDone = true;
      if (this.resolveNext) {
        this.resolveNext({
          value: {
            content: "",
            errorCode: "end",
            errorMsg: "end"
          },
          done: true
        });
        this.resolveNext = undefined;
      }
      p.getInstance().unregisterIterator(this.requestId);
    }
  }
  [Symbol.asyncIterator]() {
    return this;
  }
  async next() {
    if (this.isDone) {
      return {
        value: undefined,
        done: true
      };
    } else if (this.queue.length > 0) {
      return {
        value: this.queue.shift(),
        done: false
      };
    } else {
      return new Promise(e => {
        this.resolveNext = e;
      });
    }
  }
  return() {
    this.isDone = true;
    p.getInstance().unregisterIterator(this.requestId);
    return Promise.resolve({
      value: undefined,
      done: true
    });
  }
}
exports.default = class {
  async provideLanguageModelResponse(e, t, n, r, i) {
    if (e[0].role !== a.LanguageModelChatMessageRole.User || !t.modelOptions) {
      return;
    }
    const {
      prompt: s,
      chatTask: o,
      references: l,
      lmModel: c,
      fullFileEdit: u,
      sessionId: d,
      requestId: _,
      selection: h
    } = t.modelOptions;
    const f = a.window.activeTextEditor;
    if (!f) {
      return;
    }
    p.getInstance();
    const g = new m(_);
    this.queryEdit(s, f, o, l, c, u, _, d, h);
    for await (const {
      content: e,
      errorCode: t,
      errorMsg: n
    } of g) {
      if (t && (r.report(undefined), t === 601)) {
        a.window.showErrorMessage(n);
        return;
      }
      r.report({
        index: 0,
        part: new a.LanguageModelTextPart(e)
      });
    }
  }
  queryEdit(e, t, n, r, i, s = false, o, h, p) {
    const m = t.document.uri.fsPath;
    const g = u.ChatActionContextFactory.getInstance();
    const y = {
      sessionType: c.SessionTypeEnum.INLINE,
      mode: d.ChatModeEnum.EDIT,
      chatTask: n,
      sessionId: h ?? _.CosyUtils.generateUUID(),
      requestId: o,
      source: 1,
      stream: true,
      isReply: false,
      codeLanguage: g.fileLanguage,
      taskDefinitionType: "system",
      questionText: e,
      chatContext: {
        ...g,
        text: e
      }
    };
    const b = l.Global.customExtension?.contextProviders?.find(e => e.name === "selectedCode");
    if (b) {
      const e = p || t.selection;
      const n = t.document.getText(new a.Range(e.start, e.end));
      if (n && !e.isEmpty) {
        const t = e.start.line + 1;
        const r = e.end.line + 1;
        const i = f.basename(m);
        const o = `${m}#L${t}-L${r}`;
        y.extra = {
          fullFileEdit: s,
          context: [{
            identifier: b?.identifier,
            name: "selectedCode",
            displayName: "selectedCode",
            componentType: "comboBox",
            selectedItem: {
              name: o,
              identifier: o,
              extra: {
                contextType: "selectedCode",
                filePath: m,
                fileName: i,
                fullContent: g.fileCode,
                startLine: t,
                endLine: r
              },
              content: n
            }
          }]
        };
      } else {
        const e = t.selection.active;
        const n = t.document.lineAt(e.line);
        const r = n.text;
        const i = new a.Selection(new a.Position(e.line, 0), new a.Position(e.line, n.text.length));
        t.selection = i;
        const o = e.line + 1;
        const l = e.line + 1;
        const c = f.basename(m);
        const u = `${m}#L${o}-L${l}`;
        y.extra = {
          fullFileEdit: s,
          context: [{
            identifier: b?.identifier,
            name: "selectedCode",
            displayName: "selectedCode",
            componentType: "comboBox",
            selectedItem: {
              name: u,
              identifier: u,
              extra: {
                contextType: "selectedCode",
                filePath: m,
                fileName: c,
                fullContent: g.fileCode,
                startLine: o,
                endLine: l
              },
              content: r
            }
          }]
        };
      }
    }
    const w = l.Global.customExtension?.contextProviders?.find(e => e.name === "file");
    if (w && r && r.length > 0) {
      const e = [];
      for (const t of r) {
        if (t.value instanceof a.Uri && t.id === "vscode.file") {
          const n = t.value.fsPath;
          e.push({
            ...w,
            isSelection: true,
            type: "file",
            id: n,
            selectedItem: {
              name: n.replace(/^.*[\\\/]/, ""),
              identifier: n
            }
          });
        }
      }
      if (e.length > 0) {
        if (y.extra?.context) {
          y.extra.context = [...y.extra.context, ...e];
        } else {
          y.extra = {
            fullFileEdit: s,
            context: e
          };
        }
      }
    }
    const T = l.Global.customExtension?.contextProviders?.find(e => e.name === "folder");
    if (T && r && r.length > 0) {
      const e = [];
      for (const t of r) {
        if (t.value instanceof a.Uri && t.id === "vscode.folder") {
          const n = t.value.fsPath;
          e.push({
            ...T,
            type: "folder",
            id: n,
            selectedItem: {
              name: n,
              identifier: n
            }
          });
        }
      }
      if (e.length > 0) {
        if (y.extra?.context) {
          y.extra.context = [...y.extra.context, ...e];
        } else {
          y.extra = {
            fullFileEdit: s,
            context: e
          };
        }
      }
    }
    const E = l.Global.models?.inline;
    if (E?.length) {
      const e = E.find(e => e.displayName === i.name.replace("(org)", ""));
      if (e) {
        y.extra.modelConfig = {
          key: e.key
        };
      }
    }
    l.Global.languageClient.chatAsk(y);
  }
  provideTokenCount(e, t) {
    return new Promise((e, t) => {
      e(1);
    });
  }
};