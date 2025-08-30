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
exports.TextReferenceHandler = undefined;
const a = require("./89189.js");
const l = o(require("./89496.js"));
const c = require("./7137.js");
exports.TextReferenceHandler = class {
  async handle(...e) {
    try {
      let t = e[0];
      const {
        key: n,
        targetRow: r,
        targetColumn: i
      } = t;
      const s = l.window.activeTextEditor?.document;
      if (t && s) {
        return await (0, a.getSymbolReferenceSnippets)(s, n, r, i);
      } else {
        return {
          items: [],
          success: false
        };
      }
    } catch (e) {
      c.CosyLogger.debug(`Cosy query reference error: ${JSON.stringify(e)}`);
      return {
        items: [],
        success: false
      };
    }
  }
  interestedMessage() {
    return "textDocument/queryReference";
  }
};