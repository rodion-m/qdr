Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ExtensionRegisterHandler = undefined;
const r = require("./77893.js");
exports.ExtensionRegisterHandler = class {
  async handle(...e) {
    const t = e[0];
    r.Global.updateCustomExtension(t);
  }
  interestedMessage() {
    return "extension/register";
  }
};