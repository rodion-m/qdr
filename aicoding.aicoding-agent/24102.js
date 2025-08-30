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
exports.LoginCmdHandler = undefined;
const a = require("./77893.js");
const l = o(require("./89496.js"));
const c = require("./14499.js");
const u = require("./31535.js");
const d = require("./62481.js");
const _ = require("./50117.js");
const h = require("./69434.js");
const f = require("./10460.js");
const p = require("./90586.js");
const m = require("./12108.js");
const g = require("./12862.js");
const y = require("./5712.js");
const b = require("./7137.js");
const w = require("./23530.js");
const T = require("./41809.js");
const E = new Map();
exports.LoginCmdHandler = class {
  async executeCMD({
    loginType: e,
    regionEnv: t,
    loginDedicatedType: n
  }) {
    if (!a.Global.languageClient || !a.Global.languageClient.isWsOpen()) {
      try {
        (0, d.checkStartCosyAsync)(true);
      } catch {
        (0, c.showNotConnectedNotification)();
        return;
      }
      for (let e = 0; e < 200 && (!a.Global.languageClient || !a.Global.languageClient.isWsOpen()); e++) {
        await (0, w.waitFnTime)(1000);
      }
      if (!a.Global.languageClient || !a.Global.languageClient.isWsOpen()) {
        (0, c.showNotConnectedNotification)();
        return;
      }
    }
    const r = [m.LoginType.PERSONAL_TOKEN, m.LoginType.AK_SK, m.LoginType.GENERATE_URL].includes(e);
    if ((0, f.isWebIde)() && !r) {
      l.window.showErrorMessage(g.L10nUtils.t("login.remote.warnByIDE"));
      return;
    }
    if ((0, h.getFeature)("needSignAgreement") && !(0, u.isPrivacyConfirmed)() && !(0, T.isQIDE)()) {
      (0, c.showNotSignAgreementNotification)(t);
      return;
    }
    let i;
    let s;
    let o;
    let E;
    let M;
    if (e === m.LoginType.NAME_ONLY && (i = await l.window.showInputBox({
      prompt: g.L10nUtils.t("inputUserName.prompt"),
      placeHolder: g.L10nUtils.t("inputUserName.placeHolder")
    }), !i)) {
      return;
    }
    if (e === m.LoginType.GENERATE_URL) {
      const e = await a.Global.languageClient.generateLoginUrl();
      if (!e?.loginUrl || e.errorCode) {
        return;
      }
      const t = await l.env.asExternalUri(l.Uri.parse(e.loginUrl));
      l.env.openExternal(t);
      return;
    }
    let v = 1;
    if (r) {
      if (e === m.LoginType.AK_SK) {
        s = await l.window.showInputBox({
          title: "Step " + v++,
          prompt: g.L10nUtils.t("inputAK.prompt"),
          placeHolder: g.L10nUtils.t("inputAK.placeHolder"),
          ignoreFocusOut: true
        });
        if (!s) {
          return;
        }
        o = await l.window.showInputBox({
          title: "Step " + v++,
          prompt: g.L10nUtils.t("inputSK.prompt"),
          placeHolder: g.L10nUtils.t("inputSK.placeHolder"),
          ignoreFocusOut: true,
          password: true
        });
        if (!o) {
          return;
        }
      } else if (e === m.LoginType.PERSONAL_TOKEN) {
        const e = (0, f.getDedicatedEndpoint)();
        E = await l.window.showInputBox({
          title: "Step " + v++,
          prompt: `${g.L10nUtils.t("inputPersonalToken.prompt")} [${g.L10nUtils.t("inputPersonalToken.prompt.help")}](${e ? `${e}/users/settings/personalAccessToken` : (0, p.getPersonalAccessTokenUrl)()})`,
          placeHolder: g.L10nUtils.t("inputPersonalToken.placeHolder"),
          ignoreFocusOut: true
        });
        if (!E) {
          return;
        }
      }
      const n = await a.Global.languageClient.authGetGrantInfos({
        accessKey: s,
        secretKey: o,
        personalToken: E,
        regionEnv: t
      });
      const r = n.accountInfo;
      const i = n.errorCode;
      if (i) {
        switch (i) {
          case "unknown_error":
          case "network_error":
          case "token_wrong_error":
          case "ak_sk_wrong_error":
          case "server_error":
            l.window.showErrorMessage(g.L10nUtils.t(`notification.grant.${i}`));
        }
        return;
      }
      if (!r?.length) {
        if (e === m.LoginType.AK_SK) {
          (0, c.showLoginByAKGrantInfoFailNotification)();
        } else {
          (0, c.showLoginByPersonalTokenGrantInfoFailNotification)();
        }
        return;
      }
      if (r && r.length > 0 && (r.length !== 1 || r[0].grantType !== "personal")) {
        const e = r.map(e => e.grantType === "organization" ? {
          label: `${e.orgName?.slice(0, 28)}${e.orgName?.length > 28 ? "..." : ""}`,
          description: e.orgId,
          identifier: e.orgId
        } : {
          label: g.L10nUtils.t("orgQuickPick.personal"),
          description: e.userName,
          identifier: ""
        });
        const t = await l.window.showQuickPick(e, {
          title: "Step " + v++,
          placeHolder: g.L10nUtils.t("orgQuickPick.placeHolder"),
          ignoreFocusOut: true
        });
        M = t?.identifier;
      }
    }
    if ((0, T.isQIDE)() || e === m.LoginType.REMOTE_WEB) {
      const e = await a.Global.languageClient.generateLoginUrl();
      if (e?.errorCode) {
        b.CosyLogger.error("generateLoginUrl error: ", e.errorCode);
        return;
      }
      if (!e?.nonce) {
        b.CosyLogger.error("generateLoginUrl nonce is null");
        return;
      }
      b.CosyLogger.info("remote login request, nonce: " + e?.nonce);
      this.cacheLoginNonce(e);
      const t = `${l.env.uriScheme}://${y.AI_EXTENSION_NAME.toLowerCase()}/login-success`;
      const n = await l.env.asExternalUri(l.Uri.parse(`${t}?nonce=${e.nonce}`));
      if (!e?.loginUrl) {
        b.CosyLogger.error("loginUrl is null");
        return;
      }
      let r = e?.loginUrl;
      if (!r.endsWith("&")) {
        r += "&";
      }
      r += `loginType=remote&${n.query}&redirect_uri=${encodeURIComponent(t)}`;
      const i = await l.env.asExternalUri(l.Uri.parse(r));
      b.CosyLogger.info("opening url: " + i.toString());
      l.env.openExternal(i);
      return;
    }
    let S = await a.Global.languageClient.authLogin({
      loginType: e,
      userName: i,
      accessKey: s,
      secretKey: o,
      personalToken: E,
      orgId: M,
      regionEnv: t,
      loginDedicatedType: n
    });
    if (S?.success === false && r) {
      if (e === m.LoginType.AK_SK) {
        (0, c.showLoginByAKFailNotification)();
      } else if (e === m.LoginType.PERSONAL_TOKEN) {
        (0, c.showLoginByPersonalTokenFailNotification)();
      }
    } else if (S && S.url) {
      let e = S.url;
      l.env.clipboard.writeText(e);
      (0, _.showLoginProgress)();
    }
  }
  async sendAuthCallback(e) {
    const t = (0, f.parseQueryString)(e);
    if (!t?.nonce || !E.get(t.nonce)) {
      b.CosyLogger.info("invalid login callback, nonce: " + t?.nonce);
      return;
    }
    E.delete(t.nonce);
    const n = await a.Global.languageClient.sendAuthCallback({
      auth: t.auth,
      tokenString: t.tokenString,
      nonce: t.nonce
    });
    if (!n?.success && n?.errorMsg) {
      l.window.showErrorMessage(n.errorMsg);
    }
  }
  evictExpiredLoginNonce() {
    const e = Date.now();
    const t = Array.from(E.entries()).filter(([t, n]) => e - n < 7200000);
    E.clear();
    t.forEach(([e, t]) => {
      E.set(e, t);
    });
  }
  cacheLoginNonce(e) {
    if (e?.nonce) {
      E.set(e.nonce, Date.now());
      if (E.size > 20) {
        this.evictExpiredLoginNonce();
      }
    }
  }
};