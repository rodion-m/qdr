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
exports.CosyCodeActionProvider = undefined;
const i = r(require("./89496.js"));
const s = require("./12862.js");
const o = require("./10460.js");
const a = require("./51289.js");
exports.CosyCodeActionProvider = class {
  async provideCodeActions(e, t, n) {
    const r = n.diagnostics.filter(e => e.severity === i.default.DiagnosticSeverity.Error || e.severity === i.default.DiagnosticSeverity.Warning);
    if (r.length === 0) {
      return [];
    }
    const s = (0, o.getExpandedRange)(t, e);
    return [await this.createCommandCodeAction(e, r, s)];
  }
  async createCommandCodeAction(e, t, n) {
    const r = new i.default.CodeAction(s.L10nUtils.t("code.action.fix"), i.default.CodeActionKind.QuickFix);
    r.command = {
      command: a.Commands.CMD_CODE_PROBLEM_SOLVE,
      arguments: [{
        errorMessageWithCodeLines: t.map(t => ({
          code: e.getText((0, o.getExpandedRange)(t.range, e)),
          lineNumber: t.range.start.line + 1,
          errorMessage: (0, o.getProblemMessageFromDiagnostic)(t)
        })),
        fileCode: e.getText(),
        range: n
      }],
      title: s.L10nUtils.t("code.action.fix")
    };
    r.diagnostics = t;
    return r;
  }
};