var r;
var i = this && this.__createBinding || (Object.create ? function (e, t, n, r = n) {
  var i = Object.getOwnPropertyDescriptor(t, n);
  if (!i || !!("get" in i ? !t.__esModule : i.writable || i.configurable)) {
    i = {
      enumerable: true,
      get: function () {
        return t[n];
      }
    };
  }
  Object.defineProperty(e, r, i);
} : function (e, t, n, r = n) {
  e[r] = t[n];
});
var s = this && this.__setModuleDefault || (Object.create ? function (e, t) {
  Object.defineProperty(e, "default", {
    enumerable: true,
    value: t
  });
} : function (e, t) {
  e.default = t;
});
var o = this && this.__importStar || (r = function (e) {
  r = Object.getOwnPropertyNames || function (e) {
    var t = [];
    for (var n in e) {
      if (Object.prototype.hasOwnProperty.call(e, n)) {
        t[t.length] = n;
      }
    }
    return t;
  };
  return r(e);
}, function (e) {
  if (e && e.__esModule) {
    return e;
  }
  var t = {};
  if (e != null) {
    for (var n = r(e), o = 0; o < n.length; o++) {
      if (n[o] !== "default") {
        i(t, e, n[o]);
      }
    }
  }
  s(t, e);
  return t;
});
var a = this && this.__importDefault || function (e) {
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
exports.AI_EXTENSION_NAME = undefined;
exports.getCurrentWorkspaceFolder = function () {
  let e = l.workspace.workspaceFolders;
  if (e && e.length > 0) {
    return e;
  } else {
    return [M()];
  }
};
exports.getWorkspaceFoldersCount = function () {
  return l.workspace.workspaceFolders?.length?.toString() || "0";
};
exports.getActiveDocumentLanguage = function () {
  return l.window.activeTextEditor?.document.languageId || "";
};
exports.getFileText = function (e) {
  return e && e.document.getText() || "";
};
exports.getSelectedText = function (e) {
  if (e === undefined) {
    return "";
  }
  let t = e?.selection;
  if (t !== undefined) {
    if (t.start.isEqual(t.end)) {
      return "";
    }
    let n = t.end.line;
    if (t.active.isEqual(t.end) && t.active.character === 0) {
      n--;
    }
    let r = new c.Position(t.start.line, 0);
    let i = e.document.lineAt(n).range.end.character;
    let s = new c.Position(n, i);
    return e?.document.getText(new l.Range(r, s)) || "";
  }
  return "";
};
exports.getLanguageId = function (e) {
  if (e === undefined) {
    return "";
  } else {
    return e?.document.languageId || "";
  }
};
exports.getPreferredLanguage = v;
exports.getFilePath = function (e) {
  if (e === undefined) {
    return "";
  } else {
    return e?.document.uri.fsPath || "";
  }
};
exports.getWorkspaceFolder = function () {
  let e = l.workspace.workspaceFolders;
  if (e && e.length > 0) {
    return e[0].uri;
  }
};
exports.bindSettingsToGlobal = function () {
  let e = l.workspace.getConfiguration("app");
  let t = e.get(u.SettingKey.OtherInlineCommandsAboveMethod);
  if (t !== undefined) {
    d.Global.settings.inlineCommandsAboveMethod = t;
  }
  const n = e.get(u.SettingKey.HttpProxyMode);
  const r = e.get(u.SettingKey.HttpProxy);
  if (n) {
    d.Global.settings.httpProxy.proxyMode = n;
  }
  if (r) {
    d.Global.settings.httpProxy.httpProxy = r;
  }
  const i = e.get(u.SettingKey.NESEnable);
  d.Global.settings.nesEnable = i || false;
  const s = e.get(u.SettingKey.NewAskModeUseTools);
  d.Global.settings.useToolsInAskMode = s ?? true;
  const o = e.get(u.SettingKey.CompletionEnable);
  d.Global.settings.completionEnable = o ?? true;
  let a = e.get(u.SettingKey.CompletionEnable);
  if (a !== undefined) {
    d.Global.settings.cloudModel.enable = a;
  }
  const c = e.get(u.SettingKey.CloudModelAutoTriggerModelLevel);
  if (c) {
    d.Global.settings.cloudModel.autoTrigger.generateLength = c;
  }
  const _ = e.get(u.SettingKey.WebToolsExecutionMode);
  if (_) {
    d.Global.settings.webToolsExecutionMode = _;
  }
};
exports.getSettingsByKey = function (e) {
  if (e) {
    return l.workspace.getConfiguration("Qoder").get(e);
  }
};
exports.fetchGlobalConfigSettings = async function e() {
  try {
    S += 1;
    if (d.Global.languageClient && d.Global.languageClient.isWsOpen()) {
      const e = await d.Global.languageClient.getConfigGlobal();
      if (l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.HttpProxyMode) !== e.proxyMode) {
        l.workspace.getConfiguration(u.Settings.CONFIG_KEY).update(u.SettingKey.HttpProxyMode, e.proxyMode, l.ConfigurationTarget.Global);
      }
      if (l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.HttpProxy) !== e.httpProxy) {
        l.workspace.getConfiguration(u.Settings.CONFIG_KEY).update(u.SettingKey.HttpProxy, e.httpProxy, l.ConfigurationTarget.Global);
      }
      if (l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.TerminalRunMode) !== e.terminalRunMode) {
        l.workspace.getConfiguration(u.Settings.CONFIG_KEY).update(u.SettingKey.TerminalRunMode, e.terminalRunMode, l.ConfigurationTarget.Global);
      }
      if (l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.NewCommandAllowList) !== e.commandAllowList) {
        l.workspace.getConfiguration(u.Settings.CONFIG_KEY).update(u.SettingKey.NewCommandAllowList, e.commandAllowList, l.ConfigurationTarget.Global);
      }
      if (l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.NewCommandDenyList) !== e.commandDenyList) {
        if (l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.NewCommandDenyList) === undefined && e.commandDenyList === undefined) {
          l.workspace.getConfiguration(u.Settings.CONFIG_KEY).update(u.SettingKey.NewCommandDenyList, "rm,mv,sudo,wget,curl,chown", l.ConfigurationTarget.Global);
        } else {
          l.workspace.getConfiguration(u.Settings.CONFIG_KEY).update(u.SettingKey.NewCommandDenyList, e.commandDenyList, l.ConfigurationTarget.Global);
        }
      }
      if (l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.NewMcpToolsInAgentMode) !== (e.mcpAutoRun === "enable")) {
        l.workspace.getConfiguration(u.Settings.CONFIG_KEY).update(u.SettingKey.NewMcpToolsInAgentMode, e.mcpAutoRun === "enable", l.ConfigurationTarget.Global);
      }
      if (l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.NewAskModeUseTools) !== (e.askModeUseTools === "true")) {
        l.workspace.getConfiguration(u.Settings.CONFIG_KEY).update(u.SettingKey.NewAskModeUseTools, e.askModeUseTools === "true", l.ConfigurationTarget.Global);
      }
      if (l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.WebToolsExecutionMode) !== T[e.webToolsExecutionMode]) {
        l.workspace.getConfiguration(u.Settings.CONFIG_KEY).update(u.SettingKey.WebToolsExecutionMode, T[e.webToolsExecutionMode], l.ConfigurationTarget.Global);
      }
      if (l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.QuestEnable) !== (e.questModeEnable === "enable")) {
        l.workspace.getConfiguration(u.Settings.CONFIG_KEY).update(u.SettingKey.QuestEnable, e.questModeEnable === "enable", l.ConfigurationTarget.Global);
      }
    } else if (S < 20) {
      setTimeout(() => {
        e();
      }, 2000);
    }
  } catch (e) {
    _.CosyLogger.warn("fetchGlobalConfigSettings failed. ", e);
  }
};
exports.putGlobalConfigSettings = async function e() {
  try {
    const t = l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.HttpProxyMode);
    const n = l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.HttpProxy);
    const r = l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.TerminalRunMode);
    const i = l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.NewCommandAllowList);
    const s = l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.NewCommandDenyList) ?? "rm,mv,sudo,wget,curl,chown";
    const o = l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.NewMcpToolsInAgentMode);
    const a = l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.WebToolsExecutionMode);
    const c = l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.NewAskModeUseTools);
    const _ = l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.QuestEnable) ?? true;
    const h = v(u.SettingKey.PreferredLanguageForAIResponse);
    const f = l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(u.SettingKey.isEnableAutoMemory);
    C += 1;
    if (d.Global.languageClient) {
      await d.Global.languageClient.updateConfigGlobal({
        proxyMode: t,
        httpProxy: n,
        terminalRunMode: r,
        commandAllowList: i,
        commandDenyList: s,
        mcpAutoRun: o ? "enable" : "disable",
        webToolsExecutionMode: E[a],
        askModeUseTools: typeof c == "boolean" ? `${c}` : "true",
        questModeEnable: _ ? "enable" : "disable",
        preferredLanguage: h,
        isEnableAutoMemory: !!f
      });
    } else if (C < 20) {
      setTimeout(() => {
        e();
      }, 2000);
    }
  } catch (e) {
    _.CosyLogger.warn("putGlobalConfigSettingsSetTimeoutCnt failed. ", e);
  }
};
exports.fetchEndpointSetting = async function e() {
  try {
    L += 1;
    if (!d.Global.languageClient || !d.Global.languageClient.isWsOpen()) {
      if (L < 20) {
        setTimeout(() => {
          e();
        }, 2000);
      }
    }
  } catch (e) {
    _.CosyLogger.warn("fetchEndpointSettings failed. ", e);
  }
};
exports.putEndpointUrlSetting = async function e() {
  const t = (0, b.getDedicatedEndpoint)();
  P += 1;
  if (d.Global.languageClient) {
    return await d.Global.languageClient.updateConfigEndPointURL({
      endpoint: t
    });
  }
  if (P < 10) {
    setTimeout(() => {
      e();
    }, 2000);
  }
};
exports.updateArgvFileWithProposedApi = function () {
  let e = f.default.homedir() + "/.vscode/argv.json";
  let n = h.default.readFileSync(e, "utf-8");
  try {
    if (n.includes("//")) {
      n = n.replace(/^\s*\/\/\s*.+$/gm, "");
    }
    let r = JSON.parse(n);
    let i = r["enable-proposed-api"];
    if (!i || i.length <= 0 || !i.includes(exports.AI_EXTENSION_NAME)) {
      i ||= [];
      i.push(exports.AI_EXTENSION_NAME);
      r["enable-proposed-api"] = i;
      let n = JSON.stringify(r, null, 4);
      h.default.writeFileSync(e, n);
      return true;
    }
  } catch (e) {
    _.CosyLogger.warn("update proposed api file failed. ", e);
  }
  return false;
};
exports.checkIdeUpdate = function () {
  if (d.Global.extensionContext) {
    let e = d.Global.extensionContext.extension.packageJSON;
    if (e) {
      let t = (0, m.getExtensionVersion)(e);
      if (d.Global.languageClient && d.Global.languageClient.isWsOpen()) {
        let e = new p.UpdateParams();
        e.ideType = "vscode";
        e.pluginVersion = t;
        d.Global.languageClient.ideUpdate(e);
        return true;
      }
    }
  }
  return false;
};
exports.detectRunModel = function () {
  let e = l.env.remoteName;
  if (e && e === "ssh-remote") {
    d.Global.runMode = g.VscodeRunMode.REMOTE;
  } else {
    const e = process.env.WSL_DISTRO_NAME;
    if (e && e !== "") {
      d.Global.runMode = g.VscodeRunMode.REMOTE;
      _.CosyLogger.info("Qoder running in windows wsl. distName=" + e);
      return;
    }
    const t = process.env.REMOTE_CONTAINERS;
    if (t && t !== "") {
      d.Global.runMode = g.VscodeRunMode.REMOTE;
      _.CosyLogger.info("Qoder running in windows dev containers.");
      return;
    }
    d.Global.runMode = g.VscodeRunMode.LOCAL;
  }
};
exports.createFileUri = function (e) {
  return l.Uri.file(e);
};
exports.initLocalMachineVariables = function (e) {
  let t = {
    platform: process.platform
  };
  e.store(y.Constants.SECRET_LOCAL_MACHINE_VARIABLES, JSON.stringify(t));
};
exports.getLocalMachineVariables = async function () {
  try {
    if (d.Global.secretStorage) {
      let e = await d.Global.secretStorage.get(y.Constants.SECRET_LOCAL_MACHINE_VARIABLES);
      if (e) {
        return JSON.parse(e);
      }
    }
  } catch (e) {
    _.CosyLogger.warn("Qoder secretStorage.get error", e);
  }
};
exports.isVSCodeVersionGreaterThanOrEqual = function (e, t) {
  const n = e.split("-")[0].split("+")[0];
  const r = t.split("-")[0].split("+")[0];
  const i = n.split(".").map(Number);
  const s = r.split(".").map(Number);
  for (let e = 0; e < i.length; ++e) {
    if (s.length < e + 1 || i[e] > s[e]) {
      return true;
    }
    if (i[e] < s[e]) {
      return false;
    }
  }
  return i.length >= s.length;
};
exports.isStreamEnabled = function () {
  return false;
};
const l = o(require("./89496.js"));
const c = require("./89496.js");
const u = require("./21363.js");
const d = require("./77893.js");
const _ = require("./7137.js");
const h = a(require("./57147.js"));
const f = a(require("./22037.js"));
const p = require("./35208.js");
const m = require("./14499.js");
const g = require("./90297.js");
const y = require("./27116.js");
const b = require("./10460.js");
const w = require("./12862.js");
const T = {
  enabledAutoExecute: "Auto-execute",
  enabledAskEveryTime: "Ask every time",
  disabled: "Disabled"
};
const E = {
  "Auto-execute": "enabledAutoExecute",
  "Ask every time": "enabledAskEveryTime",
  Disabled: "disabled"
};
function M() {
  return {
    index: 0,
    uri: l.window.activeTextEditor?.document.uri || "unknown",
    name: "Untitled"
  };
}
function v(e) {
  let t = l.workspace.getConfiguration(u.Settings.CONFIG_KEY).get(e);
  if (t !== "系统默认" && t !== "System Default" && t !== "auto" && t) {
    if (t === "zh-cn") {
      t = "简体中文";
    } else if (t === "en-us") {
      t = "English";
    } else if (t === "ja") {
      t = "日本語";
    } else if (t === "ko") {
      t = "한국어";
    } else if (t === "fr") {
      t = "Français";
    } else if (t === "de") {
      t = "Deutsch";
    } else if (t === "es") {
      t = "Español";
    } else if (t === "pt") {
      t = "Português";
    }
  } else {
    t = l.env.language?.toLocaleLowerCase().startsWith("zh") ? "简体中文" : "English";
  }
  if (!(t in w.PreferredLanguageChar)) {
    throw new Error(`Unsupported language character: ${t}`);
  }
  return w.PreferredLanguageChar[t];
}
let S = 0;
let C = 0;
let L = 0;
let P = 0;
exports.AI_EXTENSION_NAME = "aicoding.aicoding-agent";