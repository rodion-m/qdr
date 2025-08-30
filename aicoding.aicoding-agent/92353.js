Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CodeChangeApplyFinishHandler = undefined;
const r = require("./89496.js");
exports.CodeChangeApplyFinishHandler = class {
  async handle(...e) {
    const t = e[0];
    if (!t) {
      return;
    }
    const {
      applyCode: n,
      filePath: i
    } = t;
    r.commands.executeCommand("workbench.action.inlineDiffPreview", i, n);
  }
  interestedMessage() {
    return "chat/codeChange/apply/finish";
  }
};