Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MainPanelReactViewProvider = undefined;
const r = require("./77893.js");
const i = require("./91720.js");
const s = require("./7137.js");
const o = require("./82763.js");
class a {
  constructor(e) {
    this._extensionUri = e;
  }
  async resolveWebviewView(e, t, n) {
    this._view = e;
    r.Global.mainCosyView = e;
    e.webview.options = {
      enableScripts: true,
      localResourceRoots: [this._extensionUri]
    };
    s.CosyLogger.trace("cosy webview view start resolved.");
    e.webview.html = await i.CosyMainPanel.getWebviewContent(e.webview, this._extensionUri);
    e.onDidChangeVisibility(() => {
      s.CosyLogger.trace("webviewView.visible changed. current visibility: " + e.visible);
      r.Global.cosyPanelActivated ||= true;
      if (e.visible) {
        r.Global.postMessageToWebView(o.WebViewMessageTypes.MSG_TYPE_WEBVIEW_FOCUS_INPUT, {
          type: o.WebViewMessageTypes.MSG_TYPE_WEBVIEW_FOCUS_INPUT
        });
      }
      r.Global.mainCosyViewIsShow = e.visible;
      r.Global.postMessageToWebView(o.WebViewMessageTypes.MSG_TYPE_WEBVIEW_VISIBILITY_CHANGE, {
        visibility: e.visible
      });
    });
    s.CosyLogger.trace("cosy webview view resolve finished.");
    i.CosyMainPanel.setWebviewMessageListener(e.webview);
  }
  show() {
    this._view?.show(true);
  }
}
exports.MainPanelReactViewProvider = a;
a.LingmaViewId = "Qoder.Chat";