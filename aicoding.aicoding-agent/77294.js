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
exports.NotificationErrorHandler = undefined;
const a = o(require("./89496.js"));
const l = require("./12862.js");
const c = require("./32487.js");
const u = require("./77893.js");
const d = require("./14499.js");
const _ = require("./69434.js");
const h = require("./7137.js");
const f = require("./6474.js");
const p = require("./41809.js");
exports.NotificationErrorHandler = class {
  handle(...e) {
    h.CosyLogger.error("error/notificationError", e);
    const t = e[0];
    if (t?.code === "110") {
      a.window.showErrorMessage(l.L10nUtils.t("exception.auth.outOfLimit.completion"));
    }
    const n = u.Global.authStatus;
    if (t?.code === "111" && n?.orgName) {
      const e = (0, c.getOrgNoAccessText)(n);
      a.window.showErrorMessage(e);
    }
    if (t?.code === "601") {
      const e = t?.extra?.expireOrganizationName || "";
      const r = (0, c.getOrgExpiredText)(n, e);
      a.window.showErrorMessage(r);
    }
    if (t?.code === "pop_data_policy_sign" && (0, _.getFeature)("needSignAgreement") && !(0, p.isQIDE)()) {
      (0, d.showUpdateSignAgreementNotification)();
    }
    if (t?.code === "apply_unknown_error") {
      a.window.showWarningMessage(l.L10nUtils.t("exception.developer.file.unknown.error"));
    }
    if (t?.code === "generating_timeout_error") {
      a.window.showWarningMessage(l.L10nUtils.t("exception.developer.file.generate.timeout.error"));
    }
    if (t?.code === "apply_timeout_error") {
      a.window.showWarningMessage(l.L10nUtils.t("exception.developer.file.apply.timeout.error"));
    }
    if (t?.code === "apply_unsupported_error") {
      a.window.showWarningMessage(l.L10nUtils.t("exception.developer.file.apply.unsupported.error"));
    }
    if (t?.code === "pop_report_crash") {
      setTimeout(async () => {
        let e = l.L10nUtils.t("notification.action.report.button.text");
        let t = l.L10nUtils.t("notification.action.dismiss.button.text");
        let n = await a.window.showInformationMessage(l.L10nUtils.t("exception.crash.error"), {}, e, t);
        if (n !== undefined && n === e && u.Global.languageClient) {
          u.Global.languageClient.sendIssueReportFeedback({
            feedback: "crash occurred",
            pluginLogFile: `${f.CosyConfig.getCosyDataPath()}/logs/ext.log`
          }).then(e => {
            if (e?.result?.feedbackId) {
              a.env.clipboard.writeText(e.result.feedbackId);
              a.window.showInformationMessage(l.L10nUtils.t("issue.report.after.submit"));
            }
          }).catch(e => {
            h.CosyLogger.error(`issue.report.feedback.error: ${JSON.stringify(e)}`);
          });
        }
      });
    }
    return Promise.resolve(null);
  }
  interestedMessage() {
    return "error/notificationError";
  }
};