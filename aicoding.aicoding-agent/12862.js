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
var a = this && this.__importDefault || function (e) {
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
exports.L10nUtils = exports.languageType = exports.PreferredLanguageChar = undefined;
const l = o(require("./89496.js"));
const c = o(require("./8482.js"));
const u = require("./77893.js");
const d = o(require("./57147.js"));
const _ = a(require("./71017.js"));
const h = require("./21363.js");
var f;
(function (e) {
  e.简体中文 = "zh-cn";
  e.English = "en";
  e.日本語 = "ja";
  e.한국어 = "ko";
  e.Français = "fr";
  e.Deutsch = "de";
  e.Español = "es";
  e.Português = "pt";
})(f || (exports.PreferredLanguageChar = f = {}));
exports.languageType = {
  简体中文: "zh-cn",
  English: "en",
  系统默认: l.env.language,
  "System Default": l.env.language,
  auto: l.env.language,
  "zh-cn": "zh-cn",
  "en-us": "en",
  日本語: "ja",
  한국어: "ko",
  Français: "fr",
  Deutsch: "de",
  Español: "es",
  Português: "pt",
  ja: "ja",
  ko: "ko",
  fr: "fr",
  de: "de",
  es: "es",
  pt: "pt"
};
class p {
  static ensureInitialize() {
    if (p.initializedL10n) {
      return;
    }
    const e = l.workspace.getConfiguration(h.Settings.CONFIG_KEY).get(h.SettingKey.DisplayLanguage);
    let n = "System Default";
    n = e === "auto" ? "System Default" : e === "zh-cn" ? "简体中文" : "English";
    p.lang = exports.languageType[n];
    let r = _.default.join(u.Global.extensionRoot, "../");
    let i = new Map();
    i.set("zh-cn", "/package.nls.zh-cn.json");
    i.set("en", "/package.nls.json");
    let s = {};
    i.forEach((e, t) => {
      let n = r.concat(e);
      if (d.existsSync(n)) {
        s[t] = d.readFileSync(n, "utf8");
      }
    });
    c.config({
      contents: s[p.lang]
    });
    p.initializedL10n = true;
    p.contents = s;
  }
  static t(e, ...t) {
    p.ensureInitialize();
    return c.t(e, t);
  }
}
exports.L10nUtils = p;
p.initializedL10n = false;
p.lang = "zh-cn";
p.contents = {};