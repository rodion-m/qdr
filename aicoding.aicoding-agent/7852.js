Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CosyCompletionProvider = undefined;
const r = require("./89496.js");
const i = require("./77893.js");
const s = require("./86564.js");
const o = require("./78262.js");
const a = require("./7137.js");
const l = require("./27116.js");
const c = require("./51289.js");
var u = o.CosyUtils.generateUUID;
const d = require("./54141.js");
const _ = require("./84210.js");
let h = null;
exports.CosyCompletionProvider = class {
  async provideCompletionItems(e, t, n, f) {
    let p = u();
    if ((await async function (e) {
      h = e;
      await new Promise(e => setTimeout(e, l.Constants.COMPLETION_DELAY_TIME));
      if (h !== e) {
        return -1;
      } else {
        return 0;
      }
    }(p)) < 0) {
      return [];
    }
    if (!(await async function () {
      return i.Global.settings.completionEnable ?? true;
    }())) {
      return [];
    }
    let m = e.getText();
    let g = new r.Position(t.line, t.character);
    let y = {
      uri: (0, _.getDocumentUriForCompletionParams)(e)
    };
    let b = new s.CompletionParams(m, y, g);
    b.setUseLocalModel(true);
    b.setUseRemoteModel(false);
    let w = new d.LocalModelParams();
    w.inferenceMode = "local";
    w.maxCandidateNum = 10;
    b.localModelParams = w;
    b.setPosition(new r.Position(t.line, t.character));
    b.setRequestId(o.CosyUtils.generateUUID());
    let T = await i.Global.languageClient.completion(b);
    if (!T || !T.items || T.items.length <= 0) {
      return [];
    }
    let E = [];
    for (let n of T.items) {
      let i = n.insertText;
      if (typeof i != "string") {
        i = n.insertText.value || "";
      }
      n.insertText = new r.SnippetString(i);
      n.textEdit = undefined;
      n.documentation = undefined;
      n.detail = undefined;
      n.label = {
        label: n.label,
        description: "Qoder"
      };
      n.kind = r.CompletionItemKind.Event;
      n.command = {
        command: c.Commands.COSY_ON_LOACLMODEL_COMPLETIONITEM_SELECTED,
        title: "On Local Model Completion Item Selection",
        arguments: [n.insertText?.value || "", t.line, e]
      };
      E.push(n);
    }
    let M = T.items === undefined ? [] : T.items.map(e => e.insertText?.value || "");
    a.CosyLogger.trace(`provide completion items. positionAt=${t.line}, ${t.character}, items=${M.map(e => `'${e}'`).join(", ")}`);
    return E;
  }
};