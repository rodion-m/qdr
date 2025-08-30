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
exports.PHPMethodLocater = undefined;
const i = r(require("./15725.js"));
class s extends i.default {
  static getMethodPositions(e) {
    return i.default.getMethodPositions(e, "\n      [\n        (method_declaration)\n        (function_definition)\n      ] @methods\n      ", ["comment"]);
  }
}
exports.PHPMethodLocater = s;