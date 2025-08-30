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
exports.reportNesAcceptCode = undefined;
const i = r(require("./71017.js"));
const s = require("./27116.js");
const o = require("./77893.js");
const a = require("./60863.js");
const l = require("./84210.js");
exports.reportNesAcceptCode = (e, t, n) => {
  const r = o.Global.extensionContext.workspaceState.get(s.Constants.TEXT_CHANGE_DETAILS) || [];
  r.push({
    acceptNewLineCount: e,
    acceptCharLength: t,
    totalNewLineCount: 0,
    totalCharLength: 0,
    nonLingmaPastedCharLength: 0,
    nonLingmaPastedNewLineCount: 0,
    acceptDeveloperNewLineCount: 0,
    acceptDeveloperCharLength: 0,
    acceptAssistantNewLineCount: 0,
    acceptAssistantCharLength: 0,
    acceptInlineEditNewLineCount: 0,
    acceptInlineEditCharLength: 0,
    language: (0, l.getLanguageByFileName)(i.default.basename(n.fileName)),
    source: "nes",
    uri: n.uri.fsPath,
    startTimestamp: Date.now(),
    endTimestamp: Date.now(),
    editorTypingCount: 0
  });
  o.Global.extensionContext.workspaceState.update(s.Constants.TEXT_CHANGE_DETAILS, r);
  new a.FileChangeEventSupporter().reportTextChangeEvent();
};