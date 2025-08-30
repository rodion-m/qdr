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
exports.COSY_AUTH_SECRET_KEY = undefined;
exports.getSyncedAuth = async function () {
  if (!i.Global.secretStorage) {
    return;
  }
  let e = await i.Global.secretStorage.get(exports.COSY_AUTH_SECRET_KEY);
  if (e === undefined && i.Global.languageClient) {
    await w();
    e = await i.Global.secretStorage.get(exports.COSY_AUTH_SECRET_KEY);
  }
  if (e) {
    return JSON.parse(e);
  } else {
    return s.UNLOGIN_AUTH;
  }
};
exports.saveAuth = b;
exports.syncLocalAuth = w;
exports.showAuthStatusErroMessageIfNeed = T;
exports.deleteLoginSecret = function () {
  if (i.Global.secretStorage) {
    i.Global.secretStorage.delete(exports.COSY_AUTH_SECRET_KEY);
  }
};
exports.doLogoutAction = function () {
  i.Global.updateAuthStatus(s.UNLOGIN_AUTH);
  (0, u.showLogoutSuccessNotification)();
  (0, d.updateCosyStatusBar)();
  i.Global.postMessageToWebView(_.WebViewMessageTypes.MSG_TYPE_SYNC_LOGIN_STATUS, {
    type: _.WebViewMessageTypes.MSG_TYPE_SYNC_LOGIN_STATUS,
    authStatus: {}
  });
  f.default.commands.executeCommand(p.Commands.COSY_START_NEW_CHAT);
  f.default.commands.executeCommand(p.Commands.COSY_START_NEW_DEVELOPER_TASK);
  f.default.commands.executeCommand(p.Commands.COSY_START_NEW_ASSISTANT);
  o.eventBus.emit(a.EventTypes.COSY_AUTH_STATUS_CHANGED);
};
const i = require("./77893.js");
const s = require("./27734.js");
const o = require("./32472.js");
const a = require("./89458.js");
const l = require("./7137.js");
const c = require("./49807.js");
const u = require("./14499.js");
const d = require("./88061.js");
const _ = require("./82763.js");
const h = require("./12862.js");
const f = r(require("./89496.js"));
const p = require("./51289.js");
const m = require("./23530.js");
const g = require("./69434.js");
const y = require("./32487.js");
function b(e) {
  if (i.Global.secretStorage && e) {
    i.Global.secretStorage.store(exports.COSY_AUTH_SECRET_KEY, JSON.stringify(e));
  }
  i.Global.updateAuthStatus(e);
  i.Global.getChatTaskCacheFeaturesText(true);
}
async function w(e = false, t = false) {
  if (i.Global.languageClient && i.Global.secretStorage) {
    let n = false;
    for (let r = 0; r < 3; r++) {
      let r = await i.Global.languageClient.authStatus();
      if (r !== undefined) {
        if (e || c.MD5(r) !== c.MD5(i.Global.authStatus)) {
          if (i.Global.authStatus?.status !== s.AuthStatusStatusEnum.LOGIN || !r.id || r.status !== s.AuthStatusStatusEnum.NETWORK_ERROR) {
            b(r);
            o.eventBus.emit(a.EventTypes.COSY_AUTH_STATUS_CHANGED);
          }
        }
        n = true;
        if (!t || r.status !== s.AuthStatusStatusEnum.NETWORK_ERROR) {
          T(r);
        }
        break;
      }
      await (0, m.waitFnTime)(2000);
    }
    if (!n) {
      l.CosyLogger.warn("sync auth status failed. ");
    }
  }
}
async function T(e) {
  if (e.status === s.AuthStatusStatusEnum.LOGIN) {
    const t = h.L10nUtils.t("notification.action.dismiss.button.text");
    const n = h.L10nUtils.t("notification.switch.identity");
    if (e.whitelist && e.whitelist === s.AuthStatusWhitelistEnum.PASS) ;else if (e.whitelist && e.whitelist === s.AuthStatusWhitelistEnum.NO_LICENCE && e.orgId) {
      f.default.window.showErrorMessage(h.L10nUtils.t("notification.login.onpremise.siteadmin.fail.message"));
    } else if (e.whitelist && e.whitelist === s.AuthStatusWhitelistEnum.ORG_EXPIRED && e.orgName) {
      let r = await f.default.window.showInformationMessage(h.L10nUtils.t("notification.org.expired.for.whitelist", e.name, e.orgName), {}, n, t);
      if (r !== undefined && r === n) {
        i.Global.postMessageToWebView(_.WebViewMessageTypes.MSG_TYPE_SHOW_SWITCH_ORGANIZATION, {});
      }
    } else if (e.orgId) {
      let r = await f.default.window.showInformationMessage((0, y.getOrgNoAccessText)(e), {}, n, t);
      if (r !== undefined && r === n) {
        i.Global.postMessageToWebView(_.WebViewMessageTypes.MSG_TYPE_SHOW_SWITCH_ORGANIZATION, {});
      }
    } else {
      let t = h.L10nUtils.t("notification.action.join.now.button.text");
      let n = h.L10nUtils.t("notification.action.dismiss.button.text");
      let r = await f.default.window.showErrorMessage(h.L10nUtils.t("notification.no_access.personal.prefix") + e.name + h.L10nUtils.t("notification.no_access.personal.suffix"), t, n);
      if (r !== undefined && r === t) {
        f.default.env.openExternal(f.default.Uri.parse((0, g.getFeature)("url_config")?.join));
      }
    }
  } else if (e.status === s.AuthStatusStatusEnum.NETWORK_ERROR) {
    f.default.window.showErrorMessage(`${h.L10nUtils.t("exception.network.error.full")} [${h.L10nUtils.t("action.view-more")}](${(0, g.getFeature)("url_config")?.network_error})`);
  } else if (e.status === s.AuthStatusStatusEnum.IP_BANNED_ERROR) {
    f.default.window.showErrorMessage(h.L10nUtils.t("exception.auth.login.IPwhitelist"));
  } else if (e.status === s.AuthStatusStatusEnum.APP_DISABLED_ERROR) {
    f.default.window.showErrorMessage(h.L10nUtils.t("exception.auth.login.appDisable"));
  } else if (e.status === s.AuthStatusStatusEnum.LOGIN_EXPIRED) {
    let e = h.L10nUtils.t("notification.action.join.now.button.text");
    let t = await f.default.window.showErrorMessage(h.L10nUtils.t("exception.auth.login.outdated"), e);
    if (t !== undefined && t === e) {
      f.default.env.openExternal(f.default.Uri.parse((0, g.getFeature)("url_config")?.login));
    }
  }
}
exports.COSY_AUTH_SECRET_KEY = "cosyAuthSecret";