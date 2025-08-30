Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getTaskTitleByType = function (e) {
  switch (e) {
    case r.ChatTaskEnum.GENERATE_TESTCASE:
      return i.L10nUtils.t("common.action.cosy.generate.unit-tests");
    case r.ChatTaskEnum.CODE_GENERATE_COMMENT:
      return i.L10nUtils.t("common.action.cosy.generate.code-comments");
    case r.ChatTaskEnum.EXPLAIN_CODE:
      return i.L10nUtils.t("common.action.cosy.explain.code");
    case r.ChatTaskEnum.OPTIMIZE_CODE:
      return i.L10nUtils.t("common.action.cosy.optimize.code");
    case r.ChatTaskEnum.CODE_PROBLEM_SOLVE:
      return i.L10nUtils.t("code.action.fix");
    case r.ChatTaskEnum.TERMINAL_EXPLAIN:
      return i.L10nUtils.t("code.action.terminal.explain");
    case r.ChatTaskEnum.DESCRIPTION_GENERATE_CODE:
      return i.L10nUtils.t("common.action.cosy.generate.code-withDescription");
    case r.ChatTaskEnum.RETRY_TASK:
      return i.L10nUtils.t("common.action.cosy.retry");
    case r.ChatTaskEnum.CONTINUE_TASK:
      return i.L10nUtils.t("common.action.cosy.continue");
  }
};
const r = require("./24106.js");
const i = require("./12862.js");