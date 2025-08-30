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
exports.JavascriptMethodLocaterV2 = undefined;
const i = r(require("./15725.js"));
class s extends i.default {
  static getMethodPositions(e) {
    return i.default.getMethodPositions(e, "\n        [\n          (function_declaration)\n          (method_definition)\n          ((declaration \n            (variable_declarator\n                name: (identifier) \n                value: (arrow_function)\n              )))\n          ((declaration \n            (variable_declarator\n                name: (identifier) \n                value: (function_expression)\n              )))\n          (field_definition\n            value: (arrow_function)\n          )\n        ] @methods\n        ", ["comment"]);
  }
}
exports.JavascriptMethodLocaterV2 = s;