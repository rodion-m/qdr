Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SettingKey = exports.Settings = undefined;
const r = require("./82244.js");
class i {
  constructor() {
    this.displayLanguage = "auto";
    this.aiResponseLanguage = "auto";
    this.allowStatistics = false;
    this.cloudModel = new r.CloudModelParam();
    this.completionEnable = true;
    this.autoTriggerDisplayRule = true;
    this.nesEnable = true;
    this.webToolsExecutionMode = "Ask every time";
    this.terminalRunMode = "askEveryTime";
    this.commandDenyList = "rm,mv,sudo,wget,curl,chown";
    this.commandAllowList = "";
    this.inlineMcpToolsInAgentMode = true;
    this.memories = true;
    this.inlineCommandsAboveMethod = false;
    this.useToolsInAskMode = true;
    this.questEnable = true;
    this.httpProxy = {
      proxyMode: "system",
      httpProxy: ""
    };
  }
}
var s;
exports.Settings = i;
i.CONFIG_KEY = "app";
(function (e) {
  e.DisplayLanguage = "configGeneralDisplayLanguage";
  e.PreferredLanguageForAIResponse = "configGeneralAiResponseLanguage";
  e.AllowStatistics = "configGeneralImprovementPlan";
  e.CloudModelAutoTriggerModelLevel = "configCompletionAutoTriggerLength";
  e.CloudModelAutoTriggerDisplayRule = "configCompletionAutoTriggerDisplay";
  e.NESEnable = "configCompletionEnableNES";
  e.CompletionEnable = "configCompletionEnableCompletion";
  e.WebToolsExecutionMode = "configChatWebToolsMode";
  e.TerminalRunMode = "configChatTerminalRunMode";
  e.NewCommandDenyList = "configChatCommandDenyList";
  e.NewCommandAllowList = "configChatCommandAllowlist";
  e.NewMcpToolsInAgentMode = "configChatAutoRunMcpTools";
  e.NewAskModeUseTools = "configChatAskModeUseTools";
  e.isEnableAutoMemory = "configChatAutoGenerateMemory";
  e.OtherInlineCommandsAboveMethod = "configChatMethodQuickOperation";
  e.QuestEnable = "configQuestEnable";
  e.HttpProxyMode = "configAdvancedProxyMode";
  e.HttpProxy = "configAdvancedProxyURL";
})(s || (exports.SettingKey = s = {}));