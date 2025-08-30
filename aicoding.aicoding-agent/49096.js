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
exports.inExcludedFile = function (e) {
  if (e.uri.scheme === "vscode-scm") {
    return true;
  }
  const t = e.uri.fsPath;
  const n = i.default.basename(t)?.toLocaleLowerCase();
  if (!e.isUntitled) {
    if (n) {
      if (n !== "makefile") {
        n.includes("dockerfile");
      }
    }
  }
  return false;
};
const i = r(require("./71017.js"));