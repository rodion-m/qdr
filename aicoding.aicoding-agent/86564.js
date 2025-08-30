var n;
var r;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.InlineEditTriggerType = exports.NextEditAction = exports.CompletionParams = undefined;
exports.CompletionParams = class {
  constructor(e, t, n) {
    this.forceTrigger = false;
    this.withPrevToken = true;
    this.textDocument = t;
    this.position = n;
    this.fileContent = e;
  }
  setUseLocalModel(e) {
    this.useLocalModel = e;
  }
  setUseRemoteModel(e) {
    this.useRemoteModel = e;
  }
  setPosition(e) {
    this.position = e;
  }
  setRequestId(e) {
    this.requestId = e;
  }
};
(function (e) {
  e.NextEditLocation = "next_edit_location";
  e.RewriteCode = "rewrite_code";
  e.NextEdit = "next_edit";
  e.TriggerEdit = "trigger_edit";
})(n || (exports.NextEditAction = n = {}));
(function (e) {
  e.CURSOR = "cursor_change";
  e.TYPING = "typing";
  e.ACCEPT_EDIT = "accept_edit";
  e.AUTO_EDIT = "auto_edit";
})(r || (exports.InlineEditTriggerType = r = {}));