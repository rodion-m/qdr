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
exports.createPrivacyPolicyFile = function () {
  let e = l();
  let t = {
    timestamp: Date.now()
  };
  try {
    let n = a.default.join(o.CosyConfig.getCosyDataPath(), "cache");
    if (!i.default.existsSync(n)) {
      i.default.mkdirSync(n, {
        recursive: true
      });
    }
    i.default.writeFileSync(e, JSON.stringify(t), "utf-8");
    return true;
  } catch (t) {
    s.CosyLogger.warn("fail to create privacy policy file:" + e + " cause by " + t.message);
    return false;
  }
};
exports.isPrivacyConfirmed = function () {
  let e = l();
  return i.default.existsSync(e);
};
const i = r(require("./57147.js"));
const s = require("./7137.js");
const o = require("./6474.js");
const a = r(require("./71017.js"));
function l() {
  return a.default.join(o.CosyConfig.getCosyDataPath(), "cache", "policy");
}