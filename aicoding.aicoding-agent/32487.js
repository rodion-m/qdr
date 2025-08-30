Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isAuthStatusRight = function () {
  const e = a.Global.authStatus;
  return e?.status === l.AuthStatusStatusEnum.LOGIN && e?.whitelist === l.AuthStatusWhitelistEnum.PASS;
};
exports.getDefaultLoginCmd = function () {
  if ((0, o.needLoginByGenerateUrl)()) {
    return r.Commands.COSY_LOGIN_BY_GENERATE_URL;
  }
  if ((0, d.isQIDE)()) {
    return r.Commands.COSY_LOGIN_BY_REMOTE_WEB;
  }
  if ((0, o.isRemoteOrWebIde)()) {
    if ((0, o.isRemote)() && (0, i.getFeature)("allowRemoteLoginByWeb")) {
      return r.Commands.COSY_LOGIN_BY_REMOTE_WEB;
    }
    if ((0, o.getDedicatedEndpoint)()) {
      return r.Commands.COSY_LOGIN_BY_ACCESS_TOKEN;
    }
    let e;
    e = (0, i.getFeature)("defaultLoginTypeInWebIDE") === "ak_sk" ? r.Commands.COSY_LOGIN_BY_AK : (0, i.getFeature)("defaultLoginTypeInWebIDE") === "personal_token" ? r.Commands.COSY_LOGIN_BY_ACCESS_TOKEN : r.Commands.COSY_LOGIN_BY_AK;
    return e;
  }
  return r.Commands.COSY_LOGIN;
};
exports.getOrgNoAccessText = function (e) {
  if (!e?.name || !e?.orgName) {
    return "";
  }
  let t = s.L10nUtils.t("notification.no_access.org.suffix");
  if ((0, o.getDedicatedEndpoint)() || (0, i.getFeature)("on_premise") === "true") {
    t = s.L10nUtils.t("notification.no_access.org.suffix.on_premise");
  }
  return s.L10nUtils.t("notification.no_access.org.prefix") + e.name + s.L10nUtils.t("notification.no_access.org.middle") + e.orgName + t;
};
exports.getOrgExpiredText = function (e, t) {
  if (e?.name) {
    return s.L10nUtils.t("notification.expired.org.prefix") + e.name + s.L10nUtils.t("notification.expired.org.middle") + t + s.L10nUtils.t("notification.expired.org.suffix");
  } else {
    return "";
  }
};
exports.getAuthGetGrantInfos = function (e) {
  a.Global.languageClient.authGetGrantInfos({
    userId: e
  }).then(e => {
    if (e && e.accountInfo) {
      const t = e.accountInfo;
      a.Global.postMessageToWebView(c.WebViewMessageTypes.MSG_TYPE_GRANT_INFOS, {
        grantInfos: t
      });
      (0, d.sendDataToOwnIde)({
        type: "user:grantInfos",
        data: t
      });
    } else {
      u.CosyLogger.error(`authGetGrantInfos error: ${e?.errorCode}, errorInfo: ${e?.errorMessage}`);
    }
  });
};
exports.isInternationalUser = function (e) {
  return e.cloudType === "individual_intl" || e.cloudType === "dedicated_intl";
};
exports.getHelpUrl = function () {
  return (0, i.getFeature)("url_config")?.help;
};
const r = require("./51289.js");
const i = require("./69434.js");
const s = require("./12862.js");
const o = require("./10460.js");
const a = require("./77893.js");
const l = require("./27734.js");
const c = require("./82763.js");
const u = require("./7137.js");
const d = require("./41809.js");