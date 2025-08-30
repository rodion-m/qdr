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
exports.CosyHoverProvider = undefined;
const i = r(require("./89496.js"));
const s = require("./12862.js");
const o = require("./10460.js");
const a = require("./51289.js");
exports.CosyHoverProvider = class {
  provideHover(e, t, n) {
    if (!i.default.window.activeTextEditor) {
      return;
    }
    const r = i.default.languages.getDiagnostics().find(([t]) => t === e.uri);
    if (!r) {
      return;
    }
    const l = r[1].filter(e => {
      if (e.range.contains(t) && (e.severity === i.default.DiagnosticSeverity.Error || e.severity === i.default.DiagnosticSeverity.Warning)) {
        return true;
      }
    });
    if (!l.length) {
      return;
    }
    const c = e.getWordRangeAtPosition(t);
    if (!c) {
      return;
    }
    const u = (0, o.getExpandedRange)(c, e);
    const d = {
      errorMessageWithCodeLines: l.map(t => ({
        code: e.getText((0, o.getExpandedRange)(t.range, e)),
        lineNumber: t.range.start.line + 1,
        errorMessage: (0, o.getProblemMessageFromDiagnostic)(t)
      })),
      fileUri: e.uri,
      range: u
    };
    const _ = new i.default.MarkdownString(`<a href="command:${a.Commands.CMD_CODE_PROBLEM_SOLVE}?${encodeURIComponent(JSON.stringify(d))}">${s.L10nUtils.t("code.action.fix")}</a>`);
    _.supportHtml = true;
    _.isTrusted = true;
    return new i.default.Hover(_);
  }
};