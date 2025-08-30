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
exports.KotlinMethodLocater = undefined;
const i = r(require("./15725.js"));
class s extends i.default {
  static getMethodPositions(e) {
    return i.default.getMethodPositions(e, "\n      [\n        (function_declaration)\n      ] @methods\n      ", ["line_comment", "multiline_comment"]);
  }
}
exports.KotlinMethodLocater = s;