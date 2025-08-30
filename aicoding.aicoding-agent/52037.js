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
exports.SourceControl = undefined;
const a = o(require("./89496.js"));
const l = require("./77893.js");
const c = require("./78262.js");
const u = require("./80972.js");
const d = require("./14499.js");
const _ = require("./27734.js");
const h = require("./12862.js");
const f = require("./22315.js");
const p = require("./7137.js");
const m = require("./47196.js");
const g = require("./64302.js");
const y = require("./82415.js");
const b = require("./5712.js");
const w = require("./21363.js");
const T = require("./41809.js");
const E = require("./32081.js");
const M = require("./73837.js");
const v = require("./91299.js");
const S = require("./32472.js");
const C = require("./89458.js");
const L = (0, M.promisify)(E.exec);
exports.SourceControl = class {
  constructor() {
    this.disposables = [];
    this.curRequestId = "";
    this.currentResult = "";
    this.cachedCurrentBranch = "";
    this.disposables.push(a.commands.registerCommand("aicoding.command.generateCommitMessage", e => {
      this.generate(e);
    }), a.commands.registerCommand("aicoding.command.abort.generateCommitMessage", () => {
      this.statusUpdate();
      if (this.curRequestId) {
        (0, f.asyncSendStatistics)(this.curRequestId, m.StatEventType.COMMIT_MESSAGE_STOP, {
          agent_id: "commit_msg"
        });
        this.curRequestId = "";
      }
    }), a.commands.registerCommand("application.command.getCurrentBranch", async () => await this.getCurrentBranchCommand()), a.commands.registerCommand("application.command.applyFileDiffs", async (e, t) => await this.applyFileDiffsCommand(e, t)));
    this.initGitApi();
    S.eventBus.on(C.EventTypes.LANGUAGE_SERVER_CONNECTED, () => {
      this.registerCommitMsgHandlers();
    });
  }
  async initGitApi() {
    const e = a.extensions.getExtension("vscode.git");
    await e?.activate();
    try {
      this.gitAPI = e?.exports?.getAPI(1);
      if (this.gitAPI) {
        const e = this.gitAPI.onDidChangeState(e => {
          if (e === "initialized") {
            this.startBranchChangeListener();
          }
        });
        this.disposables.push(e);
        if (this.gitAPI.state === "initialized") {
          this.startBranchChangeListener();
        }
        const t = this.gitAPI.onDidOpenRepository(e => {
          p.CosyLogger.info("Start branch change listener");
          this.startBranchChangeListener();
        });
        this.disposables.push(t);
        const n = a.workspace.onDidChangeWorkspaceFolders(() => {
          p.CosyLogger.info("Workspace changed, restart branch change listener");
          this.startBranchChangeListener();
        });
        this.disposables.push(n);
      }
    } catch (e) {
      p.CosyLogger.error("Qoder: initGitApi error");
      this.gitAPI = undefined;
      return;
    }
  }
  async generate(e) {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    const t = await l.Global.languageClient.authStatus();
    if (t === undefined || t.status !== _.AuthStatusStatusEnum.LOGIN && !t.id) {
      (0, d.showNotLoginNotification)();
      return;
    }
    if (t?.status !== _.AuthStatusStatusEnum.LOGIN || t?.whitelist !== _.AuthStatusWhitelistEnum.PASS) {
      (0, g.showAuthStatusErroMessageIfNeed)(t);
      return;
    }
    const n = e?.rootUri || a.workspace.workspaceFolders?.[0]?.uri;
    if (!this.gitAPI || !n) {
      if (!this.gitAPI && (p.CosyLogger.info("Git API not available, attempting to reinitialize..."), await this.initGitApi(), !this.gitAPI)) {
        p.CosyLogger.warn("Git API still not available after reinitialization");
        return;
      }
      if (!n) {
        p.CosyLogger.warn("Current workspace URI not available");
        return;
      }
    }
    if (this.abortController) {
      return;
    }
    const r = this.gitAPI.getRepository(n);
    const i = e?.inputBox ?? r?.inputBox;
    if (i && r) {
      if ((await this.getContextFilesFromGitDiff(r)).length !== 0) {
        a.commands.executeCommand("workbench.view.scm");
        a.window.withProgress({
          location: a.ProgressLocation.SourceControl,
          cancellable: true
        }, async (e, t) => {
          this.stream(r, i, e, t);
        });
      } else {
        (0, d.showNoDiffNotification)();
      }
    }
  }
  async stream(e, t, n, r) {
    const i = new AbortController();
    this.statusUpdate(i);
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    this.timeoutId = setTimeout(() => {
      this.statusUpdate();
      n.report({
        message: "Timeout exceeded"
      });
      a.window.showInformationMessage(h.L10nUtils.t("exception.commit.msg.timeout"));
    }, 120000);
    const s = t.value;
    const o = t.placeholder;
    if (o !== undefined) {
      t.value = "";
      t.placeholder = "";
    } else {
      t.value = "";
    }
    n.report({
      message: ""
    });
    try {
      r.onCancellationRequested(() => {
        if (this.timeoutId) {
          clearTimeout(this.timeoutId);
        }
        n.report({
          message: "Aborted"
        });
        this.statusUpdate();
      });
      const s = (e, n = false) => {
        if (!i.signal.aborted) {
          t.value = e;
        }
        if (n) {
          this.statusUpdate();
        }
      };
      let o = c.CosyUtils.generateUUID();
      let a = new u.CommitMsgParams();
      a.stream = true;
      a.requestId = o;
      const [d, _] = await Promise.all([this.getContextFilesFromGitDiff(e), this.getContextFilesFromGitLog(e)]);
      a.codeDiffs = d || [];
      a.commitMessages = _ || [];
      a.preferredLanguage = (0, b.getPreferredLanguage)(w.SettingKey.PreferredLanguageForAIResponse);
      if (l.Global.languageClient && l.Global.languageClient.isWsOpen()) {
        this.curRequestId = o;
        (0, f.asyncSendStatistics)(this.curRequestId, m.StatEventType.COMMIT_MESSAGE_TRIGGER, {
          agent_id: "commit_msg"
        });
        l.Global.languageClient.generateCommitMsg(a);
      }
      await this.streaming(i, s, n);
    } catch (e) {
      this.statusUpdate();
      n.report({
        message: "Error"
      });
      clearTimeout(this.timeoutId);
      if (e instanceof Error && e.message) {
        t.value = s;
        p.CosyLogger.error(`Generate commit message failed: ${e.message}`);
      }
    } finally {
      if (o !== undefined) {
        t.placeholder = o;
      }
    }
  }
  statusUpdate(e) {
    const t = e !== undefined;
    a.commands.executeCommand("setContext", "aicoding.isGeneratingCommit", t);
    this.abortController?.abort();
    this.abortController = e;
  }
  streaming(e, t, n) {
    this.currentResult = "";
    this.updateCallback = t;
    this.progress = n;
  }
  registerCommitMsgHandlers() {
    if (l.Global.languageClient) {
      l.Global.languageClient.connection.onRequest("commitMsg/answer", this.handleCommitMsgAnswer.bind(this));
      l.Global.languageClient.connection.onRequest("commitMsg/finish", this.handleCommitMsgFinish.bind(this));
    }
  }
  handleCommitMsgAnswer(e) {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    if (this.abortController?.signal.aborted) {
      this.updateCallback?.(this.currentResult, true);
      this.progress?.report({
        message: "Complete"
      });
    } else {
      this.currentResult += e.text;
      this.updateCallback?.(this.currentResult);
    }
  }
  handleCommitMsgFinish(e) {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    this.updateCallback?.(this.currentResult, true);
    this.progress?.report({
      message: "Complete"
    });
    if (e.statusCode !== 200) {
      if (e.statusCode === 408) {
        a.window.showInformationMessage(h.L10nUtils.t("exception.commit.msg.failed"));
      } else if (e.statusCode) {
        let t;
        try {
          JSON.parse(e.reason);
          t = (0, y.exceptionTranslate)(e.statusCode, e.requestId, e.reason);
        } catch (n) {
          t = e.reason;
        }
        a.window.showInformationMessage(t);
      }
    }
    this.statusUpdate();
  }
  async getContextFilesFromGitDiff(e) {
    try {
      const [t, n] = await Promise.all([e.diffIndexWithHEAD(), e.diffWithHEAD()]);
      const r = t.length > 0;
      const i = (await e.diff(r)).split(/(?=diff --git a\/.+ b\/.+\n)/).filter(Boolean);
      let s = [];
      let o = 0;
      for (let e of i) {
        const t = e.split("\n");
        if (t.length !== 1 || !(t[0].length > 300)) {
          if (s.length > 50) {
            break;
          }
          if (o > 70000) {
            break;
          }
          s.push(e);
          o += e.length;
        }
      }
      return s;
    } catch (e) {
      p.CosyLogger.trace("generate commit message error: " + e?.message);
      return [];
    }
  }
  async getContextFilesFromGitLog(e, t = 3) {
    try {
      return (await e.log({
        maxEntries: t
      })).map(e => e.message);
    } catch (e) {
      return [];
    }
  }
  async getCurrentBranch(e) {
    try {
      return e.state.HEAD?.name || "";
    } catch (e) {
      p.CosyLogger.trace("get current branch error: " + e?.message);
      return "";
    }
  }
  async getCurrentBranchCommand() {
    if (this.cachedCurrentBranch) {
      p.CosyLogger.info("Using cached current branch: " + this.cachedCurrentBranch);
      return this.cachedCurrentBranch;
    }
    p.CosyLogger.info("Cached branch is empty, falling back to git command");
    try {
      const e = a.workspace.workspaceFolders?.[0]?.uri;
      if (!e) {
        throw new Error("Workspace not found");
      }
      const t = e.fsPath;
      try {
        const {
          stdout: e,
          stderr: n
        } = await L("git rev-parse --abbrev-ref HEAD", {
          cwd: t,
          timeout: 5000
        });
        if (n) {
          throw new Error(`Git command execution error: ${n}`);
        }
        const r = e.trim();
        if (!r) {
          throw new Error("Unable to get branch information");
        }
        return r;
      } catch (e) {
        p.CosyLogger.warn("Primary branch retrieval method failed, trying fallback: " + (e instanceof Error ? e.message : String(e)));
        try {
          const {
            stdout: e,
            stderr: n
          } = await L("cat .git/HEAD | sed 's/ref: refs\\/heads\\///'", {
            cwd: t,
            timeout: 5000
          });
          if (n) {
            throw new Error(`Fallback command execution error: ${n}`);
          }
          const r = e.trim();
          if (!r) {
            throw new Error("Fallback method also failed to get branch information");
          }
          p.CosyLogger.info("Successfully retrieved branch using fallback method: " + r);
          return r;
        } catch (e) {
          p.CosyLogger.error("Fallback method also failed: " + (e instanceof Error ? e.message : String(e)));
          throw e;
        }
      }
    } catch (e) {
      if (e instanceof Error) {
        p.CosyLogger.warn("get current branch error: " + e.message);
      }
      return "";
    }
  }
  onBranchChange(e, t) {
    let n = e.state.HEAD?.name || "";
    return e.state.onDidChange(() => {
      const r = e.state.HEAD?.name || "";
      if (r !== n) {
        n = r;
        t(r);
      }
    });
  }
  startBranchChangeListener() {
    const e = a.workspace.workspaceFolders?.[0]?.uri;
    if (!this.gitAPI || !e) {
      p.CosyLogger.warn("Unable to start branch change listener: Git API unavailable or workspace not found");
      return;
    }
    if (this.gitAPI.state !== "initialized") {
      p.CosyLogger.warn("Git API not initialized yet, waiting for initialization to complete");
      return;
    }
    const t = this.gitAPI.getRepository(e);
    if (!t) {
      p.CosyLogger.warn("Unable to start branch change listener: Git repository not found", e?.toString());
      return;
    }
    if (this.branchChangeDisposable) {
      this.branchChangeDisposable.dispose();
      this.branchChangeDisposable = undefined;
    }
    this.branchChangeDisposable = this.onBranchChange(t, e => {
      this.cachedCurrentBranch = e;
      p.CosyLogger.info(`Branch switched to: ${e}, cache updated`);
      (0, T.sendDataToOwnIde)({
        type: "git:branchChange",
        data: {
          branchName: e
        }
      });
    });
    this.disposables.push(this.branchChangeDisposable);
    const n = t.state.HEAD?.name || "";
    this.cachedCurrentBranch = n;
    p.CosyLogger.info(`Branch change listener started, current branch: ${n || "no branch"}, cache initialized`);
  }
  async applyFileDiffsCommand(e, t) {
    try {
      const n = a.workspace.workspaceFolders?.[0]?.uri;
      if (!n) {
        throw new Error("Workspace not found");
      }
      const r = n.fsPath;
      const i = {
        writeToDisk: false,
        ...t,
        workspacePath: t?.workspacePath || r
      };
      const s = await (0, v.applyFileDiffs)(e, i);
      p.CosyLogger.info(`applyFileDiffs completed: ${s.successCount}/${e.length} files successful, ${s.conflictCount} files conflicted`);
      return s;
    } catch (e) {
      if (e instanceof Error) {
        p.CosyLogger.error("applyFileDiffs execution failed: " + e.message);
        throw e;
      }
      throw new Error("Unknown error occurred during applyFileDiffs execution");
    }
  }
  dispose() {
    for (const e of [...this.disposables]) {
      if (e) {
        e.dispose();
      }
    }
    this.disposables = [];
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = undefined;
    }
    this.cachedCurrentBranch = "";
  }
};