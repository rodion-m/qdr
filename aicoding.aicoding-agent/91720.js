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
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CosyMainPanel = undefined;
const a = o(require("./89496.js"));
const l = require("./89496.js");
const c = require("./26338.js");
const u = require("./14506.js");
const d = require("./77893.js");
const _ = require("./5712.js");
const h = require("./78262.js");
const f = require("./24106.js");
const p = require("./95552.js");
const m = require("./72249.js");
const g = require("./85490.js");
const y = require("./69434.js");
const b = require("./12862.js");
const w = require("./10460.js");
const T = require("./41809.js");
const E = require("./90586.js");
const M = require("./74369.js");
const v = require("./21363.js");
const S = {
  [l.ColorThemeKind.Light]: "light",
  [l.ColorThemeKind.Dark]: "dark",
  [l.ColorThemeKind.HighContrast]: "dark",
  [l.ColorThemeKind.HighContrastLight]: "light"
};
exports.CosyMainPanel = class {
  static async getWebviewContent(e, t, n) {
    const r = (0, c.getUri)(e, t, ["webview-ui", "build"]);
    const i = (0, u.getNonce)();
    const s = S[l.window.activeColorTheme.kind];
    const o = b.L10nUtils.lang;
    const h = d.Global.authStatus || {};
    const f = a.workspace.getConfiguration(v.Settings.CONFIG_KEY).get(v.SettingKey.NewAskModeUseTools);
    const p = await (0, _.getLocalMachineVariables)();
    const m = p?.platform || process.platform;
    const g = (0, w.getDedicatedEndpoint)();
    const C = a.workspace.getConfiguration("workbench").get("colorTheme");
    const L = await (0, M.getThemeConfiguration)(C);
    return `<!DOCTYPE html>\n        <html lang="en" xmlns="http://www.w3.org/1999/html">\n        <head>\n          <meta charset="utf-8">\n          <meta name="viewport" content="width=device-width,initial-scale=1,shrink-to-fit=no">\n          <meta name="theme-color" content="#000000">\n          <title>COSY</title>\n          <script>\n            window.COSY_GLOBAL = {\n                colorThemeName: '${C}',\n                activeColorTheme: '${s}',\n                themeConfiguration: ${JSON.stringify(L)},\n                authStatus: ${JSON.stringify(h)},\n                features: ${JSON.stringify(y.features)},\n                platform: '${m}',\n                assetsPath: '${r}',\n                session: ${JSON.stringify(n)},\n                isDev: 'false',\n                endpoint: '${g || ""}',\n                customExtension: ${JSON.stringify(d.Global.customExtension)},\n                models: ${JSON.stringify(d.Global.models)},\n                chatModes: ${JSON.stringify(d.Global.chatModes)},\n                selectedChatMode: ${JSON.stringify(d.Global.selectedChatMode)},\n                isOwnIDE: ${(0, T.isOwnIDE)()},\n                isLingmaIDE: ${(0, T.isLingmaIDE)()},\n                isQIDE: ${(0, T.isQIDE)()},\n                urlConfig: ${JSON.stringify((0, E.getUrlConfig)())},\n                l10nLang: '${o}',\n                workspaceFolders: ${JSON.stringify(a.workspace.workspaceFolders || [])},\n                askModeUseTools: '${f}',\n            };\n          <\/script>\n          <script>\n            window.COSY_GLOBAL.l10nContents = ${JSON.stringify(b.L10nUtils.contents)}\n          <\/script>\n          <script type="module">\n            import mermaid from '${r}/public/mermaid-11.0.0/mermaid.esm.min.mjs';\n            window.COSY_GLOBAL.mermaid = mermaid;\n          <\/script>\n          <style>\n            @font-face {\n              font-family: FontAwesome;\n              font-weight: normal;\n              font-style: normal;\n              src: url("${r}/public/fonts/fontawesome.woff2");\n            }\n            @font-face {\n              font-family: Mfizz;\n              src: url("${r}/public/fonts/mfixx.woff2");\n              font-weight: normal;\n              font-style: normal;\n            }\n            @font-face {\n              font-family: Devicons;\n              src: url("${r}/public/fonts/devopicons.woff2");\n              font-weight: normal;\n              font-style: normal;\n            }\n            @font-face {\n              font-family: file-icons;\n              src: url("${r}/public/fonts/file-icons.woff2");\n              font-weight: normal;\n              font-style: normal;\n            }\n            @font-face {\n              font-family: octicons;\n              src: url("${r}/public/fonts/octicons.woff2");\n              font-weight: normal;\n              font-style: normal;\n            }\n            .memories-item-detail-markdown code {\n              color: var(--vscode-disabledForeground);\n            }\n          </style>\n        </head>\n        <body>\n          <noscript>You need to enable JavaScript to run this app.</noscript>\n          <div id="root"></div>\n          <script nonce="${i}" src="${r}/static/js/main.js"><\/script>\n        </body>\n      </html>`;
  }
  static setWebviewMessageListener(e) {
    e.onDidReceiveMessage(e => {
      let t = e.requestId || h.CosyUtils.generateUUID();
      switch (e.type) {
        case f.ChatTaskEnum.DESCRIPTION_GENERATE_CODE:
        case f.ChatTaskEnum.GENERATE_TESTCASE:
        case f.ChatTaskEnum.EXPLAIN_CODE:
        case f.ChatTaskEnum.CODE_GENERATE_COMMENT:
        case f.ChatTaskEnum.OPTIMIZE_CODE:
        case f.ChatTaskEnum.RETRY_TASK:
        case f.ChatTaskEnum.CONTINUE_TASK:
        case f.ChatTaskEnum.REPLY_TASK:
        case f.ChatTaskEnum.FREE_INPUT:
        case f.ChatTaskEnum.TERMINAL_COMMAND_GENERATION:
        case f.ChatTaskEnum.CUSTOM_COMMAND:
          e.requestId = t;
          if (!e.triggerSource) {
            let t = e.text;
            if (e.chatContext?.features?.length > 0 && !e.chatContext?.text && e.text) {
              t = e.chatContext?.text;
            }
            d.Global.chatTaskCacheFeaturesText.set(e.type, t);
            e.triggerSource = p.TriggerSource.ASK_PANEL;
          }
          m.ChatTaskHandleDispatcher.dispatch(e.type, e);
          break;
        case f.ChatTaskEnum.RESUME_TASK:
          m.ChatTaskHandleDispatcher.dispatch(e.type, e.data);
          break;
        case f.ChatTaskEnum.OPEN_FILE:
          {
            let t = e.path;
            let n = a.Uri.file(t);
            a.workspace.openTextDocument(n).then(e => {
              a.window.showTextDocument(e);
            });
            break;
          }
        default:
          g.WebViewMessageHandler.handle(e.type, e);
      }
    });
  }
};