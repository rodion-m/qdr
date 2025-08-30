Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TextRelatedChatTaskHandler = undefined;
const r = require("./48147.js");
const i = require("./68636.js");
class s extends r.BaseNewChatTaskHandler {
  constructor(e) {
    super();
    this.chatTask = e;
  }
  buildChatContext(e, t) {
    return new i.DescriptionGenerateCodeBuilder().buildWith(t);
  }
  relatedChatTask() {
    return this.chatTask;
  }
}
exports.TextRelatedChatTaskHandler = s;