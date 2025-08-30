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
exports.SettingsQuickPickCmdHandler = undefined;
const a = o(require("./89496.js"));
const l = require("./27734.js");
const c = require("./12862.js");
const u = require("./69434.js");
const d = require("./32487.js");
const _ = require("./51289.js");
const h = require("./21363.js");
const f = require("./12576.js");
const p = require("./77893.js");
const m = require("./12108.js");
const g = require("./41809.js");
const y = "$(check) ";
const b = "\xA0\xA0\xA0\xA0\xA0 ";
const w = "$(log-in) ";
function T(e) {
  let t = e ? c.L10nUtils.t("statusbar.logout.action.text") : c.L10nUtils.t("common.cosy.login.aliyun.title");
  let n = e ? _.Commands.COSY_LOGOUT : (0, d.getDefaultLoginCmd)();
  return {
    label: (e ? "$(log-out) " : w) + t,
    async onSelect() {
      await a.commands.executeCommand(n, {
        regionEnv: m.RegionEnv.cn,
        loginDedicatedType: m.LoginDedicatedType.standard
      });
    }
  };
}
function E(e) {
  if (e) {
    return [];
  } else {
    return [{
      label: w + c.L10nUtils.t("common.cosy.login.alibabacloud.title"),
      async onSelect() {
        await a.commands.executeCommand((0, d.getDefaultLoginCmd)(), {
          regionEnv: m.RegionEnv.intl,
          loginDedicatedType: m.LoginDedicatedType.standard
        });
      }
    }];
  }
}
function M(e, t, n, r, i, s, o = false, l) {
  const u = s(e);
  return {
    label: (u ? y : b) + t,
    description: n,
    detail: r ? b + r : undefined,
    onSelect: async () => {
      await e.update(i, !u, a.ConfigurationTarget.Global);
      if (l) {
        return;
      }
      const n = t + " " + (u ? c.L10nUtils.t("common.action.cosy.disabled") : c.L10nUtils.t("common.action.cosy.enabled")) + ".";
      if ((await (o ? a.window.showInformationMessage(n, "Reload Window") : a.window.showInformationMessage(n))) === "Reload Window") {
        await a.commands.executeCommand("workbench.action.reloadWindow");
      }
    }
  };
}
function v(e, t, n, r, i = false) {
  async function s(e, t) {
    await e.update(h.SettingKey.CloudModelAutoTriggerModelLevel, t, a.ConfigurationTarget.Global);
  }
  const o = function (e) {
    let t = e.get(h.SettingKey.CloudModelAutoTriggerModelLevel);
    return !!t && t !== f.ModelGenerateLengthLabelEnum.Disable;
  }(e);
  return {
    label: (o ? y : b) + t,
    description: n,
    detail: r ? b + r : undefined,
    onSelect: async () => {
      if (o) {
        await s(e, f.ModelGenerateLengthLabelEnum.Disable);
      } else {
        await s(e, f.ModelGenerateLengthLabelEnum.Medium);
      }
      const n = t + " " + (o ? c.L10nUtils.t("common.action.cosy.disabled") : c.L10nUtils.t("common.action.cosy.enabled")) + ".";
      if ((await (i ? a.window.showInformationMessage(n, "Reload Window") : a.window.showInformationMessage(n))) === "Reload Window") {
        await a.commands.executeCommand("workbench.action.reloadWindow");
      }
    }
  };
}
exports.SettingsQuickPickCmdHandler = class {
  async executeCMD(...e) {
    let t = a.workspace.getConfiguration(h.Settings.CONFIG_KEY);
    let n = p.Global.authStatus;
    let r = !!n && (n.status === l.AuthStatusStatusEnum.LOGIN || !!n.id);
    let i = `${c.L10nUtils.t("statusbar.login.account.field.text")}：${r ? function (e) {
      const t = e.orgName ? `${e.name} （${c.L10nUtils.t("common.org")}：${e.orgName}）` : e.name;
      if (e.whitelist === l.AuthStatusWhitelistEnum.PASS) {
        return t;
      }
      return t + ("（" + c.L10nUtils.t("common.description.unactivated.text") + "）");
    }(n) : c.L10nUtils.t("common.status.not.login.short.text")}`;
    const s = await a.window.showQuickPick([{
      label: "$(account) " + i,
      async onSelect() {}
    }, v(t, c.L10nUtils.t("statusbar.cloud.completion.autotrigger.action.text"), undefined, undefined, false), M(t, c.L10nUtils.t("statusbar.nes.text"), undefined, undefined, h.SettingKey.NESEnable, e => e.get(h.SettingKey.NESEnable) || false, false, true), ...((0, u.getFeature)("needLogin") && !(0, g.isQIDE)() ? [T(r), ...E(r)] : []), ...((0, g.isOwnIDE)() ? [] : [{
      label: "$(gear) " + c.L10nUtils.t("common.description.highlevel.setting.text"),
      async onSelect() {
        await a.commands.executeCommand(_.Commands.COSY_OPEN_SETTINGS);
      }
    }])], {
      title: c.L10nUtils.t("statusbar.login.status.field.text"),
      placeHolder: c.L10nUtils.t("quickpick.login.status.select.option"),
      matchOnDescription: true
    });
    if (s && "onSelect" in s) {
      s.onSelect().catch(console.error);
    }
  }
};