Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DescriptionGenerateCodeBuilder = undefined;
const r = require("./24106.js");
const i = require("./87399.js");
class s extends i.BaseChatContextDtoBuilder {
  buildWith(e) {
    return {
      ...e,
      language: e.fileLanguage,
      description: e.sourceCode
    };
  }
  getChatTaskEnum() {
    return r.ChatTaskEnum.DESCRIPTION_GENERATE_CODE;
  }
  needCheckCode() {
    return false;
  }
}
exports.DescriptionGenerateCodeBuilder = s;