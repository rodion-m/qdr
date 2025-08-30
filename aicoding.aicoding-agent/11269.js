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
exports.TerminalTool = undefined;
const l = o(require("./89496.js"));
const c = a(require("./59240.js"));
const u = a(require("./42405.js"));
const d = require("./78262.js");
const _ = require("./77893.js");
const h = require("./7137.js");
const f = require("./21234.js");
const p = require("./82763.js");
const m = require("./12862.js");
const g = require("./53322.js");
const y = require("./44402.js");
const b = "Iteration timeout";
exports.TerminalTool = class {
  constructor() {
    this.disposables = [];
    this.terminals = [];
  }
  async run(e, t) {
    try {
      const n = await this.createOrGetTerminalInstance(e, t);
      n.terminal.show(true);
      const r = await this.executeCommand(n, e.command, t, e.is_background);
      if (!r) {
        return;
      }
      return {
        success: r.success,
        errorMessage: r.errorMessage,
        result: {
          terminalId: n.id,
          content: r.output,
          isBackground: r.isBackground,
          exitCode: r.exitCode,
          toolCallId: t?.toolCallId
        }
      };
    } catch (e) {
      h.CosyLogger.error("Qoder run terminal error: " + e?.message);
    }
  }
  async executeCommand(e, t, n, r) {
    const i = e.terminal;
    let s;
    let o = "";
    let a = false;
    let c = "";
    this.setTerminalInstanceRunning(e, true);
    l.window.onDidChangeTerminalShellIntegration(({
      terminal: t
    }) => {
      if (t === e.terminal) {
        l.window.onDidEndTerminalShellExecution(t => {
          if (t.terminal === e.terminal) {
            _.Global.postMessageToWebView(p.WebViewMessageTypes.MSG_TYPE_TOOL_UPDATE_TERMINAL_EXIT_CODE, {
              terminalId: e.id,
              exitCode: t.exitCode,
              toolCallId: e.toolCalls[e.toolCalls.length - 1].toolCallId
            });
          }
        });
      }
    });
    const d = await this.executeCommandWithPlatformStrategy(i, t);
    if (d) {
      s = {
        read: () => d
      };
    }
    if (s) {
      const t = s.read();
      let l = Date.now();
      let d = false;
      let f = false;
      if (r) {
        setTimeout(() => {
          if (!f) {
            i.sendText("");
          }
        }, 7000);
      }
      h.CosyLogger.trace(`TOOL_INVOKE_RESULT run_in_terminal exec ${n?.toolCallId}`);
      _.Global.postMessageToWebView(p.WebViewMessageTypes.MSG_TYPE_TOOL_INVOKE_RESULT, {
        toolCallId: n?.toolCallId,
        name: n?.name,
        success: true,
        errorMessage: c,
        result: {
          terminalId: e.id,
          content: o
        }
      });
      try {
        for await (const i of async function* (e, t = 10000) {
          const n = e[Symbol.asyncIterator]();
          let r;
          try {
            const e = n.next();
            const i = new Promise((e, n) => {
              r = setTimeout(() => {
                n(new Error(b));
              }, t);
            });
            const s = await Promise.race([e, i]);
            clearTimeout(r);
            if (s.done) {
              return;
            }
            yield s.value;
            for await (const e of {
              [Symbol.asyncIterator]: () => n
            }) {
              yield e;
            }
          } finally {
            clearTimeout(r);
            if (typeof n.return == "function") {
              await n.return();
            }
          }
        }(t, 10000)) {
          h.CosyLogger.trace(`TOOL_INVOKE_RESULT run_in_terminal streaming ${n?.toolCallId} | ${i}`);
          o += (0, u.default)(i);
          d = true;
          const t = this.getToolCall(e, n);
          _.Global.postMessageToWebView(p.WebViewMessageTypes.MSG_TYPE_TOOL_INVOKE_RESULT, {
            toolCallId: n?.toolCallId,
            name: n?.name,
            success: true,
            errorMessage: c,
            result: {
              terminalId: e.id,
              content: o,
              isBackground: t?.isBackground,
              exitCode: t?.exitCode
            }
          });
          if (r && !f && n && Date.now() - l > 5000) {
            f = true;
            const t = {
              toolCallId: n.toolCallId,
              name: n.name,
              success: true,
              errorMessage: "",
              result: {
                terminalId: e.id,
                content: this.truncateOutput(o)
              }
            };
            _.Global.languageClient.sendToolInvokeResult(t);
          }
          const s = this.terminals.findIndex(t => t.id === e.id);
          if (s !== -1) {
            const e = this.terminals[s]?.toolCalls.findIndex(e => e.toolCallId === n?.toolCallId);
            if (e !== -1) {
              this.terminals[s].toolCalls[e].output = o;
            }
          }
          if (t?.isBackground || t?.exitCode === 130) {
            break;
          }
        }
      } catch (e) {
        h.CosyLogger.error(`TOOL_INVOKE_RESULT run_in_terminal exec Error! ${n?.toolCallId}`);
        if (e.message !== b) {
          throw e;
        }
        c = g.MSG_NO_TERMINAL_SHELLINTEGRATION_API;
        h.CosyLogger.error(`TOOL_INVOKE_RESULT run_in_terminal wait stream timeout ${n?.toolCallId}`);
      }
      a = true;
      o = this.deleteUselessEndChars(o);
      _.Global.postMessageToWebView(p.WebViewMessageTypes.MSG_TYPE_TOOL_INVOKE_RESULT, {
        toolCallId: n?.toolCallId,
        name: n?.name,
        success: a,
        errorMessage: c,
        result: {
          terminalId: e.id,
          content: o,
          isBackground: this.getToolCall(e, n)?.isBackground,
          exitCode: this.getToolCall(e, n)?.exitCode
        }
      });
      if (!d && !o) {
        const t = await (0, y.getLatestTerminalOutput)().catch(() => "");
        if (t && t.trim()) {
          o = `${m.L10nUtils.t("terminal.cant.get.output.prompt.fallback")}\n\n${t}`;
          _.Global.postMessageToWebView(p.WebViewMessageTypes.MSG_TYPE_TOOL_INVOKE_RESULT, {
            toolCallId: n?.toolCallId,
            name: n?.name,
            success: a,
            errorMessage: c,
            result: {
              terminalId: e.id,
              content: o,
              isBackground: this.getToolCall(e, n)?.isBackground,
              exitCode: this.getToolCall(e, n)?.exitCode
            }
          });
        } else {
          o = m.L10nUtils.t("terminal.cant.get.output.prompt");
        }
      }
      h.CosyLogger.trace(`TOOL_INVOKE_RESULT run_in_terminal stream end ${n?.toolCallId}`, o);
    } else {
      a = true;
      const e = await (0, y.getLatestTerminalOutput)().catch(() => "");
      o = e && e.trim() ? `${m.L10nUtils.t("terminal.cant.get.output.prompt.fallback")}\n\n${e}` : m.L10nUtils.t("terminal.cant.get.output.prompt");
    }
    if (!this.getToolCall(e, n)?.isBackground) {
      this.setTerminalInstanceRunning(e, false);
    }
    return {
      success: a,
      errorMessage: c,
      output: this.truncateOutput(o),
      isBackground: this.getToolCall(e, n)?.isBackground,
      exitCode: this.getToolCall(e, n)?.exitCode
    };
  }
  async getOutput(e) {
    this.clearClosedTerminals();
    const t = this.terminals.find(t => t.id === e.terminalId);
    if (!t) {
      return;
    }
    const n = t.toolCalls[t.toolCalls.length - 1];
    if (!n) {
      try {
        const e = await (0, y.getLatestTerminalOutput)();
        if (e && e.trim()) {
          return {
            terminalId: t.id,
            content: this.truncateOutput(`${m.L10nUtils.t("terminal.cant.get.output.prompt.fallback")}\n\n${e}`)
          };
        }
      } catch (e) {
        h.CosyLogger.error("Failed to get latest terminal output as fallback:", e);
      }
      return {
        terminalId: t.id,
        content: m.L10nUtils.t("terminal.cant.get.output.prompt")
      };
    }
    return {
      terminalId: t.id,
      content: this.truncateOutput(n.output || "")
    };
  }
  async showAllTerminals() {
    this.terminals.forEach(e => {
      e.terminal.show(true);
    });
  }
  async showTerminal(e) {
    const t = this.terminals.find(t => t.id === e);
    t?.terminal.show(true);
  }
  async cancelRunningTerminal(e, t) {
    const n = this.terminals.findIndex(t => t.id === e);
    if (n !== -1) {
      const e = this.terminals[n]?.toolCalls.findIndex(e => e.toolCallId === t);
      if (e !== -1) {
        this.terminals[n].toolCalls[e].exitCode = 130;
      }
      this.terminals[n].terminal.sendText("");
    }
  }
  async setRunningTerminalToBackground(e, t) {
    const n = this.terminals.findIndex(t => t.id === e);
    if (n !== -1) {
      const e = this.terminals[n]?.toolCalls.findIndex(e => e.toolCallId === t);
      if (e !== -1) {
        this.terminals[n].toolCalls[e].isBackground = true;
        this.terminals[n].terminal.show(true);
        this.terminals[n].terminal.sendText("");
      }
    }
  }
  getToolCall(e, t) {
    const n = this.terminals.find(t => t.id === e.id)?.toolCalls.find(e => e.toolCallId === t?.toolCallId);
    return n;
  }
  deleteUselessEndChars(e) {
    const t = e.trimEnd().split("\n");
    if (t.length) {
      const e = t[t.length - 1];
      t[t.length - 1] = e.replace(/[%$#>]\s*$/, "");
    }
    return t.join("\n").trimEnd();
  }
  truncateOutput(e) {
    const t = 9437184;
    const n = e => new TextEncoder().encode(e).length;
    if (n(e) <= t) {
      return e;
    }
    const r = "\n\n[... 输出内容过长，中间部分已省略 ...]\n\n";
    const i = t - n(r);
    const s = Math.floor(i * 0.6);
    const o = i - s;
    let a = "";
    let l = 0;
    let c = e.length;
    while (l <= c) {
      const t = Math.floor((l + c) / 2);
      const r = e.substring(0, t);
      if (n(r) <= s) {
        a = r;
        l = t + 1;
      } else {
        c = t - 1;
      }
    }
    let u = "";
    l = 0;
    c = e.length;
    while (l <= c) {
      const t = Math.floor((l + c) / 2);
      const r = e.substring(e.length - t);
      if (n(r) <= o) {
        u = r;
        l = t + 1;
      } else {
        c = t - 1;
      }
    }
    return a + r + u;
  }
  async getStreamFromEvent(e, t) {
    if (l.window.onDidStartTerminalShellExecution) {
      return new Promise(n => {
        let r = false;
        let i = null;
        const s = setTimeout(() => {
          if (!r) {
            r = true;
            h.CosyLogger.trace("Timeout waiting for shell execution event");
            if (i) {
              i.dispose();
            }
            n(null);
          }
        }, 2000);
        i = l.window.onDidStartTerminalShellExecution(o => {
          if (!r) {
            if (o.terminal === e) {
              if (o.commandLine === undefined || o.commandLine === t) {
                r = true;
                clearTimeout(s);
                h.CosyLogger.trace("Shell execution event captured for terminal", e.name);
                if (i) {
                  i.dispose();
                }
                n(o.execution.read());
              }
            }
          }
        });
        e.show(true);
        e.sendText(t, true);
      });
    } else {
      h.CosyLogger.trace("onDidStartTerminalShellExecution API not available");
      return null;
    }
  }
  async waitForShellIntegration(e) {
    try {
      await (0, c.default)(() => !!e.shellIntegration, {
        timeout: 2000,
        interval: 100
      });
      return true;
    } catch (t) {
      h.CosyLogger.trace(`Shell integration initialization timeout for terminal: ${e.name}`);
      return false;
    }
  }
  async executeCommandWithPlatformStrategy(e, t) {
    if (f.ProcessUtils.isWindowsOS()) {
      try {
        const n = await this.getStreamFromEvent(e, t);
        if (n) {
          h.CosyLogger.trace("Windows: Successfully obtained stream from event");
          return n;
        }
      } catch (e) {
        h.CosyLogger.error("Windows: Error getting stream from event:", e);
      }
      if ((await this.waitForShellIntegration(e)) && e.shellIntegration) {
        try {
          h.CosyLogger.trace("Windows: Falling back to shellIntegration executeCommand");
          return e.shellIntegration.executeCommand(t).read();
        } catch (e) {
          h.CosyLogger.error("Windows: Error with shellIntegration executeCommand:", e);
        }
      }
    } else {
      if ((await this.waitForShellIntegration(e)) && e.shellIntegration) {
        try {
          h.CosyLogger.trace("Non-Windows: Using shellIntegration executeCommand");
          return e.shellIntegration.executeCommand(t).read();
        } catch (e) {
          h.CosyLogger.error("Non-Windows: Error with shellIntegration executeCommand:", e);
        }
      }
      try {
        const n = await this.getStreamFromEvent(e, t);
        if (n) {
          h.CosyLogger.trace("Non-Windows: Successfully obtained stream from event fallback");
          return n;
        }
      } catch (e) {
        h.CosyLogger.error("Non-Windows: Error getting stream from event fallback:", e);
      }
    }
    return null;
  }
  async createOrGetTerminalInstance(e, t) {
    const {
      cwd: n,
      is_background: r,
      command: i
    } = e;
    this.clearClosedTerminals();
    const s = this.isCdToAbsolutePathCommand(i);
    if (this.terminals && this.terminals.length > 0) {
      for (const e of this.terminals) {
        if (e.running) {
          continue;
        }
        if (!(await this.waitForShellIntegration(e.terminal)) || !e.terminal.shellIntegration) {
          continue;
        }
        const r = e.terminal.shellIntegration.cwd;
        if (r && l.Uri.file(n).fsPath === r.fsPath) {
          if (t?.toolCallId) {
            e.toolCalls.push({
              toolCallId: t?.toolCallId
            });
          }
          return e;
        }
      }
      if (s) {
        const e = this.terminals.find(e => !e.running);
        if (e) {
          if (t?.toolCallId) {
            e.toolCalls.push({
              toolCallId: t?.toolCallId
            });
          }
          return e;
        }
      }
    }
    return this.createTerminal({
      cwd: n,
      hideFromUser: false,
      toolInvokeReqParams: t
    });
  }
  isCdToAbsolutePathCommand(e) {
    if (!e || typeof e != "string") {
      return false;
    }
    const t = e.trim().match(/^cd\s+(.+)$/i);
    if (!t) {
      return false;
    }
    const n = t[1].trim().replace(/^["']|["']$/g, "");
    return n.startsWith("/") || /^[a-zA-Z]:[/\\]/.test(n) || n.startsWith("\\\\");
  }
  setTerminalInstanceRunning(e, t) {
    this.terminals = this.terminals.map(n => {
      if (n.id === e.id) {
        n.running = t;
      }
      return n;
    });
  }
  async createTerminal({
    cwd: e,
    hideFromUser: t,
    toolInvokeReqParams: n
  }) {
    const r = {
      terminal: l.window.createTerminal({
        cwd: e,
        hideFromUser: t,
        env: {
          PAGER: "cat"
        }
      }),
      running: false,
      id: d.CosyUtils.generateUUID(),
      toolCalls: n ? [{
        toolCallId: n.toolCallId
      }] : []
    };
    this.terminals.push(r);
    return r;
  }
  clearClosedTerminals() {
    if (this.terminals && this.terminals.length > 0) {
      this.terminals.forEach(e => {
        if (e.terminal.exitStatus !== undefined) {
          this.deleteTerminal(e.id);
        }
      });
    }
  }
  deleteTerminal(e) {
    this.terminals = this.terminals.filter(t => t.id !== e);
  }
  dispose() {
    for (const e of [...this.disposables]) {
      e.dispose();
    }
    this.disposables = [];
  }
};