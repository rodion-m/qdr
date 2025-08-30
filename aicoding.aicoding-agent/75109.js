Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MasterModeSandboxLogHandler = undefined;
const r = require("./41809.js");
exports.MasterModeSandboxLogHandler = class {
  async handle(...e) {
    const t = e[0];
    (0, r.sendDataToOwnIde)({
      type: "masterMode:sandboxLogSync",
      data: t
    });
  }
  interestedMessage() {
    return "task/sandbox/log/sync";
  }
};