Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.exceptionTranslate = function (e, t, n) {
  let l;
  let c;
  let u = a.get(Number(e));
  let d = "";
  if (n) {
    try {
      const e = JSON.parse(n);
      c = Number(e.code);
      u ||= a.get(Number(e.code));
      l = JSON.parse(e.message);
    } catch (e) {}
  }
  if (e === 80410 && n) {
    try {
      let e = /\[\[MCP_SERVER_NAME:([^[\]]*)\]\]/;
      let t = n.match(e);
      d = t ? t[1] : "";
    } catch (e) {}
  }
  if (u === "111") {
    return (0, i.getOrgNoAccessText)(s.Global.authStatus);
  }
  if (!u) {
    u = o;
    return r.L10nUtils.t(u) + ": code=" + e + ", request_id=" + t;
  }
  if (e === 80410 && d) {
    return r.L10nUtils.t(u, d);
  }
  if (c === 112 && l) {
    const {
      nextResetAt: e
    } = l;
    let t = "-";
    let n = "-";
    let i = "-";
    if (e) {
      const r = new Date(e);
      t = `${r.getFullYear()}`;
      n = `${r.getMonth() + 1}`.padStart(2, "0");
      i = `${r.getDate()}`.padStart(2, "0");
    }
    return r.L10nUtils.t(u, t, n, i);
  }
  return r.L10nUtils.t(u);
};
const r = require("./12862.js");
const i = require("./32487.js");
const s = require("./77893.js");
const o = "exception.common.text";
const a = new Map();
a.set(101, "exception.auth.signature.invalid");
a.set(102, "exception.auth.timestamp.outdated");
a.set(103, "exception.auth.duplicate.request");
a.set(104, "exception.auth.whitelist.quota.invalid");
a.set(105, "exception.auth.login.outdated");
a.set(107, "exception.auth.login.IPwhitelist");
a.set(108, "notification.login.onpremise.siteadmin.fail.message");
a.set(109, "exception.auth.login.appDisable");
a.set(110, "exception.auth.outOfLimit.chat");
a.set(111, "111");
a.set(112, "exception.answer.model.base.model.not.support");
a.set(113, "exception.answer.base.model.limited");
a.set(114, "exception.answer.accounts.exceeded");
a.set(429, "exception.traffic.throttling");
a.set(408, "exception.server.timeout");
a.set(409, "exception.something.wrong");
a.set(418, "exception.not.tech.question.msg");
a.set(500, "exception.answer.error");
a.set(601, "chat.security.filter.status.blocked.response.text");
a.set(10605, "exception.answer.model.in.queue");
a.set(40429, "exception.toolCall.limit");
a.set(40505, "Not.Support.Function.Call");
a.set(90000, "exception.answer.model.image");
a.set(80408, "exception.server.timeout.resume");
a.set(80409, "exception.server.mcptool.toomany");
a.set(80410, "exception.server.mcptool.jsonerror");
a.set(10408, "exception.server.request.timeout");