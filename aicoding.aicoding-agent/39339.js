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
exports.LanguageClient = undefined;
const a = o(require("./89496.js"));
const l = o(require("./71017.js"));
const c = require("./68988.js");
const u = require("./89073.js");
const d = require("./71118.js");
const _ = require("./51562.js");
const h = require("./45483.js");
const f = require("./70453.js");
const p = require("./73432.js");
const m = require("./78262.js");
const g = require("./98360.js");
const y = require("./27857.js");
const b = require("./22403.js");
const w = require("./19423.js");
const T = require("./25779.js");
const E = require("./90011.js");
const M = require("./30254.js");
const v = require("./4682.js");
const S = require("./55598.js");
const C = require("./19243.js");
const L = require("./2712.js");
const P = require("./77294.js");
const O = require("./58325.js");
const k = require("./5910.js");
const I = require("./18227.js");
const D = require("./93781.js");
const x = require("./62233.js");
const A = require("./31704.js");
const N = require("./80587.js");
const R = require("./27126.js");
const Y = require("./75109.js");
const j = require("./39727.js");
const G = require("./5712.js");
const F = require("./10460.js");
const H = require("./61615.js");
const W = require("./7137.js");
const U = require("./62481.js");
const B = require("./8777.js");
const $ = require("./12108.js");
const V = require("./77893.js");
const q = require("./70444.js");
const z = require("./28351.js");
const K = require("./25711.js");
const J = require("./68376.js");
const Q = require("./53121.js");
const X = require("./84044.js");
const Z = require("./21363.js");
const ee = require("./22314.js");
const te = require("./81069.js");
const ne = require("./37038.js");
const re = require("./45003.js");
const ie = require("./62237.js");
const se = require("./1394.js");
const oe = require("./51386.js");
const ae = require("./99028.js");
const le = require("./24106.js");
const ce = require("./76793.js");
const ue = require("./92353.js");
const de = require("./13831.js");
const _e = require("./41809.js");
const he = require("./14197.js");
const fe = require("./10159.js");
const pe = require("./84323.js");
const me = require("./73224.js");
const ge = require("./22315.js");
const ye = require("./47196.js");
class be {
  constructor() {
    this.reconnectAttempts = 0;
    this.remoteClientDisposables = new Map();
    this.remoteClients = [];
    this.languageClientStarting = false;
  }
  initialize() {
    let e = this.createWsUri();
    if (e !== "") {
      (0, c.initializeWebSocketConnection)(this, e);
    }
  }
  reconnect() {
    if (this.languageClientStarting) {
      return;
    }
    this.languageClientStarting = true;
    setTimeout(() => {
      this.languageClientStarting = false;
    }, 5000);
    let e = this.createWsUri();
    if (e !== "") {
      (0, c.initializeWebSocketConnection)(this, e);
    }
  }
  isWsOpen() {
    return this.webSocket && this.webSocket.readyState === B.OPEN;
  }
  isRemoteWsOpen(e) {
    const t = this.remoteClients.find(t => t.taskId === e)?.remoteClient;
    return t && t?.webSocket.readyState === B.OPEN;
  }
  async onInitialize() {
    let e = new u.InitializeParamsWithConfig();
    let t = (0, G.getCurrentWorkspaceFolder)();
    e.workspaceFolders = t.map(e => ({
      name: e.name,
      uri: e.uri.fsPath
    }));
    m.CosyUtils.configIdeProps(e);
    this.initializeParams = e;
    this.initializeToLanguageServer(e).then(e => {
      V.Global.experimentalFeatures = e?.experimental?.features;
      (0, J.registerInlineCompletionItemProvider)(V.Global.extensionContext);
      if (V.Global.experimentalFeatures?.["chat.default.mode"]) {
        V.Global.updateDefaultSelectedChatMode(V.Global.experimentalFeatures["chat.default.mode"]);
      }
    });
    this.connection.onNotification("textDocument/publishExperimental", e => {
      V.Global.experimentalFeatures = e?.features;
      W.CosyLogger.debug(`Cosy exprimental features: ${JSON.stringify(V.Global.experimentalFeatures)}`);
      (0, J.registerInlineCompletionItemProvider)(V.Global.extensionContext);
    });
    (0, G.fetchGlobalConfigSettings)();
    (0, G.fetchEndpointSetting)();
    this.registerOnMessageHandler(new D.ChatProcessStepCallbackHandler());
    this.registerOnMessageHandler(new _.ChatAnswerMessageHandler());
    this.registerOnMessageHandler(new h.ChatThinkMessageHandler());
    this.registerOnMessageHandler(new f.ChatFinishMessageHandler());
    this.registerOnMessageHandler(new K.ChatFilterTimeoutMessageHandler());
    this.registerOnMessageHandler(new Q.ChatDoFilteringMessageHandler());
    this.registerOnMessageHandler(new p.JavaCompletionHandler());
    this.registerOnMessageHandler(new g.AuthReportHandler());
    this.registerOnMessageHandler(new b.FakePsiListVariableHandler());
    this.registerOnMessageHandler(new H.FakePsiCandidateAnalyzeHandler());
    this.registerOnMessageHandler(new w.IdeUpdateHandler());
    this.registerOnMessageHandler(new T.ConfigChangeGlobalHandler());
    this.registerOnMessageHandler(new E.NetworkRecoverHandler());
    this.registerOnMessageHandler(new q.EndpointChangeGlobalHandler());
    this.registerOnMessageHandler(new M.ExperimentalFeaturesHandler());
    this.registerOnMessageHandler(new v.ExtensionRegisterHandler());
    this.registerOnMessageHandler(new S.RefreshModelsHandler());
    this.registerOnMessageHandler(new C.ToolInvokeHandler());
    this.registerOnMessageHandler(new L.ToolCallSyncHandler());
    this.registerOnMessageHandler(new P.NotificationErrorHandler());
    this.registerOnMessageHandler(new ue.CodeChangeApplyFinishHandler());
    this.registerOnMessageHandler(new z.TextReferenceHandler());
    this.registerOnMessageHandler(new I.UploadImageResultHandler());
    this.registerOnMessageHandler(new x.SnapshotSyncAllHandler());
    this.registerOnMessageHandler(new A.WorkingSpaceFileSyncHandler());
    this.registerOnMessageHandler(new N.MasterModeTaskStatusHandler());
    this.registerOnMessageHandler(new j.DeleteChatRecordHandler());
    this.registerOnMessageHandler(new N.MasterModeTaskStatusHandler());
    this.registerOnMessageHandler(new R.MasterModeSandboxStatusHandler());
    this.registerOnMessageHandler(new Y.MasterModeSandboxLogHandler());
    this.registerOnMessageHandler(new O.QuestModeUserTaskStatusHandler());
    this.registerOnMessageHandler(new k.QuestModeUserInprogressTaskHandler());
    this.registerOnMessageHandler(new y.ActionFlowMessageHandler());
    this.registerOnMessageHandler(new te.ChatModelQueueHandler());
    this.registerOnMessageHandler(new fe.ChatModelQueueNotificationHandler());
    this.registerOnMessageHandler(new de.ChatModelQueueAnswerStartHandler());
    this.registerOnMessageHandler(new he.ChatPublishNoticeHandler());
    const n = ee.NextEditMessageHandler.getInstance();
    this.connection.onNotification("textDocument/nextEditAction", e => {
      n.handle(e);
    });
    this.connection.onNotification("notification/file_changed", e => {
      new me.QuestWorkingSpaceFileSyncHandler().handle(e);
    });
  }
  async onInitializeRemoteWs(e, t) {
    this.reconnectAttempts = 0;
    let n = this.remoteClients.find(t => t.taskId === e)?.remoteClient;
    if (!n || !n.isWsOpen()) {
      (0, _e.sendDataToOwnIde)({
        type: $.RemoteWsEvent.CONNECTING,
        data: {
          taskId: e
        }
      });
      n = new re.RemoteWebSocketClient();
      await n.initialize(t, e);
      W.CosyLogger.info(`initializeToRemoteLanguageServer remoteEndpoint: ${t}`);
      const r = [];
      r.push(this.listenRemoteConnectionError(n));
      r.push(this.registerOnRemoteMessageHandler(n, new ie.RemoteChatAnswerMessageHandler()));
      r.push(this.registerOnRemoteMessageHandler(n, new se.RemoteToolCallSyncHandler()));
      r.push(this.registerOnRemoteMessageHandler(n, new ce.RemoteChatFinishMessageHandler()));
      const i = new oe.RemoteWorkingSpaceFileSyncHandler();
      r.push(n.connection.onNotification("notification/file_changed", e => {
        i.handle(e);
      }));
      this.remoteClientDisposables.set(e, r);
      const s = {
        taskId: e,
        remoteClient: n
      };
      const o = this.remoteClients.findIndex(t => t.taskId === e);
      if (o === -1) {
        this.remoteClients.push(s);
      } else {
        this.remoteClients[o] = s;
      }
    }
    (0, _e.sendDataToOwnIde)({
      type: $.RemoteWsEvent.CONNECTED,
      data: {
        taskId: e
      }
    });
  }
  createWsUri() {
    V.Global.updateProgress = X.UpdateProgressEnum.CreatingWS;
    let e = (0, U.readCosyInfo)();
    if (!e) {
      return "";
    }
    let t = "ws://127.0.0.1:" + e.port;
    W.CosyLogger.trace("ws uri: " + t);
    V.Global.updateProgress = X.UpdateProgressEnum.UpdatedFinish;
    return t;
  }
  async initializeToLanguageServer(e) {
    return await this.connection.sendRequest("initialize", e);
  }
  async closeWorkspace() {
    return await this.connection.sendRequest("workspace/close", this.initializeParams);
  }
  async ping() {
    return this.connection.sendRequest("ping");
  }
  async ideUpdate(e) {
    if (!this.isWsOpen()) {
      return Promise.resolve(undefined);
    }
    await this.connection.sendRequest("ide/update", e);
  }
  didChangeWorkspaceFolders(e) {
    if (this.isWsOpen()) {
      this.connection.sendRequest("workspace/didChangeWorkspaceFolders", e);
    }
  }
  didCloseDocument(e) {
    if (this.isWsOpen()) {
      this.connection.sendRequest("textDocument/didClose", e);
    }
  }
  didOpenDocument(e) {
    if (this.isWsOpen()) {
      this.connection.sendRequest("textDocument/didOpen", e);
    }
  }
  didSaveDocument(e) {
    if (this.isWsOpen()) {
      this.connection.sendRequest("textDocument/didSave", e);
    }
  }
  didCreateDocument(e) {
    if (this.isWsOpen()) {
      this.connection.sendRequest("workspace/didCreateFiles", {
        files: e
      });
    }
  }
  didDeleteDocument(e) {
    if (this.isWsOpen()) {
      this.connection.sendRequest("workspace/didDeleteFiles", {
        files: e
      });
    }
  }
  didRenameDocument(e) {
    if (this.isWsOpen()) {
      this.connection.sendRequest("workspace/didRenameFiles", {
        files: e
      });
    }
  }
  didChangeDocument(e) {
    if (this.isWsOpen()) {
      this.connection.sendRequest("textDocument/didChange", e);
    }
  }
  onCommitFiles(e) {
    if (this.isWsOpen()) {
      this.connection.sendRequest("vcs/commitFiles", e);
    }
  }
  registerOnMessageHandler(e) {
    this.connection.onRequest(e.interestedMessage(), e.handle);
  }
  registerOnRemoteMessageHandler(e, t) {
    return e.connection.onRequest(t.interestedMessage(), t.handle);
  }
  async completion(e) {
    if (this.isWsOpen()) {
      W.CosyLogger.debug(`Cosy InlineCompletion textDocument/completion.req requestId=${e.requestId}`, e);
      return await this.connection.sendRequest("textDocument/completion", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  inlineEdit(e) {
    if (this.isWsOpen()) {
      W.CosyLogger.debug(`Cosy InlineEdit textDocument/nextEditAction requestId=${e.requestId}`, e);
      this.connection.sendRequest("textDocument/inlineEdit", e);
    }
  }
  willChangeTextDocument(e) {
    if (this.isWsOpen()) {
      this.connection.sendRequest("textDocument/willChange", e);
    }
  }
  preCompletion(e) {
    if (this.isWsOpen()) {
      if (this.lastPreCompletionPosition?.character !== e.position?.character || this.lastPreCompletionPosition?.line !== e.position?.line || this.lastPreCompletionUri !== e.textDocument?.uri) {
        this.lastPreCompletionPosition = e.position;
        this.lastPreCompletionUri = e.textDocument?.uri;
        this.connection.sendRequest("textDocument/preCompletion", e);
      }
    }
  }
  async settingsChange(e) {
    if (!this.isWsOpen()) {
      return Promise.resolve();
    }
  }
  async sendStatistics(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("statistics/general", e);
    } else {
      return Promise.resolve();
    }
  }
  async sendChatLike(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("chat/like", e);
    } else {
      return Promise.resolve();
    }
  }
  async sendChatFeedbackDisLike(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("feedback/submit", e);
    } else {
      return Promise.resolve({
        success: false
      });
    }
  }
  async getConfigGlobal() {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("config/getGlobal", {});
    } else {
      return Promise.resolve({
        proxyMode: "system",
        httpProxy: "",
        terminalRunMode: "askEveryTime",
        commandDenyList: "rm,mv,sudo,wget,curl,chown",
        commandAllowList: "",
        mcpAutoRun: "disable",
        webToolsExecutionMode: "Ask every time",
        askModeUseTools: "true",
        questModeEnable: "enable"
      });
    }
  }
  async updateConfigGlobal(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("config/updateGlobal", e);
    } else {
      return Promise.resolve();
    }
  }
  async updateConfigEndPointURL(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("config/updateEndpoint", e);
    } else {
      return Promise.resolve();
    }
  }
  async getConfigEndpoint() {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("config/getEndpoint", {});
    } else {
      return Promise.resolve({
        endpoint: ""
      });
    }
  }
  async dataPolicySign() {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("dataPolicy/sign");
    } else {
      return Promise.resolve();
    }
  }
  async dataPolicyCancel() {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("dataPolicy/cancel");
    } else {
      return Promise.resolve();
    }
  }
  async dataPolicyQuery() {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("dataPolicy/query");
    } else {
      return Promise.resolve();
    }
  }
  async sendSystemEvent(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("chat/systemEvent", e);
    } else {
      return Promise.resolve();
    }
  }
  async authLogin({
    userName: e,
    loginType: t,
    accessKey: n,
    secretKey: r,
    orgId: i,
    personalToken: s,
    regionEnv: o,
    loginDedicatedType: a
  }) {
    if (!this.isWsOpen()) {
      return Promise.resolve(undefined);
    }
    let l = {};
    switch (t) {
      case $.LoginType.AK_SK:
        l = {
          loginType: t,
          accessKey: n,
          secretKey: r,
          orgId: i
        };
        break;
      case $.LoginType.PERSONAL_TOKEN:
        l = {
          loginType: t,
          personalToken: s,
          orgId: i
        };
        break;
      case $.LoginType.NAME_ONLY:
        l = {
          loginType: t,
          userName: e
        };
    }
    if (o) {
      l.regionEnv = o;
    }
    if (a) {
      l.loginDedicatedType = a;
    }
    return this.connection.sendRequest("auth/login", l);
  }
  async authLogout() {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("auth/logout", {});
    } else {
      return Promise.resolve(undefined);
    }
  }
  async authStatus(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("auth/status", e === undefined ? {} : e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async authGetGrantInfos({
    accessKey: e,
    secretKey: t,
    personalToken: n,
    userId: r,
    regionEnv: i
  }) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("auth/grantInfosWrap", {
        accessKey: e,
        secretKey: t,
        personalToken: n,
        userId: r,
        regionEnv: i
      });
    } else {
      return Promise.resolve({
        accountInfo: []
      });
    }
  }
  async switchAccount({
    userId: e,
    orgId: t
  }) {
    if (!this.isWsOpen()) {
      return Promise.resolve(undefined);
    }
    this.connection.sendRequest("auth/switchAccount", t ? {
      userId: e,
      orgId: t
    } : {
      userId: e
    });
  }
  async chatAsk(e) {
    if (!this.isWsOpen()) {
      return Promise.resolve(undefined);
    }
    if (await (0, d.verifyAuthStatusBeforeChatAsk)(e)) {
      return Promise.resolve(undefined);
    }
    const t = V.Global.selectedChatMode;
    if (!e.mode && t) {
      e.mode = t;
    }
    if (!e.extra?.modelConfig) {
      const n = (e.sessionType === ne.SessionTypeEnum.INLINE ? ne.SessionTypeEnum.INLINE : (0, F.getModelsKeyByChatMode)(t)) || e.sessionType;
      const r = V.Global.models?.[n]?.find(e => e.selected);
      if (r) {
        e.extra = {
          ...e.extra,
          modelConfig: {
            key: r.key
          }
        };
      }
    }
    if (e.pluginPayloadConfig) {
      e.pluginPayloadConfig.isEnableProjectRule = true;
    } else {
      e.pluginPayloadConfig = {
        isEnableProjectRule: true
      };
    }
    const n = a.window.activeTextEditor?.document.uri.fsPath;
    if (n) {
      if (e.pluginPayloadConfig) {
        e.pluginPayloadConfig.currentFilePath = n;
      } else {
        e.pluginPayloadConfig = {
          currentFilePath: n
        };
      }
    }
    const r = a.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.isEnableAutoMemory);
    const i = a.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewAskModeUseTools);
    if (e.pluginPayloadConfig) {
      e.pluginPayloadConfig.isEnableAskAgent = i;
      e.pluginPayloadConfig.isEnableAutoMemory = !!r;
    } else {
      e.pluginPayloadConfig = {
        isEnableAskAgent: i,
        isEnableAutoMemory: !!r
      };
    }
    if (e.chatContext && !e.chatContext.preferredLanguage) {
      e.chatContext.preferredLanguage = (0, G.getPreferredLanguage)(Z.SettingKey.PreferredLanguageForAIResponse);
    } else {
      e.chatContext ||= {
        preferredLanguage: (0, G.getPreferredLanguage)(Z.SettingKey.PreferredLanguageForAIResponse)
      };
    }
    e.closeTypewriter = true;
    if (e.sessionType === ne.SessionTypeEnum.QUEST && e.mode === ae.ChatModeEnum.DESIGN) {
      (0, pe.handleNewEditSubmit)();
      V.Global.startQuestSession(e.sessionId);
    }
    if (e.sessionType === ne.SessionTypeEnum.QUEST) {
      const t = e.references;
      const n = a.workspace.workspaceFolders;
      const r = n && n.length > 0 ? n[0].uri.fsPath : null;
      const i = e => r && e.startsWith(r) ? l.relative(r, e) : e;
      const s = (t, n) => {
        if (t.length > 0) {
          if (e.extra?.context) {
            e.extra.context = [...e.extra.context, ...t];
          } else {
            e.extra = {
              ...e.extra,
              context: t
            };
          }
          W.CosyLogger.info(`${n}Contexts${JSON.stringify(t)}`);
        }
      };
      const o = V.Global.customExtension?.contextProviders?.find(e => e.name === "file");
      if (o && t && t.length > 0) {
        const e = [];
        for (const n of t) {
          if (n.value instanceof a.Uri && n.id === "vscode.file") {
            const t = n.value;
            const r = t.fsPath;
            const s = i(r);
            e.push({
              ...o,
              uri: t.toString(),
              path: r,
              relativePath: s,
              ext: "." + r.split(".").pop(),
              isSelection: true,
              fileType: t.path.split(".").pop(),
              type: "file",
              id: r,
              selectedItem: {
                name: r.replace(/^.*[\\\/]/, ""),
                identifier: r
              }
            });
          }
        }
        s(e, "file");
      }
      const c = V.Global.customExtension?.contextProviders?.find(e => e.name === "folder");
      if (c && t && t.length > 0) {
        const e = [];
        for (const n of t) {
          if (n.value instanceof a.Uri && n.id === "vscode.folder") {
            const t = n.value.fsPath;
            const r = i(t);
            e.push({
              ...c,
              content: t,
              relativePath: r,
              type: "folder",
              id: t,
              selectedItem: {
                name: t.replace(/^.*[\\\/]/, ""),
                identifier: t
              }
            });
          }
        }
        s(e, "folder");
      }
    }
    if (e.sessionType === ne.SessionTypeEnum.QUEST) {
      let t = {
        chatTask: le.ChatTaskEnum.FREE_INPUT,
        features: "",
        mode: e.mode || "long_running",
        sessionType: e.sessionType
      };
      if (e.sessionId) {
        t.sessionId = e.sessionId;
      }
      if (e.extra?.context) {
        t.contexts = JSON.stringify(e.extra.context.map(e => ({
          identifier: e.identifier,
          name: e.name,
          sourceType: e.sourceType
        })));
      } else {
        t.contexts = "";
      }
      (0, ge.asyncSendStatistics)(e.requestId, ye.StatEventType.CHAT_TRIGGER_FREE_INPUT, t);
    }
    this.connection.sendRequest("chat/ask", e);
  }
  async replyRequest(e, t) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("chat/replyRequest", t);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async stopChat(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("chat/stop", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async applyCode(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("chat/codeChange/apply", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async listAllSessions() {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("chat/listAllSessions");
    } else {
      return Promise.resolve([]);
    }
  }
  async getSessionById(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("chat/getSessionById", {
        sessionId: e
      });
    } else {
      return Promise.resolve(undefined);
    }
  }
  async deleteSessionById(e) {
    if (!this.isWsOpen()) {
      return Promise.resolve();
    }
    this.connection.sendRequest("chat/deleteSessionById", {
      sessionId: e
    });
  }
  async clearAllSessions() {
    if (!this.isWsOpen()) {
      return Promise.resolve();
    }
    this.connection.sendRequest("chat/clearAllSessions");
  }
  async deleteChatById(e, t) {
    if (!this.isWsOpen()) {
      return Promise.resolve();
    }
    this.connection.sendRequest("chat/deleteChatById", {
      sessionId: e,
      requestId: t
    });
  }
  async getProfilePageUrl(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("auth/profile/getUrl", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getProfileGlobalConfig(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("auth/profile/getGlobalConfig", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async sendIssueReportFeedback(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("system/reportDiagnosisLog", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async updateProfilePage(e) {
    if (!this.isWsOpen()) {
      return Promise.resolve(undefined);
    }
    this.connection.sendRequest("auth/profile/update", e);
  }
  async generateLoginUrl() {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("login/generateUrl");
    } else {
      return Promise.resolve();
    }
  }
  async extensionQuery() {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("extension/query");
    } else {
      return Promise.resolve();
    }
  }
  async queryModels() {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("config/queryModels");
    } else {
      return Promise.resolve(undefined);
    }
  }
  async sendAuthCallback({
    tokenString: e,
    nonce: t,
    auth: n
  }) {
    if (!this.isWsOpen()) {
      return Promise.resolve();
    }
    this.connection.sendRequest("login/auth_callback", {
      tokenString: e,
      nonce: t,
      auth: n
    });
  }
  generateCommitMsg(e) {
    return this.connection.sendRequest("commitMsg/generate", e);
  }
  async uploadImage(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("image/upload", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async gitContextSubMenuOptions(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("extension/contextProvider/loadComboBoxItems", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getContextSubMenuTeamDocsOptions(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("kb/list", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getSnapShotList(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("snapshot/listBySession", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getSnapShotWorkSpaceFileList(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("workingSpaceFile/listBySnapshot", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async updateWorkSpaceSnapShotStatus(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("snapshot/operate", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async updateWorkSpaceFileStatus(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("workingSpaceFile/operate", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getWorkingSpaceFileFullContent(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("workingSpaceFile/getFullContent", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getWorkingSpaceFileLastStableContent(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("workingSpaceFile/getLastStableContent", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getWorkingSpaceFileBaseMd5(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("workingSpaceFile/getBaseMd5", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async approveToolCall(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("tool/call/approve", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async sendToolInvokeResult(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("tool/invokeResult", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getToolCallResults(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("tool/call/results", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async stopSession(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("chat/stopSession", {
        sessionId: e
      });
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getCurrentActiveSession() {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("session/getCurrent", {});
    } else {
      return Promise.resolve(undefined);
    }
  }
  async killGoProcess() {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("exit", {});
    } else {
      return Promise.resolve(undefined);
    }
  }
  async changeTerminalRunMode(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("config/updateGlobalTerminalRunMode", e);
    } else {
      return Promise.resolve();
    }
  }
  async updateConfigMcpAutoRun(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("config/updateGlobalMcpAutoRun", e);
    } else {
      return Promise.resolve();
    }
  }
  async updateConfigWebAutoRun(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("config/updateGlobalWebToolsAutoExecute", e);
    } else {
      return Promise.resolve();
    }
  }
  async createRemoteWebsocket(e) {
    if (!this.isWsOpen()) {
      return;
    }
    W.CosyLogger.info(`createRemoteWebsocket taskId: ${e.taskId}`);
    let t = {
      endpoint: ""
    };
    try {
      t = await this.connection.sendRequest("task/websocketEndpoint", e);
      W.CosyLogger.info(`getRemoteWebsocketEndpoint result: ${t.endpoint}`);
      if (!t.endpoint) {
        throw new Error("Failed to get remote WebSocket endpoint");
      }
      await this.onInitializeRemoteWs(e.taskId, t.endpoint);
    } catch (t) {
      W.CosyLogger.error(`Failed to initialize remote WebSocket for taskId ${e.taskId}: ${t.message || t}`);
      (0, _e.sendDataToOwnIde)({
        type: $.RemoteWsEvent.ERROR,
        data: {
          taskId: e.taskId,
          error: t.message || t
        }
      });
    }
  }
  async closeRemoteWebsocket(e) {
    const {
      taskId: t
    } = e;
    this.getValidRemoteClient(t).dispose();
    this.remoteClientDisposables.get(t)?.forEach(e => e.dispose());
    this.remoteClientDisposables.delete(t);
  }
  async createMasterModeTask(e) {
    if (this.isWsOpen()) {
      W.CosyLogger.info(`createMasterModeTask params: ${JSON.stringify(e)}`);
      return this.connection.sendRequest("task/create", e);
    } else {
      return Promise.resolve();
    }
  }
  async getMasterModeTaskList(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("task/list", e);
    } else {
      return Promise.resolve();
    }
  }
  async getMasterModeTaskListForUser() {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("task/user/stats", {});
    } else {
      return Promise.resolve();
    }
  }
  async askRemoteAgent(e) {
    const {
      taskId: t,
      sessionId: n,
      value: r,
      references: i,
      requestId: s = ""
    } = e;
    const o = this.getValidRemoteClient(t);
    const l = {
      sessionType: "master",
      mode: "long_running",
      chatTask: le.ChatTaskEnum.FREE_INPUT,
      sessionId: n,
      requestId: s || m.CosyUtils.generateUUID(),
      source: 1,
      stream: true,
      isReply: false,
      taskDefinitionType: "system",
      questionText: r,
      chatContext: {
        text: r,
        preferredLanguage: (0, G.getPreferredLanguage)(Z.SettingKey.PreferredLanguageForAIResponse)
      }
    };
    const c = V.Global.customExtension?.contextProviders?.find(e => e.name === "file");
    if (c && i && i.length > 0) {
      const e = [];
      for (const t of i) {
        if (t.value instanceof a.Uri && t.id === "vscode.file") {
          const n = t.value.fsPath;
          e.push({
            ...c,
            isSelection: true,
            type: "file",
            id: n,
            selectedItem: {
              name: n.replace(/^.*[\\\/]/, ""),
              identifier: n
            }
          });
        }
      }
      if (e.length > 0) {
        if (l.extra?.context) {
          l.extra.context = [...l.extra.context, ...e];
        } else {
          l.extra = {
            context: e
          };
        }
      }
    }
    const u = V.Global.customExtension?.contextProviders?.find(e => e.name === "folder");
    if (u && i && i.length > 0) {
      const e = [];
      for (const t of i) {
        if (t.value instanceof a.Uri && t.id === "vscode.folder") {
          const n = t.value.fsPath;
          e.push({
            ...u,
            type: "folder",
            id: n,
            selectedItem: {
              name: n,
              identifier: n
            }
          });
        }
      }
      if (e.length > 0) {
        if (l.extra?.context) {
          l.extra.context = [...l.extra.context, ...e];
        } else {
          l.extra = {
            context: e
          };
        }
      }
    }
    if (l.extra) {
      l.extra.modelConfig = {
        key: "idealab_claude_sonnet4"
      };
    } else {
      l.extra = {
        modelConfig: {
          key: "idealab_claude_sonnet4"
        }
      };
    }
    if (l.pluginPayloadConfig) {
      l.pluginPayloadConfig.isEnableProjectRule = true;
    } else {
      l.pluginPayloadConfig = {
        isEnableProjectRule: true
      };
    }
    const d = a.workspace.getConfiguration("app").get(Z.SettingKey.isEnableAutoMemory);
    const _ = a.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewAskModeUseTools);
    if (l.pluginPayloadConfig) {
      l.pluginPayloadConfig.isEnableAskAgent = _;
      l.pluginPayloadConfig.isEnableAutoMemory = !!d;
    } else {
      l.pluginPayloadConfig = {
        isEnableAskAgent: _,
        isEnableAutoMemory: !!d
      };
    }
    l.closeTypewriter = true;
    return await o.connection.sendRequest("chat/ask", l);
  }
  async updateMasterModeTask(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("task/update", e);
    } else {
      return Promise.resolve();
    }
  }
  async getMasterModeTaskById(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("task/getById", e);
    } else {
      return Promise.resolve();
    }
  }
  async updateMasterModeTaskStatus(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("task/update/status", e);
    } else {
      return Promise.resolve();
    }
  }
  async deleteMasterModeTask(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("task/delete", e);
    } else {
      return Promise.resolve();
    }
  }
  async startMasterModeTask(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("task/execute", e);
    } else {
      return Promise.resolve();
    }
  }
  async getMasterModeTaskReport(e) {
    if (this.isWsOpen()) {
      W.CosyLogger.info(`getMasterModeTaskReport taskId: ${e.task_id}`);
      return this.connection.sendRequest("task/report/content", e);
    } else {
      return Promise.resolve();
    }
  }
  async getMasterModeTaskReportChanges(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("task/fileChanges/content", e);
    } else {
      return Promise.resolve();
    }
  }
  async writeMasterModeDesign(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("task/design/update", e);
    } else {
      return Promise.resolve();
    }
  }
  async getMasterModeDesign(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("task/design/content", e);
    } else {
      return Promise.resolve();
    }
  }
  async getMasterModeSandboxLog(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("task/boot/log", e);
    } else {
      return Promise.resolve();
    }
  }
  async getTaskActionFlow(e) {
    if (this.isWsOpen()) {
      return this.connection.sendRequest("task/actionFlow/content", e);
    } else {
      return Promise.resolve();
    }
  }
  getValidRemoteClient(e) {
    if (!this.isRemoteWsOpen(e)) {
      throw new Error("No active remote link found for task");
    }
    return this.remoteClients.find(t => t.taskId === e).remoteClient;
  }
  async getRemoteSessionRecords(e) {
    const {
      sessionId: t,
      pageSize: n,
      pageNumber: r
    } = e;
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("session/getRemoteRecords", {
        sessionId: t,
        pageSize: n,
        pageNumber: r
      });
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getRemoteSessionMessages(e) {
    const {
      sessionId: t,
      pageSize: n,
      pageNumber: r
    } = e;
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("session/getRemoteMessages", {
        sessionId: t,
        pageSize: n,
        pageNumber: r
      });
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getRemoteAgentFile(e) {
    const {
      taskId: t,
      fileId: n,
      isRemote: r
    } = e;
    const i = r ? this.getValidRemoteClient(t).connection : this.connection;
    const s = decodeURIComponent(n);
    return await i.sendRequest("workingSpaceFile/getFile", {
      fileId: s
    });
  }
  async notifyAgent(e) {
    const {
      taskId: t,
      sessionId: n,
      requestId: r,
      noticeType: i,
      isRemote: s
    } = e;
    const o = s ? this.getValidRemoteClient(t).connection : this.connection;
    W.CosyLogger.info(`notifyAgent taskId: ${t}, noticeType: ${i}, requestId: ${r}, sessionId: ${n}`);
    return await o.sendRequest("agents/master/sendNotice", e);
  }
  async cancelMasterModeTask(e) {
    const {
      taskId: t,
      sessionId: n,
      requestId: r,
      isRemote: i
    } = e;
    const s = i ? this.getValidRemoteClient(t).connection : this.connection;
    W.CosyLogger.info(`cancelMasterModeTask taskId: ${t}, sessionId: ${n}, requestId: ${r}`);
    return await s.sendRequest("chat/stop", {
      sessionId: n,
      requestId: r
    });
  }
  async getRemoteFileChangesList(e) {
    const {
      taskId: t,
      sessionId: n,
      isRemote: r
    } = e;
    const i = r ? this.getValidRemoteClient(t).connection : this.connection;
    return await i.sendRequest("remote/fileChanges/list", {
      sessionId: n
    });
  }
  async getRemoteAgentFileChange(e) {
    const {
      taskId: t,
      sessionId: n,
      fileId: r,
      isRemote: i
    } = e;
    const s = i ? this.getValidRemoteClient(t).connection : this.connection;
    const o = decodeURIComponent(r);
    return await s.sendRequest("remote/fileChanges/get", {
      sessionId: n,
      fileId: o
    });
  }
  listenRemoteConnectionError(e) {
    return e.onError(({
      error: t
    }) => {
      if (this.reconnectAttempts >= be.MAX_RECONNECT_ATTEMPTS) {
        const n = `Exceeded max reconnect attempts (${be.MAX_RECONNECT_ATTEMPTS}). Stop trying to reconnect. Last error: ${t.message}`;
        (0, _e.sendDataToOwnIde)({
          type: $.RemoteWsEvent.ERROR,
          data: {
            taskId: e.taskId,
            error: n
          }
        });
        return;
      }
      this.reconnectAttempts += 1;
      (0, _e.sendDataToOwnIde)({
        type: $.RemoteWsEvent.CONNECTING,
        data: {
          taskId: e.taskId,
          attempts: this.reconnectAttempts
        }
      });
      W.CosyLogger.info(`listenRemoteConnectionError taskId: ${e.taskId}, attempts: ${this.reconnectAttempts}`);
      const n = this.reconnectAttempts * 1000;
      setTimeout(() => {
        e.reconnect().then(() => {
          (0, _e.sendDataToOwnIde)({
            type: $.RemoteWsEvent.CONNECTED,
            data: {
              taskId: e.taskId
            }
          });
        });
      }, n);
    });
  }
  async chatResume(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("chat/receive/notice", e);
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getWikiStatus() {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("wiki/getStatus", {});
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getWikiCatalogs() {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("wiki/getCatalogs", {});
    } else {
      return Promise.resolve(undefined);
    }
  }
  async getWikiContent(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("wiki/getContent", {
        catalog_id: e
      });
    } else {
      return Promise.resolve(undefined);
    }
  }
  async pauseWikiGeneration() {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("wiki/pauseGenerate", {});
    } else {
      return Promise.resolve(undefined);
    }
  }
  async startWikiGeneration() {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("wiki/startGenerate", {});
    } else {
      return Promise.resolve(undefined);
    }
  }
  async regenerateWikiContent(e) {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("wiki/regenerateContent", {
        catalog_id: e
      });
    } else {
      return Promise.resolve(undefined);
    }
  }
  async doNotRemaindThisMonth() {
    if (this.isWsOpen()) {
      return await this.connection.sendRequest("chat/quota/doNotRemindAgain", {});
    } else {
      return Promise.resolve(undefined);
    }
  }
}
exports.LanguageClient = be;
be.MAX_RECONNECT_ATTEMPTS = 5;