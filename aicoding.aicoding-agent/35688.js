Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ideCheckUpdateTaskTimer = exports.loginAuthCheckTaskTimer = exports.webSocketHeartBeatCheckTaskTimer = exports.cosyBinaryCheckTaskTimer = undefined;
const r = require("./62481.js");
const i = require("./77893.js");
const s = require("./64302.js");
const o = require("./7137.js");
const a = require("./78262.js");
const l = require("./5712.js");
const c = require("./69434.js");
const u = new Date();
exports.cosyBinaryCheckTaskTimer = setInterval(async function () {
  if (!(new Date().getTime() - u.getTime() <= 120000)) {
    (0, r.checkStartCosyAsync)();
  }
}, 600000);
exports.webSocketHeartBeatCheckTaskTimer = setInterval(async function () {
  o.CosyLogger.trace("scheduled check Qoder ws connected: " + (i.Global.languageClient && i.Global.languageClient.isWsOpen()));
  if (i.Global.languageClient) {
    if (!(await a.CosyUtils.checkCosyWsState(true))) {
      i.Global.languageClient.reconnect();
    }
  }
}, 300000);
exports.loginAuthCheckTaskTimer = setInterval(async function () {
  if (i.Global.languageClient && i.Global.languageClient.isWsOpen()) {
    (0, s.syncLocalAuth)(true, true);
  }
}, 21600000);
exports.ideCheckUpdateTaskTimer = setInterval(async function () {
  if ((0, c.getFeature)("needCheckUpdate")) {
    (0, l.checkIdeUpdate)();
  }
}, 43200000);