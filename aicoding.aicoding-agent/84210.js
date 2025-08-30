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
exports.getLanguageByFileName = function (e) {
  if (!e) {
    return "plaintext";
  }
  const t = e.toLocaleLowerCase();
  const n = t.includes(".") ? t.split(".").pop() : "";
  if (n && u["." + n]) {
    return u["." + n];
  }
  const r = Object.keys(l).find(e => t.startsWith(e));
  if (r) {
    return l[r];
  } else {
    return n || "plaintext";
  }
};
exports.getDocumentUriForCompletionParams = function (e) {
  if (!e.isUntitled) {
    return e.uri.fsPath;
  }
  if (e.languageId && c[e.languageId]) {
    const t = c[e.languageId].split(",")[0];
    return `${e.uri.fsPath}${t}`;
  }
  return e.uri.fsPath;
};
const a = o(require("./38114.js"));
const l = a.prefix;
const c = a.suffix;
const u = {};
Object.entries(a.suffix).forEach(([e, t]) => {
  t.split(",").forEach(t => {
    u[t] = e;
  });
});