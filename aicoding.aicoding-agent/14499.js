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
exports.showNotLoginNotification = b;
exports.showNotSignAgreementNotification = async function (e) {
  let t = l.L10nUtils.t("notification.action.agreement.button.text");
  let n = l.L10nUtils.t("notification.action.agreement.button.cancel.text");
  let r = await a.window.showErrorMessage(l.L10nUtils.t(e === y.RegionEnv.intl ? "notification.agreement.message.text.intl" : "notification.agreement.message.text"), {}, t, n);
  if (r !== undefined) {
    if (r === t && c.Global.languageClient) {
      (0, p.createPrivacyPolicyFile)();
      a.commands.executeCommand((0, m.getDefaultLoginCmd)(), {
        regionEnv: e
      });
      c.Global.languageClient.dataPolicySign();
    } else if (r === n) {
      c.Global.languageClient.dataPolicyCancel();
    }
  }
};
exports.showUpdateSignAgreementNotification = async function () {
  let e = l.L10nUtils.t("notification.action.agreement.button.agree.text");
  let t = l.L10nUtils.t("notification.action.agreement.button.cancel.text");
  let n = await a.window.showErrorMessage(l.L10nUtils.t("notification.agreement.update.message.text"), {}, e, t);
  if (n !== undefined) {
    if (n === e) {
      c.Global.languageClient.dataPolicySign();
    } else if (n === t) {
      c.Global.languageClient.dataPolicyCancel();
    }
  }
};
exports.showLoginNoPermissionNotification = w;
exports.showLoginSuccessNotification = function () {
  a.window.showInformationMessage(l.L10nUtils.t("notification.login.success.message"));
};
exports.showLoginByAKFailNotification = function () {
  a.window.showInformationMessage(l.L10nUtils.t("notification.login.ak.fail.message"));
};
exports.showLoginByPersonalTokenFailNotification = function () {
  a.window.showInformationMessage(l.L10nUtils.t("notification.login.personalToken.fail.message"));
};
exports.showLoginByAKGrantInfoFailNotification = function () {
  a.window.showInformationMessage(l.L10nUtils.t("notification.login.ak.grantInfo.fail.message"));
};
exports.showLoginByPersonalTokenGrantInfoFailNotification = function () {
  a.window.showInformationMessage(l.L10nUtils.t("notification.login.onpremise.siteadmin.fail.message"));
};
exports.showLogoutSuccessNotification = function () {
  a.window.showInformationMessage(l.L10nUtils.t("notification.logout.success.message"));
};
exports.showNotConnectedNotification = function () {
  a.window.showInformationMessage(l.L10nUtils.t("notification.not.connected.success.message", (0, u.getFeature)("url_config")?.faq));
};
exports.showLoginNotificationWhenInitial = async function () {
  if (T) {
    return;
  }
  T = true;
  let e = await (0, d.getSyncedAuth)();
  if (e === undefined || e.status !== _.AuthStatusStatusEnum.LOGIN && !e.id) {
    b();
  } else {
    switch (e.whitelist) {
      case _.AuthStatusWhitelistEnum.PASS:
      case _.AuthStatusWhitelistEnum.WAIT_PASS:
      case _.AuthStatusWhitelistEnum.UNKNOWN:
        break;
      case _.AuthStatusWhitelistEnum.NOT_WHITELIST:
        w(e);
    }
  }
};
exports.checkExtensionUpdateNotificationWhenInitial = function () {
  if ((0, u.getFeature)("needCheckUpdate")) {
    (0, g.checkIdeUpdate)();
  }
};
exports.showExtensionUpdateNotification = async function (e) {
  if ((0, u.getFeature)("needCheckUpdate")) {
    try {
      const t = await a.commands.executeCommand("workbench.extensions.installExtension", h.Uri.file(e.filePath));
      f.CosyLogger.info("install extension result: " + t);
      const n = l.L10nUtils.t("common.action.cosy.reload.window");
      const r = l.L10nUtils.t("notification.action.dismiss.button.text");
      if ((await a.window.showInformationMessage(l.L10nUtils.t("notification.ide.update.success.reload.message.text", e.version), {}, n, r)) === n) {
        a.commands.executeCommand("workbench.action.reloadWindow");
      }
    } catch (e) {
      f.CosyLogger.error("install extension failed");
    }
  }
};
exports.showNoSelectCodeNotification = function () {
  a.window.showErrorMessage(l.L10nUtils.t("notification.show.no.select.code.message.text"));
};
exports.showSelectCodeTooLongNotification = function () {
  a.window.showErrorMessage(l.L10nUtils.t("notification.show.select.code.too.long.message.text"));
};
exports.showNoUserInputNotification = function () {
  a.window.showErrorMessage(l.L10nUtils.t("notification.show.no.input.message.text"));
};
exports.getExtensionVersion = function (e) {
  return e.version || "0.0.1";
};
exports.showRestartNotificationForSettingsChange = async function () {
  a.window.showErrorMessage(l.L10nUtils.t("common.cosy.reload.desc.text"), l.L10nUtils.t("common.cosy.reload.btn.text")).then(async e => {
    if (e === l.L10nUtils.t("common.cosy.reload.btn.text")) {
      a.commands.executeCommand("workbench.action.reloadWindow");
    }
  });
};
exports.showNoDiffNotification = function () {
  a.window.showErrorMessage(l.L10nUtils.t("notification.commit.message.invalid.hint.text"));
};
const a = o(require("./89496.js"));
const l = require("./12862.js");
const c = require("./77893.js");
const u = require("./69434.js");
const d = require("./64302.js");
const _ = require("./27734.js");
const h = require("./89496.js");
const f = require("./7137.js");
const p = require("./31535.js");
const m = require("./32487.js");
const g = require("./5712.js");
const y = require("./12108.js");
async function b() {}
async function w(e) {
  let t = l.L10nUtils.t("notification.action.join.now.button.text");
  let n = l.L10nUtils.t("notification.action.dismiss.button.text");
  let r = await a.window.showInformationMessage(l.L10nUtils.t("notification.login.no.permission.message.text", e.name), {}, t, n);
  if (r !== undefined && r === t) {
    a.env.openExternal(a.Uri.parse((0, u.getFeature)("url_config")?.join));
  }
}
let T = false;