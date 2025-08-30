Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.judgeCanTrigger = function (e, t, n, c) {
  if (!l.Global.settings.cloudModel.enable) {
    return false;
  }
  if ((0, s.inExcludedFile)(e.document)) {
    return false;
  }
  if ((0, i.isDocumentTooLarge)(e.document)) {
    return false;
  }
  if (n.triggerKind !== r.InlineCompletionTriggerKind.Automatic) {
    return true;
  }
  if ((0, i.isDocumentTooShort)(e.document)) {
    return false;
  }
  if ((0, i.isMultiCursorInput)()) {
    return false;
  }
  if (n.selectedCompletionInfo) {
    if (!(0, a.getSettingsByKey)(o.SettingKey.CloudModelAutoTriggerDisplayRule)) {
      return false;
    }
    if ((0, i.isTriggerWithCodeSnippetPrefix)(e.candidateText)) {
      return false;
    }
    if (!(0, i.isCandidateMatchTriggerLinePrefix)(e.lineText, e.candidateText)) {
      return false;
    }
    if ((0, a.isStreamEnabled)()) {
      return l.Global.experimentalFeatures?.["stream.candidate.enable.v2"] === "true";
    }
  }
  return !!function (e, t) {
    try {
      if ((0, i.isTriggerAfterDeletion)(e) || (0, i.isTriggerAfterLastTriggerAccept)(e, t) || (0, i.isMiddleOfLineAndNotValid)(e) || (0, i.isTriggerAtSpecialChar)(e) || (0, i.isTriggerInWords)(e) || (0, i.isTriggerAfterContinueChars)(e, t) || (0, i.isTriggerAfterFunctionBlock)(e) || (0, i.isTriggerWithCodeSelection)(r.window.activeTextEditor)) {
        return false;
      }
    } catch (e) {}
    return true;
  }(e, t) && !c.causedByPasteEvent;
};
exports.judgeCanTriggerPreCompletion = function (e) {
  return !!l.Global.settings.cloudModel.enable && !(0, s.inExcludedFile)(e) && e.languageId !== "log" && !(0, i.isDocumentTooLarge)(e) && !(0, i.isMultiCursorInput)();
};
exports.shouldTriggerPreCompletion = function (e, t) {
  const n = e.lineAt(t.line).text;
  const r = t.character;
  if (r === n.length) {
    return true;
  }
  if (n.trim().length === 0) {
    return true;
  }
  const i = n.substring(0, r);
  const s = n.substring(r);
  if (i.endsWith("{") && s.startsWith("}")) {
    return true;
  }
  const o = n.match(/<[^>]+>([^<]*)<\/[^>]+>/);
  if (o) {
    const e = o[1];
    const t = n.indexOf(e);
    const i = t + e.length;
    if (r >= t && r <= i) {
      return true;
    }
  }
  return false;
};
const r = require("./89496.js");
const i = require("./80276.js");
const s = require("./49096.js");
const o = require("./21363.js");
const a = require("./5712.js");
const l = require("./77893.js");