Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RefreshModelsHandler = undefined;
const r = require("./77893.js");
const i = require("./7137.js");
exports.RefreshModelsHandler = class {
  async handle(...e) {
    const t = e[0];
    r.Global.updateModels(t);
    i.CosyLogger.trace(`modelItems-RefreshModels ${JSON.stringify(t)}`);
  }
  interestedMessage() {
    return "config/refreshModels";
  }
};