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
exports.CosyCodelensProvider = undefined;
const a = o(require("./89496.js"));
const l = require("./51289.js");
var c = require("./78262.js").CosyUtils.generateUUID;
const u = require("./48105.js");
const d = require("./77893.js");
const _ = require("./41809.js");
exports.CosyCodelensProvider = class {
  constructor() {
    this.codeLenses = [];
    this._onDidChangeCodeLenses = new a.EventEmitter();
    this.onDidChangeCodeLenses = this._onDidChangeCodeLenses.event;
    this.regex = /(.+)/g;
    a.workspace.onDidChangeConfiguration(e => {
      this._onDidChangeCodeLenses.fire();
    });
  }
  provideCodeLenses(e, t) {
    this.codeLenses = [];
    if ((0, _.isOwnIDE)()) {
      return [];
    }
    if (function (e) {
      return e.uri.scheme !== "file" || e.lineCount > 2000;
    }(e)) {
      return [];
    }
    if (!d.Global.settings.inlineCommandsAboveMethod) {
      return [];
    }
    let n = (0, u.getCodeLensPositions)(e);
    for (let t = 0; t < n.length; t++) {
      const r = e.getWordRangeAtPosition(n[t].start, new RegExp(this.regex));
      e.getText(r);
      if (r) {
        if (this.codeLenses.find(e => e.range.start.line === r.start.line)) {
          continue;
        }
        let e = this.buildCommands(n[t]);
        let i = new a.CodeLens(r, e);
        this.codeLenses.push(i);
      }
    }
    return this.codeLenses;
  }
  buildCommands(e) {
    a.workspace.getConfiguration("editor")?.get("fontSize");
    return {
      title: "$(qoder-icon)$(chevron-down)",
      command: l.Commands.SHOW_METHOD_INLINE_QUICK_PICK,
      arguments: [{
        codeLensSeqId: c(),
        range: {
          start: e.start,
          end: e.end,
          functionName: e.functionName
        }
      }]
    };
  }
};