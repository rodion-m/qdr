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
exports.OpenSettingsCmdHandler = undefined;
const i = require("./5712.js");
const s = r(require("./89496.js"));
exports.OpenSettingsCmdHandler = class {
  executeCMD(...e) {
    s.default.commands.executeCommand("workbench.action.openSettings", {
      query: `@ext:${i.AI_EXTENSION_NAME}`
    });
  }
};