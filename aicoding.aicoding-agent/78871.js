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
exports.ShowChatTaskQuickPickCmdHandler = undefined;
const a = require("./51289.js");
const l = o(require("./89496.js"));
const c = require("./24106.js");
const u = require("./74389.js");
const d = require("./78262.js");
const _ = require("./72249.js");
const h = require("./95552.js");
const f = require("./12862.js");
const p = require("./77893.js");
const m = require("./5712.js");
const g = require("./10460.js");
class y {
  static initializeChatTaskCMD() {
    y.ChatTaskDescriptionMap.set(c.ChatTaskEnum.EXPLAIN_CODE, f.L10nUtils.t("common.action.cosy.explain.code"));
    y.ChatTaskDescriptionMap.set(c.ChatTaskEnum.GENERATE_TESTCASE, f.L10nUtils.t("common.action.cosy.generate.unit-tests"));
    y.ChatTaskDescriptionMap.set(c.ChatTaskEnum.OPTIMIZE_CODE, f.L10nUtils.t("common.action.cosy.optimize.code"));
    y.ChatTaskDescriptionMap.set(c.ChatTaskEnum.CODE_GENERATE_COMMENT, f.L10nUtils.t("common.action.cosy.generate.code-comments"));
  }
  executeCMD(...e) {
    let t = e[0];
    if (l.window.activeTextEditor && t.range) {
      (function (e, t) {
        let n = t.start;
        let r = t.end;
        if (!n || !r) {
          return;
        }
        let i = e.document.lineAt(n.line);
        let s = new l.Position(n.line, i.range.start.character);
        let o = e.document.lineAt(r.line);
        let a = new l.Position(r.line, o.range.end.character);
        e.selection = new l.Selection(s, a);
      })(l.window.activeTextEditor, t.range);
    }
    let n = (0, m.getSelectedText)(l.window.activeTextEditor);
    if (n === "" || n == null) {
      const e = f.L10nUtils.t("notification.no_selection");
      l.window.showInformationMessage(e);
      return;
    }
    let r = l.window.createQuickPick();
    r.title = f.L10nUtils.t("product.title");
    r.placeholder = f.L10nUtils.t("quick.pick.method.inline.codelens.placeholder");
    let i = [];
    y.ChatTaskDescriptionMap.forEach((e, t) => {
      i.push({
        label: e || ""
      });
    });
    r.items = i;
    r.onDidAccept(async (...e) => {
      let t = r.selectedItems;
      if (d.CosyUtils.isNullOrUndefined(t) || t.length === 0) {
        return;
      }
      let n;
      let i = t[0];
      y.ChatTaskDescriptionMap.forEach((e, t) => {
        if (e === i.label) {
          n = t;
        }
      });
      if (d.CosyUtils.isNotNullOrUndefined(n)) {
        await p.Global.showPanel((0, g.getDefaultActiveChatTab)());
        _.ChatTaskHandleDispatcher.dispatch(n, {
          triggerSource: h.TriggerSource.METHOD,
          type: n
        });
      }
      r.dispose();
    });
    r.onDidChangeSelection((...e) => {});
    r.onDidHide(function () {
      r.dispose();
    });
    r.show();
  }
  focusedCommand() {
    return a.Commands.SHOW_METHOD_INLINE_QUICK_PICK;
  }
}
exports.ShowChatTaskQuickPickCmdHandler = y;
y.ChatTaskDescriptionMap = new u.LinkedMap();