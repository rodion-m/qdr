Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.eventBus = undefined;
const r = require("./89458.js");
const i = require("./77893.js");
const s = require("./78871.js");
const o = require("./72249.js");
const a = require("./14499.js");
const l = require("./88061.js");
const c = require("./12278.js");
const u = require("./82763.js");
const d = require("./10460.js");
const _ = require("./64302.js");
const h = require("./7137.js");
const f = require("./32487.js");
const p = require("./41809.js");
const m = require("./82361.js");
exports.eventBus = new m();
exports.eventBus.addListener(r.EventTypes.COSY_BINARY_PROCESS_START_FINISH, () => {
  if (i.Global.languageClient) {
    i.Global.languageClient.reconnect();
  }
});
exports.eventBus.addListener(r.EventTypes.COSY_START_FINISH, () => {
  s.ShowChatTaskQuickPickCmdHandler.initializeChatTaskCMD();
  o.ChatTaskHandleDispatcher.initialize();
  (0, l.updateCosyStatusBar)();
  (0, c.parseAllVisibleDocuments)();
});
exports.eventBus.addListener(r.EventTypes.LANGUAGE_SERVER_CONNECTED, async () => {
  (0, a.checkExtensionUpdateNotificationWhenInitial)();
  (0, _.syncLocalAuth)(true);
  if (i.Global.languageClient && i.Global.languageClient.isWsOpen()) {
    const e = (0, d.getDedicatedEndpoint)();
    const t = await i.Global.languageClient.getConfigEndpoint();
    if (e && e !== t?.endpoint) {
      await i.Global.languageClient.updateConfigEndPointURL({
        endpoint: e
      });
    }
    const n = await i.Global.languageClient.extensionQuery();
    i.Global.updateCustomExtension(n);
    const r = await i.Global.languageClient.queryModels();
    h.CosyLogger.trace(`modelItems-queryModelsRes ${JSON.stringify(r)}`);
    i.Global.updateModels(r);
    (0, p.sendDataToOwnIde)({
      type: "client:init",
      data: {}
    });
  }
});
exports.eventBus.addListener(r.EventTypes.COSY_AUTH_STATUS_CHANGED, async () => {
  i.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_SYNC_LOGIN_STATUS, {
    authStatus: i.Global.authStatus
  });
  if (i.Global?.authStatus?.id) {
    (0, f.getAuthGetGrantInfos)(i.Global.authStatus.id);
  }
  (0, l.updateCosyStatusBar)();
});
exports.eventBus.addListener(r.EventTypes.SETTING_CHANGED, () => {
  (0, l.updateCosyStatusBar)();
});
exports.eventBus.addListener(r.EventTypes.REMOTE_WS_ERROR, e => {
  h.CosyLogger.error(`Remote WebSocket error for task ${e.taskId}:`, e.error);
});
exports.eventBus.addListener(r.EventTypes.REMOTE_WS_CLOSED, e => {
  h.CosyLogger.info(`Remote WebSocket closed for task ${e.taskId}`);
});
exports.eventBus.addListener(r.EventTypes.REMOTE_WS_CONNECTED, e => {
  h.CosyLogger.info(`Remote WebSocket connected for task ${e.taskId}`);
});