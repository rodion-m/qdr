Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ProfileClient = undefined;
const r = require("./74389.js");
const i = require("./63145.js");
const s = require("./88007.js");
const o = require("./10429.js");
const a = require("./50615.js");
const l = require("./8777.js");
class c {
  constructor() {
    this.isWebSocketConnecting = false;
    this.wsUri = "";
  }
  async initialize(e) {
    this.wsUri = e;
    await this.initializeConnection(e);
  }
  async reconnect() {
    if (!this.isWebSocketConnecting) {
      await this.initializeConnection(this.wsUri);
    }
  }
  isWsOpen() {
    return this.webSocket && this.webSocket.readyState === l.OPEN;
  }
  dispose() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = undefined;
    }
    if (this.webSocket) {
      this.webSocket.close();
    }
    this.isWebSocketConnecting = false;
  }
  async initializeConnection(e) {
    return new Promise((t, n) => {
      try {
        let i = new l.WebSocket(e, {
          handshakeTimeout: 10000
        });
        const s = setTimeout(() => {
          if (i.readyState !== l.OPEN) {
            i.close();
            this.isWebSocketConnecting = false;
            n(new Error("WebSocket connection timeout"));
          }
        }, 60000);
        if (this.webSocket) {
          this.dispose();
        }
        i.onopen = () => {
          clearTimeout(s);
          const e = (0, a.toSocket)(i);
          const n = new a.WebSocketMessageReader(e);
          const o = new a.WebSocketMessageWriter(e);
          const u = (0, r.createMessageConnection)(n, o);
          this.isWebSocketConnecting = true;
          this.heartbeatInterval = setInterval(() => {
            if (i && i.readyState === l.OPEN) {
              i.ping(c.PING_BUFFER);
            }
          }, c.HEARTBEAT_INTERVAL);
          u.listen();
          u.onError(e => {
            if (this.heartbeatInterval) {
              clearInterval(this.heartbeatInterval);
              this.heartbeatInterval = undefined;
            }
            this.isWebSocketConnecting = false;
          });
          u.onClose(e => {
            if (this.heartbeatInterval) {
              clearInterval(this.heartbeatInterval);
              this.heartbeatInterval = undefined;
            }
            this.isWebSocketConnecting = false;
          });
          this.connection = u;
          this.webSocket = i;
          this.onInitialize();
          t();
        };
        i.onerror = e => {
          clearTimeout(s);
          this.isWebSocketConnecting = false;
          n(e);
        };
      } catch (e) {
        this.isWebSocketConnecting = false;
        n(e);
      }
    });
  }
  async onInitialize() {
    this.registerOnMessageHandler(new i.ProfileSendNotificationHandler());
    this.registerOnMessageHandler(new s.ProfileUpdateCommandOfficialOrderEndHandler());
    this.registerOnMessageHandler(new o.ProfileUpdateDataPolicyHandler());
  }
  registerOnMessageHandler(e) {
    this.connection.onRequest(e.interestedMessage(), e.handle);
  }
  async webviewOpenUrl(e) {
    if (!this.isWsOpen()) {
      return Promise.resolve(undefined);
    }
    this.connection.sendRequest("webview/openUrl", {
      url: e
    });
  }
  async webviewProfileUpdateDataPolicy(e) {
    if (!this.isWsOpen()) {
      return Promise.resolve(undefined);
    }
    this.connection.sendRequest("webview/profile/update/dataPolicy", {
      agree: e
    });
  }
  async webviewProfileUpdateCommandOfficialOrderEnd(e) {
    if (!this.isWsOpen()) {
      return Promise.resolve(undefined);
    }
    this.connection.sendRequest("webview/profile/update/command/officialOrderEnd", {
      agree: e
    });
  }
  async webviewMemoryCount(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/memory/count", {
        UserId: e
      });
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewMemoryList(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/memory/list", {
        UserId: e.UserId,
        page: e.page,
        pageSize: e.pageSize,
        workspacePath: e.workspacePath
      });
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewMemoryDelete(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/memory/delete", {
        ids: e
      });
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewMcpSettingListServers(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/mcpSetting/listServers", {
        page: e.page,
        pageSize: e.pageSize
      });
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewMcpSettingOverview() {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/mcpSetting/overview");
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewMcpMarketListRecommended() {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/mcpMarket/listRecommended");
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewMcpMarketSearchMarket(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/mcpMarket/searchMarket", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewMcpMarketInstall(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/mcpMarket/install", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewMcpMarketInstallWithEnv(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/mcpMarket/installWithEnv", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewMcpSettingConfigServer(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/mcpSetting/configServer", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewMcpSettingAddServer(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/mcpSetting/addServer", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewMcpSettingUpdateServer(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/mcpSetting/updateServer", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewMcpSettingVerify(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/mcpSetting/verify", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewProjectRuleAdd(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/projectRule/add", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewProjectRuleEdit(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/projectRule/edit", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewProjectRuleDelete(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/projectRule/delete", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewProjectRuleFindByName(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/projectRule/getByName", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async webviewProjectRuleList(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/projectRule/list", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async fetchCodebaseStatus(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/settings/codebase/fetchStatus", e);
    } else {
      return Promise.resolve();
    }
  }
  async updateCodebaseStatus(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/settings/codebase/updateStatus", e);
    } else {
      return Promise.resolve();
    }
  }
  async startCodebaseIndex(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/settings/codebase/startIndex", e);
    } else {
      return Promise.resolve();
    }
  }
  async cancelCodebaseIndex(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("webview/settings/codebase/cancelIndex", e);
    } else {
      return Promise.resolve();
    }
  }
}
exports.ProfileClient = c;
c.PING_BUFFER = "Ping";
c.HEARTBEAT_INTERVAL = 120000;