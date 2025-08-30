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
exports.ChatActionContext = exports.ChatActionContextFactory = undefined;
const a = o(require("./89496.js"));
const l = require("./5712.js");
exports.ChatActionContextFactory = class {
  static getInstance() {
    let e = (0, l.getSelectedText)(a.window.activeTextEditor);
    let t = (0, l.getLanguageId)(a.window.activeTextEditor);
    let n = (0, l.getFilePath)(a.window.activeTextEditor);
    let r = (0, l.getFileText)(a.window.activeTextEditor);
    let i = this.getSelectionRange(a.window.activeTextEditor);
    let s = new c();
    s.fileLanguage = t;
    if (t === "typescriptreact") {
      s.fileLanguage = "typescript";
    } else if (t === "javascriptreact") {
      s.fileLanguage = "javascript";
    }
    s.filePath = n;
    s.sourceCode = e;
    s.fileCode = r;
    if (i) {
      s.selectionRange = i;
    }
    return s;
  }
  static getSelectionRange(e) {
    if (!e) {
      return;
    }
    const t = e.selection;
    const n = t.start;
    const r = t.end;
    return {
      start: {
        line: n.line,
        character: n.character
      },
      end: {
        line: r.line,
        character: r.character
      }
    };
  }
};
class c {}
exports.ChatActionContext = c;