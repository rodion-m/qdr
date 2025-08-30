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
var a = this && this.__importDefault || function (e) {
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
exports.activate = async function (e) {
  let t = (0, N.getExtensionVersion)(e.extension.packageJSON);
  p.Global.extensionContext = e;
  p.Global.secretStorage = e.secrets;
  p.Global.restoreIdeDiffApplyFileMap();
  if (((0, ke.isQIDE)() || (0, ke.isLingmaIDE)()) && l.workspace.workspaceFolders) {
    await l.commands.executeCommand("workbench.action.focusAuxiliaryBar");
  }
  p.Global.selectedChatMode = e.globalState.get(S.Constants.GLOBAL_STATE_SELECTED_CHAT_MODE) || e.globalState.get(S.Constants.GLOBAL_STATE_DEFAULT_SELECTED_CHAT_MODE) || le.ChatModeEnum.CHAT;
  (0, $.detectRunModel)();
  L.CosyLogger.info(`Qoder [version: ${t}, lang: ${l.env.language}, platform: ${process.platform}, arch: ${process.arch}, appName=${l.env.appName}, runMode: ${p.Global.runMode}, extensionKind=${e.extension.extensionKind}, remoteName=${l.env.remoteName}, wsl=${process.env.WSL_DISTRO_NAME}, remoteContainers=${process.env.REMOTE_CONTAINERS}, extensionMode=${e.extensionMode}] is starting now!`);
  let n = ae.CosyConfig.getCosyBinPath();
  let r = ae.CosyConfig.getCosyDataPath();
  try {
    if (u.default.existsSync(n)) {
      L.CosyLogger.info(`cosyBinPath: ${n}, cosyDataPath: ${r}`);
      je = true;
    } else {
      const e = c.default.join(l.env.appRoot, "resources", "bin");
      L.CosyLogger.info(`cosyBinPath: ${e}, cosyDataPath: ${r}`);
      je = false;
    }
  } catch (e) {
    const t = c.default.join(l.env.appRoot, "resources", "bin");
    L.CosyLogger.info(`cosyBinPath: ${t}, cosyDataPath: ${r}`);
    je = false;
  }
  if (p.Global.runMode === X.VscodeRunMode.LOCAL) {
    (0, $.initLocalMachineVariables)(e.secrets);
  }
  p.Global.extensionContext.workspaceState.update("lastInputValuesIndex", undefined);
  y.CosyUtils.checkUpdateAndStartAsync();
  let i = l.languages.registerCompletionItemProvider({
    pattern: "**"
  }, new ce.CosyCompletionProvider());
  e.subscriptions.push(i);
  e.subscriptions.push(l.commands.registerCommand(f.Commands.COSY_ON_LOACLMODEL_COMPLETIONITEM_SELECTED, (...e) => {
    new Y.LoaclModelCompletionItemSelectedHandler().executeCMD(...e);
  }));
  e.subscriptions.push(l.workspace.onDidChangeWorkspaceFolders(e => {
    L.CosyLogger.info(`Workspace folder changed: ${JSON.stringify(e)}`);
    p.Global.languageClient.didChangeWorkspaceFolders({
      event: {
        added: e.added.map(e => ({
          name: e.name,
          uri: e.uri.fsPath
        })),
        removed: e.removed.map(e => ({
          name: e.name,
          uri: e.uri.fsPath
        }))
      }
    });
  }));
  if ((0, te.getFeature)("enableCommitMsg")) {
    const t = new ye.SourceControl();
    e.subscriptions.push(t);
  }
  e.subscriptions.push(l.commands.registerCommand("aicode.acceptPreviewElements", async e => {
    const t = e.find(e => e.kind === "element");
    if (t && p.Global.cosyPanel) {
      p.Global.postMessageToWebView(U.WebViewMessageTypes.MSG_TYPE_ADD_TO_INPUT, {
        element: t
      });
    }
  }));
  e.subscriptions.push(l.commands.registerCommand("aicoding.terminal.addToChat", async e => {
    const t = l.window.activeTerminal;
    if (!t) {
      return;
    }
    const n = t.selection;
    const r = t.selectionRange;
    if (n && r) {
      p.Global.postMessageToWebView(U.WebViewMessageTypes.MSG_TYPE_ADD_TO_INPUT_FROM_TERMINAL, {
        selection: n,
        selectionRange: {
          startLineNumber: r.start.line + 1,
          endLineNumber: r.end.line + 1,
          startColumn: r.start.character + 1,
          endColumn: r.end.character + 1
        }
      });
    }
  }));
  Ge(e);
  Fe(e);
  (function (e) {
    if (!(0, ke.isOwnIDE)()) {
      return;
    }
    const t = new Se.CosyInlineEditProvider(e);
    let n = l.languages.registerInlineEditProvider({
      scheme: "file"
    }, t);
    p.Global.lastInlineEditProvider = t;
    e.subscriptions.push(l.commands.registerCommand(f.Commands.COSY_ACCEPT_INLINE_EDIT, async (e, n) => {
      L.CosyLogger.trace(`Edit accepted, requesetID: ${n.requestId}`);
      e.accepted = true;
      (0, Pe.reportInlineEditAcceptEvent)(e);
      p.Global.isInlineEditDisposed = false;
      await t.handleEditAccepted();
    }));
    e.subscriptions.push(l.commands.registerCommand(f.Commands.COSY_DISPOSE_INLINE_EDIT, async (e, n) => {
      L.CosyLogger.trace(`Edit rejected, requesetID: ${n.requestId}`);
      e.accepted = false;
      (0, Pe.reportInlineEditDisposeEvent)(e);
      p.Global.isInlineEditDisposed = true;
      const r = l.window.activeTextEditor;
      if (r && r.document.uri.fsPath === e.uri && p.Global.lastInlineEditProvider) {
        Ce.NextEditTriggerManager.getInstance(Le.triggerCenter, p.Global.lastInlineProvider, p.Global.lastInlineEditProvider).recordCancel(r.document, r.selection.active);
      }
      await t.handleEditRejected(e);
    }));
    e.subscriptions.push(n);
  })(e);
  const s = l.languages.registerCodeLensProvider("*", new h.CosyCodelensProvider());
  e.subscriptions.push(s);
  const o = l.languages.registerCodeActionsProvider("*", new M.CosyCodeActionProvider());
  e.subscriptions.push(o);
  const a = l.languages.registerHoverProvider({
    pattern: "**"
  }, new v.CosyHoverProvider());
  e.subscriptions.push(a);
  const se = new g.MainPanelReactViewProvider(e.extensionUri);
  p.Global.cosyPanel = se;
  e.subscriptions.push(l.window.registerWebviewViewProvider("Qoder.Chat", se, {
    webviewOptions: {
      retainContextWhenHidden: true
    }
  }));
  (0, $.bindSettingsToGlobal)();
  (0, ie.getDedicatedEndpoint)();
  ae.CosyConfig.getCosyBinParentPath();
  let _e = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.HttpProxyMode);
  let he = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.HttpProxy);
  let pe = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.TerminalRunMode);
  let we = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewCommandAllowList);
  let Te = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewCommandDenyList);
  let Ee = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewMcpToolsInAgentMode);
  let Me = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewAskModeUseTools);
  let ve = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.WebToolsExecutionMode);
  let We = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.DisplayLanguage);
  let Ue = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.QuestEnable);
  let Be = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.isEnableAutoMemory);
  let $e = (0, Re.getPreferredLanguage)(Z.SettingKey.PreferredLanguageForAIResponse);
  l.workspace.onDidChangeConfiguration(async e => {
    if (e.affectsConfiguration(Z.Settings.CONFIG_KEY)) {
      (0, $.bindSettingsToGlobal)();
      let e = false;
      let t = false;
      if (_e !== l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.HttpProxyMode)) {
        _e = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.HttpProxyMode);
        e = true;
      }
      if (he !== l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.HttpProxy)) {
        he = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.HttpProxy);
        e = true;
      }
      if (pe !== l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.TerminalRunMode)) {
        pe = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.TerminalRunMode);
        e = true;
      }
      if (we !== l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewCommandAllowList)) {
        we = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewCommandAllowList);
        e = true;
      }
      if (Te !== l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewCommandDenyList)) {
        Te = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewCommandDenyList);
        e = true;
      }
      if (Ee !== l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewMcpToolsInAgentMode)) {
        Ee = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewMcpToolsInAgentMode);
        e = true;
      }
      if (Me !== l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewAskModeUseTools)) {
        Me = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.NewAskModeUseTools);
        e = true;
      }
      if (ve !== l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.WebToolsExecutionMode)) {
        ve = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.WebToolsExecutionMode);
        e = true;
      }
      if (We !== l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.DisplayLanguage)) {
        We = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.DisplayLanguage);
        t = true;
      }
      if ($e !== (0, Re.getPreferredLanguage)(Z.SettingKey.PreferredLanguageForAIResponse)) {
        $e = (0, Re.getPreferredLanguage)(Z.SettingKey.PreferredLanguageForAIResponse);
        e = true;
      }
      if (Ue !== l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.QuestEnable)) {
        Ue = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.QuestEnable);
        e = true;
      }
      if (Be !== l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.isEnableAutoMemory)) {
        Be = l.workspace.getConfiguration(Z.Settings.CONFIG_KEY).get(Z.SettingKey.isEnableAutoMemory);
        e = true;
      }
      if (e) {
        (0, $.putGlobalConfigSettings)();
      }
      if (t) {
        ne.L10nUtils.initializedL10n = false;
        ne.L10nUtils.ensureInitialize();
        p.Global.postMessageToWebView(U.WebViewMessageTypes.MSG_TYPE_CHANGE_LANGUAGE, {
          language: ne.L10nUtils.lang
        });
      }
      P.eventBus.emit(O.EventTypes.SETTING_CHANGED);
    }
  });
  p.Global.extensionContext.workspaceState.update(S.Constants.TEXT_CHANGE_DETAILS, undefined);
  p.Global.extensionContext.workspaceState.update(S.Constants.TEXT_CHANGE_DETAILS_ACCEPT, undefined);
  p.Global.extensionContext.workspaceState.update(S.Constants.WATI_FOR_ACCEPT_CODE_FROM_CHAT, undefined);
  l.workspace.onDidChangeConfiguration(async e => {
    if (e.affectsConfiguration("workbench.colorTheme")) {
      const e = l.workspace.getConfiguration("workbench").get("colorTheme");
      const t = await (0, Ne.getThemeConfiguration)(e);
      p.Global.postMessageToWebView(U.WebViewMessageTypes.MSG_TYPE_CHANGE_THEME, {
        colorThemeName: e,
        themeConfiguration: t
      });
    }
  });
  l.window.onDidChangeActiveColorTheme(e => {
    p.Global.postMessageToWebView(U.WebViewMessageTypes.MSG_TYPE_CHANGE_THEME, {
      theme: e
    });
  });
  (function (e) {
    He(e, f.Commands.CMD_GENERATE_TESTCASE, (...e) => {
      new T.ChatTaskCmdHandler(E.ChatTaskEnum.GENERATE_TESTCASE).executeCMD(e);
    });
    He(e, f.Commands.CMD_GENERATE_CODE_WITH_DESCRIPTION, (...e) => {
      new T.ChatTaskCmdHandler(E.ChatTaskEnum.DESCRIPTION_GENERATE_CODE).executeCMD(e);
    });
    He(e, f.Commands.CMD_EXPLAIN_CODE, (...e) => {
      new T.ChatTaskCmdHandler(E.ChatTaskEnum.EXPLAIN_CODE).executeCMD(e);
    });
    He(e, f.Commands.CMD_GENERATE_COMMENTS, (...e) => {
      new T.ChatTaskCmdHandler(E.ChatTaskEnum.CODE_GENERATE_COMMENT).executeCMD(e);
    });
    He(e, f.Commands.CMD_OPTIMIZE_CODE, (...e) => {
      new T.ChatTaskCmdHandler(E.ChatTaskEnum.OPTIMIZE_CODE).executeCMD(e);
    });
    He(e, f.Commands.CMD_CODE_PROBLEM_SOLVE, async e => {
      const t = e.errorMessageWithCodeLines;
      let n = e.fileCode;
      if (e.fileUri) {
        try {
          const t = e.fileUri;
          const r = await l.workspace.fs.readFile(t);
          n = new TextDecoder("utf8").decode(r);
        } catch (t) {
          n = e.fileCode;
        }
      }
      let r = e.range;
      if (!r.start && r.length === 2) {
        r = new l.Range(new l.Position(r[0]?.line, r[0]?.character), new l.Position(r[1]?.line, r[1]?.character));
      }
      const i = l.window.activeTextEditor;
      if (i) {
        const e = new l.Selection(r.start, r.end);
        i.selection = e;
      }
      if ((0, ie.isAnswerGenerating)(p.Global.activeSession)) {
        l.window.showWarningMessage(ne.L10nUtils.t("notifications.ask.when.generating"));
      } else {
        new T.ChatTaskCmdHandler(E.ChatTaskEnum.CODE_PROBLEM_SOLVE).executeCMD({
          chatContext: {
            errorMessageWithCodeLines: t,
            fileCode: n
          }
        });
      }
    });
    He(e, f.Commands.CMD_TERMINAL_EXPLAIN, (...e) => {
      const t = e?.[0]?.selection;
      if (!t) {
        l.window.showErrorMessage(ne.L10nUtils.t("notification.show.no.select.terminal.text"));
      }
      new T.ChatTaskCmdHandler(E.ChatTaskEnum.TERMINAL_EXPLAIN).executeCMD({
        chatContext: {
          terminalContent: t
        }
      });
    });
    L.CosyLogger.trace("registerChatTaskCommandHandler finished");
  })(e);
  l.commands.registerCommand(f.Commands.COSY_ACCEPT_NEXT_LINE, () => {
    try {
      if ((0, $.isVSCodeVersionGreaterThanOrEqual)(l.version, "1.78.0")) {
        l.commands.executeCommand("editor.action.inlineSuggest.acceptNextLine");
      }
    } catch (e) {
      L.CosyLogger.error("Qoder acceptNextLine failed");
    }
  });
  l.commands.registerCommand("aicoding.action.inlineSuggest.trigger", () => {
    p.Global.lastManualCompletionTimestamp = Date.now();
    l.commands.executeCommand("editor.action.inlineSuggest.trigger");
  });
  l.commands.registerCommand(f.Commands.COSY_OPEN_SETTINGS, () => new G.OpenSettingsCmdHandler().executeCMD());
  l.commands.registerCommand(f.Commands.COSY_ACCEPT_INLINE_COMPLETION, (...e) => {
    new j.InlineAcceptCmdHandler().executeCMD(...e);
  });
  l.commands.registerCommand(f.Commands.COSY_ACCEPT_INLINE_STREAM_COMPLETION, (...e) => {
    new fe.InlineStreamAcceptCmdHandler().executeCMD(...e);
  });
  l.commands.registerCommand(f.Commands.COSY_CLEAR_CONTEXT, (...e) => {
    new Q.ClearContextCmdHandler().executeCMD(...e);
  });
  p.Global.extensionContext.workspaceState.update(S.Constants.OPENED_WEBVIEWS, []);
  l.commands.registerCommand(f.Commands.COSY_CHAT_HISTORY, (...t) => {
    new k.ShowChatHistoryCmdHandler(e).executeCMD(...t);
    (0, me.asyncSendStatistics)("", ge.StatEventType.CHAT_HISTORY_LIST);
  });
  l.commands.registerCommand(f.Commands.COSY_TRIGGER_HELP, (...e) => {
    new F.TriggerHelpCmdHandler().executeCMD(...e);
  });
  l.commands.registerCommand(f.Commands.COSY_START_NEW_CHAT, () => {
    new H.StartNewChatCmdHandler().executeCMD(be.SessionTypeEnum.CHAT);
  });
  l.commands.registerCommand(f.Commands.COSY_START_NEW_DEVELOPER_TASK, () => {
    new H.StartNewChatCmdHandler().executeCMD(be.SessionTypeEnum.DEVELOPER);
  });
  l.commands.registerCommand(f.Commands.COSY_START_NEW_ASSISTANT, () => {
    new H.StartNewChatCmdHandler().executeCMD(be.SessionTypeEnum.ASSISTANT);
  });
  He(e, f.Commands.SHOW_METHOD_INLINE_QUICK_PICK, new b.ShowChatTaskQuickPickCmdHandler().executeCMD);
  He(e, f.Commands.SHOW_COSY_PANEL_CHAT, () => {
    new w.ShowCosyPanelCmdHandler().executeCMD((0, ie.getDefaultActiveChatTab)());
  });
  He(e, f.Commands.SHOW_COSY_PANEL_DEVELOPER, () => {
    new w.ShowCosyPanelCmdHandler().executeCMD(be.SessionTypeEnum.DEVELOPER);
  });
  He(e, f.Commands.COSY_RECEIVE_DATA_FROM_IDE, async ({
    type: e,
    data: t
  } = {}) => {
    if ((0, ke.isOwnIDE)()) {
      switch (e) {
        case "webview:handle":
          try {
            return await Ae.WebViewMessageHandler.handle(t.type, t);
          } catch (e) {
            L.CosyLogger.error(`aicoding.dataExchange.ide2ext, webview handler error: ${t.type}, ${e}`);
            throw e;
          }
        case "chatEditing:accept":
          (0, de.handleWorkSpaceFileByFilePath)({
            filePath: t.filePath,
            opType: De.FileOperationEnum.ACCEPT,
            needExecuteCmd: false
          });
          break;
        case "chatEditing:reject":
          (0, de.handleWorkSpaceFileByFilePath)({
            filePath: t.filePath,
            opType: De.FileOperationEnum.REJECT,
            needExecuteCmd: false
          });
          break;
        case "chatEditing:applied":
          (0, de.handleWorkSpaceFileByFilePath)({
            filePath: t.filePath,
            opType: De.FileOperationEnum.COMPLETE_APPLIED,
            needExecuteCmd: false
          });
          break;
        case "chatEditing:startApplying":
          (0, de.handleWorkSpaceFileByFilePath)({
            filePath: t.filePath,
            opType: De.FileOperationEnum.START_APPLIED,
            needExecuteCmd: false
          });
          break;
        case "user:switchAccount":
          p.Global.languageClient.switchAccount({
            userId: t.userId,
            orgId: t.orgId
          });
          break;
        case "user:getDefaultLoginCmd":
          return (0, re.getDefaultLoginCmd)();
        case "client:call":
          {
            const {
              methodName: e,
              params: n
            } = t;
            if (!e || typeof e != "string") {
              L.CosyLogger.warn(`aicoding.dataExchange.ide2ext, invalid methodName: ${e}`);
              return;
            }
            try {
              if (p.Global.languageClient && typeof p.Global.languageClient[e] == "function") {
                return p.Global.languageClient[e](n);
              } else {
                L.CosyLogger.warn(`aicoding.dataExchange.ide2ext, method not found: ${e}`);
                return;
              }
            } catch (t) {
              L.CosyLogger.error(`aicoding.dataExchange.ide2ext, method call error: ${e}, ${t}`);
              throw t;
            }
          }
        case "client:message":
          {
            const {
              type: e,
              ...n
            } = t;
            Ae.WebViewMessageHandler.handle(e, n);
            break;
          }
        default:
          if (e.startsWith("settings:exchange")) {
            return async function (e) {
              const {
                dataType: t,
                action: n,
                ...r
              } = e;
              if (!p.Global.profileClient || !p.Global.profileClient.isWsOpen()) {
                throw new Error("Profile client is not connected");
              }
              const i = {
                type: `settings:exchange:${t}`,
                data: {}
              };
              try {
                switch (t) {
                  case "memories":
                    i.data = await async function (e, t) {
                      switch (e) {
                        case "get":
                          if (t.count) {
                            return await p.Global.profileClient.webviewMemoryCount(t.userId);
                          }
                          {
                            const e = l.workspace.workspaceFolders?.[0]?.uri;
                            const n = e?.fsPath || "";
                            const r = p.Global.authStatus.id;
                            return await p.Global.profileClient.webviewMemoryList({
                              UserId: r,
                              page: t.page || 1,
                              pageSize: t.pageSize || 10,
                              workspacePath: n
                            });
                          }
                        case "delete":
                          return await p.Global.profileClient.webviewMemoryDelete(t.ids);
                        default:
                          throw new Error(`Unsupported memories action: ${e}`);
                      }
                    }(n, r);
                    break;
                  case "mcp":
                    i.data = await async function (e, t) {
                      switch (e) {
                        case "get":
                          if (t.overview) {
                            return await p.Global.profileClient.webviewMcpSettingOverview();
                          } else if (t.openUrl) {
                            return await p.Global.profileClient.webviewOpenUrl(t.url);
                          } else if (t.recommended) {
                            return await p.Global.profileClient.webviewMcpMarketListRecommended();
                          } else if (t.search) {
                            return await p.Global.profileClient.webviewMcpMarketSearchMarket({
                              page: t.page || 1,
                              pageSize: t.pageSize || 10,
                              query: t.query || "",
                              categories: t.categories || ""
                            });
                          } else {
                            return await p.Global.profileClient.webviewMcpSettingListServers({
                              page: t.page || 1,
                              pageSize: t.pageSize || 10
                            });
                          }
                        case "add":
                          return await p.Global.profileClient.webviewMcpSettingAddServer(t);
                        case "edit":
                          return await p.Global.profileClient.webviewMcpSettingUpdateServer(t);
                        case "install":
                          if (t.env) {
                            return await p.Global.profileClient.webviewMcpMarketInstallWithEnv(t);
                          } else {
                            return await p.Global.profileClient.webviewMcpMarketInstall(t);
                          }
                        case "verify":
                          return await p.Global.profileClient.webviewMcpSettingVerify(t);
                        case "disable":
                        case "enable":
                        case "refresh":
                        case "delete":
                          return await p.Global.profileClient.webviewMcpSettingConfigServer({
                            identifier: t.identifier,
                            action: e
                          });
                        default:
                          throw new Error(`Unsupported mcp action: ${e}`);
                      }
                    }(n, r);
                    break;
                  case "rules":
                    i.data = await async function (e, t) {
                      switch (e) {
                        case "get":
                          return await p.Global.profileClient.webviewProjectRuleList({
                            page: t.page || 1,
                            pageSize: t.pageSize || 20
                          });
                        case "add":
                          return await p.Global.profileClient.webviewProjectRuleAdd(t);
                        case "edit":
                          return await p.Global.profileClient.webviewProjectRuleEdit(t);
                        case "delete":
                          return await p.Global.profileClient.webviewProjectRuleDelete({
                            name: t.name
                          });
                        default:
                          throw new Error(`Unsupported rules action: ${e}`);
                      }
                    }(n, r);
                    break;
                  case "dataPolicy":
                    i.data = await async function (e) {
                      switch (e) {
                        case "sign":
                          return await p.Global.languageClient.dataPolicySign();
                        case "cancel":
                          return await p.Global.languageClient.dataPolicyCancel();
                      }
                    }(n);
                    break;
                  case "codebase":
                    const e = await async function (e, t) {
                      switch (e) {
                        case "get":
                          return await p.Global.profileClient.fetchCodebaseStatus(t);
                        case "edit":
                          return await p.Global.profileClient.updateCodebaseStatus(t);
                        case "enable":
                          return await p.Global.profileClient.startCodebaseIndex(t);
                        case "disable":
                          return await p.Global.profileClient.cancelCodebaseIndex(t);
                        default:
                          throw new Error(`Unsupported codebase action: ${e}`);
                      }
                    }(n, r);
                    i.data = e?.data || {};
                    break;
                  default:
                    throw new Error(`Unsupported data type: ${t}`);
                }
                return i;
              } catch (e) {
                L.CosyLogger.error(`Data exchange error: ${e}`);
                throw e;
              }
            }(t);
          }
          L.CosyLogger.trace(`aicoding.dataExchange.ide2ext, no type: ${e}`);
      }
    }
  });
  He(e, f.Commands.COSY_RECEIVE_SEND_STATISTICS_FROM_IDE, ({
    eventType: e,
    requestId: t,
    eventData: n
  }) => {
    if ((0, ke.isOwnIDE)()) {
      (0, me.asyncSendStatistics)(t || "", e, n);
    }
  });
  (0, ke.sendDataToOwnIde)({
    type: "ext:commandReady",
    data: {}
  });
  He(e, f.Commands.SET_LOG_LEVEL, new x.SetLogLevel().executeCMD);
  He(e, f.Commands.COSY_LOGIN, async ({
    regionEnv: e,
    loginDedicatedType: t
  } = {}) => {
    if (t === "dedicated" && !(0, ie.getDedicatedEndpoint)()) {
      let e = ne.L10nUtils.t("notification.no_dedicated_uri.yes");
      let t = ne.L10nUtils.t("common.action.cosy.cancel");
      let n = await l.window.showErrorMessage(ne.L10nUtils.t("notification.no_dedicated_uri.msg"), e, t);
      if (n !== undefined && n === e) {
        l.commands.executeCommand(f.Commands.COSY_OPEN_SETTINGS);
      }
      return;
    }
    new D.LoginCmdHandler().executeCMD({
      loginType: oe.LoginType.WEB,
      regionEnv: e,
      loginDedicatedType: t
    });
  });
  He(e, f.Commands.COSY_LOGIN_BY_AK, () => {
    new D.LoginCmdHandler().executeCMD({
      loginType: oe.LoginType.AK_SK,
      regionEnv: oe.RegionEnv.cn,
      loginDedicatedType: oe.LoginDedicatedType.standard
    });
  });
  He(e, f.Commands.COSY_LOGIN_ALIBABACLOUD, () => {
    new D.LoginCmdHandler().executeCMD({
      loginType: oe.LoginType.WEB,
      regionEnv: oe.RegionEnv.intl,
      loginDedicatedType: oe.LoginDedicatedType.standard
    });
  });
  He(e, f.Commands.COSY_LOGIN_BY_ALIBABACLOUD_AK, () => {
    new D.LoginCmdHandler().executeCMD({
      loginType: oe.LoginType.AK_SK,
      regionEnv: oe.RegionEnv.intl,
      loginDedicatedType: oe.LoginDedicatedType.standard
    });
  });
  He(e, f.Commands.COSY_LOGIN_BY_ACCESS_TOKEN, () => {
    new D.LoginCmdHandler().executeCMD({
      loginType: oe.LoginType.PERSONAL_TOKEN,
      regionEnv: oe.RegionEnv.cn
    });
  });
  He(e, f.Commands.COSY_LOGIN_BY_REMOTE_WEB, ({
    regionEnv: e
  } = {}) => {
    new D.LoginCmdHandler().executeCMD({
      loginType: oe.LoginType.REMOTE_WEB,
      regionEnv: e
    });
  });
  He(e, f.Commands.COSY_LOGIN_BY_GENERATE_URL, () => {
    new D.LoginCmdHandler().executeCMD({
      loginType: oe.LoginType.GENERATE_URL
    });
  });
  He(e, f.Commands.COSY_JOIN_WAITLIST, () => {
    new R.JoinWaitlistCmdHandler().executeCMD();
  });
  He(e, f.Commands.COSY_LOGOUT, () => {
    new I.LogoutCmdHandler().executeCMD();
  });
  He(e, f.Commands.COSY_OPEN_WEB_HOMEPAGE, () => {
    l.env.openExternal(l.Uri.parse((0, te.getFeature)("url_config")?.homepage));
  });
  He(e, f.Commands.COSY_OPEN_HELP, () => {
    l.env.openExternal(l.Uri.parse((0, re.getHelpUrl)()));
  });
  He(e, f.Commands.COSY_OPEN_FEATURE, () => {
    l.env.openExternal(l.Uri.parse((0, Ie.getForumUrl)()));
  });
  He(e, f.Commands.COSY_ISSUE_REPORT, async () => {
    await l.commands.executeCommand(g.MainPanelReactViewProvider.LingmaViewId + ".focus");
    p.Global.postMessageToWebView(U.WebViewMessageTypes.MSG_TYPE_ISSUE_REPORT, {});
  });
  He(e, f.Commands.COSY_OPEN_PROFILE, async () => {
    await l.commands.executeCommand(g.MainPanelReactViewProvider.LingmaViewId + ".focus");
    p.Global.postMessageToWebView(U.WebViewMessageTypes.MSG_TYPE_OPEN_PROFILE, {});
  });
  He(e, f.Commands.COSY_CHAT_NEW, async () => {
    p.Global.postMessageToWebView(U.WebViewMessageTypes.MSG_TYPE_CHAT_NEW, {});
    e.workspaceState.update(S.Constants.CURRENT_RECENT_OPEN_SESSION_ID, "");
  });
  He(e, f.Commands.CMD_IDE_INLINE_CHAT_ADD_TO_CHAT, async () => {
    p.Global.postMessageToWebView(U.WebViewMessageTypes.MSG_TYPE_ADD_SELECTED_CODE_CTX, {});
  });
  He(e, f.Commands.CMD_IDE_ADD_FILE_TO_CHAT, async () => {
    const e = l.window.activeTextEditor;
    if (!e) {
      return;
    }
    const t = e.document.uri.fsPath;
    const n = c.default.basename(t);
    const r = c.default.extname(t);
    const i = {
      uri: t,
      name: n,
      id: t,
      path: t,
      relativePath: (0, ie.normalizePath)(l.workspace.asRelativePath(t)),
      fileType: e.document.languageId,
      ext: r,
      type: "file"
    };
    await l.commands.executeCommand(g.MainPanelReactViewProvider.LingmaViewId + ".focus");
    p.Global.postMessageToWebView(U.WebViewMessageTypes.MSG_TYPE_GET_DROP_FILE_OR_FOLDER_RESULT, {
      data: [i],
      target: "context"
    });
  });
  He(e, f.Commands.COSY_OPEN_SETTINGS_QUICK_PICK, (...e) => {
    new B.SettingsQuickPickCmdHandler().executeCMD(...e);
  });
  l.window.onDidChangeVisibleTextEditors(A.parseAllVisibleDocuments);
  l.workspace.onDidChangeTextDocument(A.updateParseTreeOnEdit);
  e.subscriptions.push(d.Disposable.from({
    dispose: () => {
      clearInterval(C.cosyBinaryCheckTaskTimer);
      clearInterval(C.webSocketHeartBeatCheckTaskTimer);
      clearInterval(C.loginAuthCheckTaskTimer);
      clearInterval(C.ideCheckUpdateTaskTimer);
    }
  }));
  (function (e) {
    let t = l.workspace.onDidCloseTextDocument(e => {
      if (!e.uri || e.uri.fsPath?.endsWith(".git")) {
        return;
      }
      let t = new q.DidCloseTextDocumentParams();
      t.textDocument = new J.TextDocumentIdentifier();
      t.textDocument.uri = e.uri.fsPath;
      if (p.Global.languageClient && p.Global.languageClient.isWsOpen()) {
        p.Global.languageClient.didCloseDocument(t);
      }
      p.Global.clearEditorSelection(e);
    });
    e.subscriptions.push(t);
    let n = l.workspace.onDidSaveTextDocument(e => {
      if (!e.uri || e.uri.fsPath?.endsWith(".git")) {
        return;
      }
      let t = new z.DidSaveTextDocumentParams();
      t.textDocument = new J.TextDocumentIdentifier();
      t.textDocument.uri = e.uri.fsPath;
      if (p.Global.languageClient && p.Global.languageClient.isWsOpen()) {
        p.Global.languageClient.didSaveDocument(t);
      }
    });
    e.subscriptions.push(n);
    let r = l.window.onDidChangeTextEditorSelection((0, _.debounce)(e => {
      const t = e.textEditor;
      p.Global.updateEditorSelection(t);
    }, 200));
    e.subscriptions.push(r);
    let i = l.window.onDidChangeNotebookEditorSelection(e => {
      if (!l.window.activeTextEditor) {
        return;
      }
      const t = l.window.activeTextEditor;
      p.Global.updateEditorSelection(t);
    });
    e.subscriptions.push(i);
    if ((0, $.isVSCodeVersionGreaterThanOrEqual)(l.version, "1.100.0")) {
      const t = l.languages.registerDocumentPasteEditProvider({
        pattern: "**"
      }, new xe.CosyPasteProvider(), {
        pasteMimeTypes: ["text/plain"],
        providedPasteEditKinds: ["plain"]
      });
      e.subscriptions.push(t);
    }
  })(e);
  (async function () {
    const e = l.extensions.getExtension("vscode.git");
    let t;
    await e?.activate();
    try {
      t = e?.exports?.getAPI(1);
      if (!t) {
        return;
      }
    } catch (e) {
      L.CosyLogger.error("Qoder: initGitApi error");
      return;
    }
    t.onDidChangeState(e => {
      if (e === "initialized") {
        t.repositories.forEach(e => {
          let n = t.repositories[0].state.HEAD;
          e.state.onDidChange(async () => {
            if (e.state.indexChanges.length > 0 || e.state.workingTreeChanges.length > 0 || e.state.mergeChanges.length > 0) {
              return;
            }
            const t = e.state.HEAD;
            if (n?.name && t?.name) {
              const r = await e.diffBetween(n.name, t.name);
              const i = r.filter(e => e.status === 2 || e.status === 6);
              const s = r.filter(e => e.status === 1 || e.status === 0 || e.status === 5 || e.status === 9);
              const o = r.filter(e => e.status === 3 || e.status === 10);
              const a = [...i.map(e => ({
                filePath: e.uri.path,
                status: Oe.CommitFileStatus.DELETE
              })), ...s.map(e => ({
                filePath: e.uri.path,
                status: e.status === 1 || e.status === 9 ? Oe.CommitFileStatus.CREATE : Oe.CommitFileStatus.MODIFY
              })), ...o.map(e => ({
                filePath: e.uri.path,
                status: Oe.CommitFileStatus.MODIFY
              }))];
              if (a.length > 0 && p.Global.languageClient && p.Global.languageClient.isWsOpen()) {
                p.Global.languageClient.onCommitFiles(a);
              }
              if (i.length > 0) {
                let e = [];
                for (const t of i) {
                  e.push({
                    uri: t.uri.path
                  });
                }
                if (p.Global.languageClient && p.Global.languageClient.isWsOpen()) {
                  p.Global.languageClient.didDeleteDocument(e);
                }
              }
              if (s.length > 0) {
                for (const e of s) {
                  let t = new z.DidSaveTextDocumentParams();
                  t.textDocument = new J.TextDocumentIdentifier();
                  t.textDocument.uri = e.uri.fsPath;
                  if (p.Global.languageClient && p.Global.languageClient.isWsOpen()) {
                    p.Global.languageClient.didSaveDocument(t);
                  }
                }
              }
              if (o.length > 0) {
                let e = [];
                for (const t of o) {
                  if (t.renameUri) {
                    e.push({
                      oldUri: t.originalUri.path,
                      newUri: t.renameUri.path
                    });
                  }
                }
                if (p.Global.languageClient && p.Global.languageClient.isWsOpen()) {
                  p.Global.languageClient.didRenameDocument(e);
                }
              }
              n = t;
            }
          });
        });
      }
    });
  })();
  let Ve = l.window.onDidChangeActiveTextEditor(async e => {
    if (e) {
      let t = new V.DidOpenTextDocumentParams();
      let n = new K.TextDocumentItem();
      n.text = e.document.getText();
      if (n.text.length > 5242880) {
        return;
      }
      n.uri = e.document.uri.fsPath;
      t.textDocument = n;
      if (p.Global.languageClient && p.Global.languageClient.isWsOpen()) {
        p.Global.updateRecentFiles(e.document);
        p.Global.languageClient.didOpenDocument(t);
      }
    }
  });
  e.subscriptions.push(Ve);
  let qe = l.workspace.onDidCreateFiles(e => {
    let t = [];
    for (const n of e.files) {
      t.push({
        uri: n.path
      });
    }
    if (p.Global.languageClient && p.Global.languageClient.isWsOpen()) {
      p.Global.languageClient.didCreateDocument(t);
    }
  });
  e.subscriptions.push(qe);
  let ze = l.workspace.onDidDeleteFiles(e => {
    let t = [];
    for (const n of e.files) {
      t.push({
        uri: n.path
      });
    }
    if (p.Global.languageClient && p.Global.languageClient.isWsOpen()) {
      p.Global.languageClient.didDeleteDocument(t);
    }
  });
  e.subscriptions.push(ze);
  let Ke = l.workspace.onDidRenameFiles(e => {
    let t = [];
    for (const n of e.files) {
      t.push({
        oldUri: n.oldUri.path,
        newUri: n.newUri.path
      });
    }
    if (p.Global.languageClient && p.Global.languageClient.isWsOpen()) {
      p.Global.languageClient.didRenameDocument(t);
    }
  });
  e.subscriptions.push(Ke);
  l.window.registerUriHandler({
    handleUri: async e => {
      L.CosyLogger.info("receive login uri callback: ", e.toString());
      if (e.path === "/login-success") {
        new D.LoginCmdHandler().sendAuthCallback(e.query);
      }
    }
  });
  P.eventBus.emit(O.EventTypes.COSY_START_FINISH);
  (0, W.showCosyDefaultStatus)();
  p.Global.cosyState = m.CosyStateEnum.RUNNING;
  if ((0, ke.isOwnIDE)()) {
    const t = new ue.CosyIdeInlineChatProvider();
    e.subscriptions.push(t);
    p.Global.inlineChatController = t;
    const n = new de.CosyIdeDiffApplyProvider();
    e.subscriptions.push(n);
  }
  (0, ee.default)();
  (0, ke.sendDataToOwnIde)({
    type: "ext:init",
    data: {}
  });
  L.CosyLogger.info("Congratulations, \"Qoder\" is now active!");
  return (0, Ye.createCosyAPI)(e);
};
exports.registerAgents = Ge;
exports.registerInlineCompletionItemProvider = Fe;
exports.deactivate = async function () {
  if (p.Global.languageClient && p.Global.languageClient.isWsOpen()) {
    p.Global.languageClient.closeWorkspace();
  }
  if (je) {
    try {
      await (0, se.getProcessFromInfoFileAndKill)(ae.CosyConfig.getCosyDataPath());
    } catch (e) {
      L.CosyLogger.error("Qoder deactivate error" + e?.message);
    }
  }
};
const l = o(require("./89496.js"));
const c = a(require("./71017.js"));
const u = a(require("./57147.js"));
const d = require("./89496.js");
const _ = require("./96486.js");
const h = require("./849.js");
const f = require("./51289.js");
const p = require("./77893.js");
const m = require("./20434.js");
const g = require("./66919.js");
const y = require("./78262.js");
const b = require("./78871.js");
const w = require("./44558.js");
const T = require("./71330.js");
const E = require("./24106.js");
const M = require("./5889.js");
const v = require("./26244.js");
const S = require("./27116.js");
const C = require("./35688.js");
const L = require("./7137.js");
const P = require("./32472.js");
const O = require("./89458.js");
const k = require("./68765.js");
const I = require("./8555.js");
const D = require("./24102.js");
const x = require("./2515.js");
const A = require("./12278.js");
const N = require("./14499.js");
const R = require("./28977.js");
const Y = require("./21262.js");
const j = require("./69954.js");
const G = require("./20158.js");
const F = require("./72349.js");
const H = require("./228.js");
const W = require("./88061.js");
const U = require("./82763.js");
const B = require("./98978.js");
const $ = require("./5712.js");
const V = require("./55740.js");
const q = require("./1366.js");
const z = require("./63709.js");
const K = require("./81384.js");
const J = require("./27164.js");
const Q = require("./73317.js");
const X = require("./90297.js");
const Z = require("./21363.js");
const ee = a(require("./70833.js"));
const te = require("./69434.js");
const ne = require("./12862.js");
const re = require("./32487.js");
const ie = require("./10460.js");
const se = require("./62481.js");
const oe = require("./12108.js");
const ae = require("./6474.js");
const le = require("./99028.js");
const ce = require("./7852.js");
const ue = require("./46944.js");
const de = require("./84323.js");
const _e = require("./80616.js");
const he = require("./29250.js");
const fe = require("./40937.js");
const pe = a(require("./69228.js"));
const me = require("./22315.js");
const ge = require("./47196.js");
const ye = require("./52037.js");
const be = require("./37038.js");
const we = require("./71631.js");
const Te = require("./26440.js");
const Ee = require("./11269.js");
const Me = require("./4462.js");
const ve = require("./43818.js");
const Se = require("./14738.js");
const Ce = require("./31810.js");
const Le = require("./80616.js");
const Pe = require("./65002.js");
const Oe = require("./58332.js");
const ke = require("./41809.js");
const Ie = require("./90586.js");
const De = require("./60068.js");
const xe = require("./75081.js");
const Ae = require("./85490.js");
const Ne = require("./74369.js");
const Re = require("./5712.js");
const Ye = require("./254.js");
let je = false;
function Ge(e) {
  const t = new we.DiffController();
  e.subscriptions.push(t);
  p.Global.diffController = t;
  const n = new Ee.TerminalTool();
  e.subscriptions.push(n);
  p.Global.terminalTool = n;
  const r = new Me.ProblemTool();
  e.subscriptions.push(r);
  p.Global.problemTool = r;
  const i = new Te.InlineEditDiffController();
  e.subscriptions.push(i);
  p.Global.inlineEditDiffController = i;
  const s = new ve.InlineEditQuickPickProvider();
  e.subscriptions.push(s);
}
function Fe(e) {
  const t = (0, $.isStreamEnabled)();
  if (p.Global.lastInlineProviderDisposer) {
    if (t && p.Global.lastInlineProviderType === oe.InlineProviderType.STREAM || !t && p.Global.lastInlineProviderType === oe.InlineProviderType.DEFAULT) {
      return;
    }
    L.CosyLogger.debug("Cosy diposes last inlineCompletion provider.");
    p.Global.lastInlineProviderDisposer?.dispose();
    p.Global.lastInlineProvider?.clearSideEffects();
    p.Global.lastInlineProviderDisposer = undefined;
    p.Global.lastInlineProviderType = undefined;
  }
  if (t) {
    const t = new pe.default();
    const n = new he.CosyStreamInlineCompletionProvider(t, e);
    let r = l.languages.registerInlineCompletionItemProvider({
      pattern: "**"
    }, n);
    e.subscriptions.push(r);
    p.Global.lastInlineProviderDisposer = r;
    p.Global.lastInlineProvider = n;
    p.Global.lastInlineProviderType = oe.InlineProviderType.STREAM;
  } else {
    const t = new _e.CosyInlineCompletionProvider(e);
    let n = l.languages.registerInlineCompletionItemProvider({
      pattern: "**"
    }, t);
    e.subscriptions.push(n);
    p.Global.lastInlineProviderDisposer = n;
    p.Global.lastInlineProvider = t;
    p.Global.lastInlineProviderType = oe.InlineProviderType.DEFAULT;
  }
}
function He(e, t, n) {
  const r = l.commands.registerCommand(t, n);
  e.subscriptions.push(r);
}