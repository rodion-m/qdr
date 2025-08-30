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
exports.features = undefined;
exports.getFeature = function (e) {
  if (exports.features?.[e]) {
    return exports.features[e];
  }
};
const i = r(require("./71017.js"));
const s = r(require("./57147.js"));
const o = i.default.join(__dirname, "env/env.json");
const a = s.default.readFileSync(o, "utf8");
exports.features = JSON.parse(a);