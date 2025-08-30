Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MasterModeSandboxStatusHandler = undefined;
const r = require("./41809.js");
exports.MasterModeSandboxStatusHandler = class {
  async handle(...e) {
    const t = e[0];
    (0, r.sendDataToOwnIde)({
      type: "masterMode:sandboxStatusSync",
      data: t
    });
  }
  interestedMessage() {
    return "task/sandbox/stage/sync";
  }
};