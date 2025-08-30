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
exports.CosyPasteProvider = undefined;
const i = r(require("./71017.js"));
const s = require("./84210.js");
const o = require("./78262.js");
const a = require("./77893.js");
const l = require("./82763.js");
exports.CosyPasteProvider = class {
  async prepareDocumentPaste(e, t) {
    const n = e.getText(t[0]);
    const r = {
      filePath: e.uri.fsPath,
      fileName: i.default.basename(e.uri.fsPath),
      fileType: (0, s.getLanguageByFileName)(i.default.basename(e.uri.fsPath)),
      isUntitled: e.isUntitled
    };
    const c = JSON.parse(JSON.stringify(t[0]));
    if (c[0].line !== c[1].line) {
      const e = {
        currentFile: r,
        selectedCode: {
          text: n,
          range: {
            start: c[0],
            end: c[1]
          }
        },
        uuid: o.CosyUtils.generateUUID()
      };
      a.Global.postMessageToWebView(l.WebViewMessageTypes.MSG_TYPE_DOCUMENT_PASTE_EDIT, {
        editorSelection: e
      });
    }
  }
};