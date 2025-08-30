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
exports.ProblemTool = undefined;
const a = o(require("./89496.js"));
const l = require("./10460.js");
const c = require("./7137.js");
exports.ProblemTool = class {
  constructor() {
    this.disposables = [];
  }
  async getProblems(e) {
    if (e?.file_paths?.length) {
      const t = [];
      await Promise.all(e.file_paths.map(async e => {
        const n = await this.getFileProblems(a.Uri.file(e));
        t.push(...n);
      }));
      return t;
    }
    return await this.getAllProblems();
  }
  async getAllProblems() {
    const e = [];
    const t = a.languages.getDiagnostics();
    for (const [n, r] of t) {
      const t = await this.buildProblemsFromDiagnostics(n, r);
      e.push(...t);
    }
    return e;
  }
  async getFileProblems(e) {
    const t = a.languages.getDiagnostics(e);
    return await this.buildProblemsFromDiagnostics(e, t);
  }
  async buildProblemsFromDiagnostics(e, t) {
    const n = [];
    try {
      const r = await a.workspace.openTextDocument(e);
      t.filter(e => e.severity === a.DiagnosticSeverity.Error).forEach(t => {
        const i = (0, l.getExpandedRange)(t.range, r);
        n.push({
          severity: t.severity === a.DiagnosticSeverity.Error ? "Error" : "Warning",
          message: (0, l.getProblemMessageFromDiagnostic)(t),
          range: {
            start: {
              line: i.start.line,
              character: i.start.character
            },
            end: {
              line: i.end.line,
              character: i.end.character
            }
          },
          sourceCode: r.getText(i),
          filePath: e.fsPath
        });
      });
    } catch (e) {
      c.CosyLogger.error("Qoder get problem error: " + e?.message);
    }
    return n;
  }
  dispose() {
    for (const e of [...this.disposables]) {
      e.dispose();
    }
    this.disposables = [];
  }
};