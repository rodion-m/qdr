Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ExperimentalFeaturesHandler = undefined;
const r = require("./77893.js");
const i = require("./68376.js");
const s = require("./7137.js");
exports.ExperimentalFeaturesHandler = class {
  handle(e) {
    r.Global.experimentalFeatures = e?.features;
    s.CosyLogger.debug(`Cosy exprimental features: ${JSON.stringify(r.Global.experimentalFeatures)}`);
    (0, i.registerInlineCompletionItemProvider)(r.Global.extensionContext);
    if (r.Global.experimentalFeatures?.["chat.default.mode"]) {
      r.Global.updateDefaultSelectedChatMode(r.Global.experimentalFeatures["chat.default.mode"]);
    }
  }
  interestedMessage() {
    return "textDocument/publishExperimental";
  }
};