Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TIMEOUT_ANSWER_COMPLETE = exports.TIMEOUT_ANSWER_FIRST_TOKEN = undefined;
exports.waitFnTime = async function (e) {
  return new Promise(t => {
    setTimeout(t, e);
  });
};
const r = require("./69434.js");
exports.TIMEOUT_ANSWER_FIRST_TOKEN = (0, r.getFeature)("timeoutAnswerFirstToken");
exports.TIMEOUT_ANSWER_COMPLETE = (0, r.getFeature)("timeoutAnswerComplete");