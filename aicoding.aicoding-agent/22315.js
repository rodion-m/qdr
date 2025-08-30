Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.asyncSendStatistics = function (e, t, n) {
  let o = new r.GeneralStatisticsParams();
  o.requestId = e || i.CosyUtils.generateUUID();
  o.eventType = t;
  o.ideType = s.CosyConfig.IDE_NAME;
  o.ideVersion = s.CosyConfig.IDE_VERSION;
  o.pluginPublisher = s.CosyConfig.PUBLISHER;
  o.pluginName = s.CosyConfig.PLUGIN_NAME;
  o.appRoot = s.CosyConfig.APP_ROOT;
  if (n) {
    if (Object.values(n).every(e => typeof e == "string")) {
      o.eventData = n;
    } else {
      o.eventData = {};
      for (const e in n) {
        if (typeof n[e] == "string") {
          o.eventData[e] = n[e];
        } else {
          try {
            o.eventData[e] = JSON.stringify(n[e]);
          } catch (t) {
            a.CosyLogger.error(`Qoder: stringify ${e} error`);
            continue;
          }
        }
      }
    }
    if (n.session_type) {
      o.eventData.session_type = c[n.session_type];
    }
  }
  a.CosyLogger.debug("send statistics: event type: " + o.eventType + ",  " + JSON.stringify(o));
  u(o);
};
exports.asyncSendStat = u;
const r = require("./3184.js");
const i = require("./78262.js");
const s = require("./6474.js");
const o = require("./77893.js");
const a = require("./7137.js");
const l = require("./37038.js");
const c = {
  [l.SessionTypeEnum.CHAT]: "AI_CHAT",
  [l.SessionTypeEnum.DEVELOPER]: "AI_DEVELOPER",
  [l.SessionTypeEnum.ASSISTANT]: "AI_ASSISTANT",
  [l.SessionTypeEnum.INLINE]: "AI_INLINE",
  [l.SessionTypeEnum.QUEST]: "AI_QUEST"
};
function u(e) {
  setTimeout(function () {
    if (o.Global.languageClient) {
      o.Global.languageClient.sendStatistics(e);
    }
  });
}