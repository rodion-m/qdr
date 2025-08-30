Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatTaskCacheFeaturesText = undefined;
const r = require("./77893.js");
const i = require("./24106.js");
exports.ChatTaskCacheFeaturesText = class {
  constructor() {
    this.featuresTextMap = new Map();
    this.chatTaskFeatures = [i.ChatTaskEnum.GENERATE_TESTCASE, i.ChatTaskEnum.EXPLAIN_CODE, i.ChatTaskEnum.OPTIMIZE_CODE, i.ChatTaskEnum.CODE_GENERATE_COMMENT];
  }
  createKey(e) {
    if (this.chatTaskFeatures.includes(e)) {
      return `${r.Global.authStatus?.id ?? ""}_${e}`;
    } else {
      return "";
    }
  }
  set(e, t) {
    let n = this.createKey(e);
    return n && this.featuresTextMap.set(n, t);
  }
  get(e) {
    let t = this.createKey(e);
    return t && this.featuresTextMap.get(t);
  }
};