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
exports.ToolInvokeHandler = undefined;
exports.searchSymbolRelationShip = m;
const a = require("./77893.js");
const l = require("./82763.js");
const c = require("./7137.js");
const u = require("./53322.js");
const d = require("./89189.js");
const _ = o(require("./89496.js"));
const h = o(require("./57147.js"));
const f = require("./41809.js");
async function p(e) {
  const t = await a.Global.terminalTool.run(e.parameters, e);
  const n = {
    toolCallId: e.toolCallId,
    name: e.name,
    success: t?.success || true,
    errorMessage: t?.errorMessage || "",
    result: t?.result
  };
  a.Global.languageClient.sendToolInvokeResult(n);
  let r = n;
  if (t?.errorMessage === u.MSG_NO_TERMINAL_SHELLINTEGRATION_API && r.result?.content) {
    r.result.content = "";
  }
  a.Global.postMessageToWebView(l.WebViewMessageTypes.MSG_TYPE_TOOL_INVOKE_RESULT, r);
  c.CosyLogger.trace(`TOOL_INVOKE_RESULT run_in_terminal invoked ${e.toolCallId}`);
  return n;
}
async function m(e) {
  const t = e.parameters;
  return (await _.commands.executeCommand("aicoding.searchSymbolRelations", t)) || {
    relations: {
      reference: [],
      implement: [],
      extend: [],
      referenceBy: [],
      implementBy: [],
      extendBy: []
    },
    centerSymbol: undefined
  };
}
exports.ToolInvokeHandler = class {
  async handle(...e) {
    let t = e[0];
    c.CosyLogger.trace(`TOOL_INVOKE_RESULT run_in_terminal invoke ${t.toolCallId}`, t);
    if (t?.name) {
      switch (t?.name) {
        case u.ToolNameEnum.run_in_terminal:
          if (t?.async) {
            p(t);
            return {
              toolCallId: t.toolCallId,
              name: t.name,
              success: true,
              errorMessage: "",
              result: undefined
            };
          } else {
            return await p(t);
          }
        case u.ToolNameEnum.get_terminal_output:
          {
            const e = await a.Global.terminalTool.getOutput(t.parameters);
            return {
              toolCallId: t.toolCallId,
              name: t.name,
              success: true,
              errorMessage: "",
              result: e
            };
          }
        case u.ToolNameEnum.get_problems:
          {
            const e = await a.Global.problemTool.getProblems(t.parameters);
            return {
              toolCallId: t.toolCallId,
              name: t.name,
              success: true,
              errorMessage: "",
              result: {
                problems: e || []
              }
            };
          }
        case u.ToolNameEnum.search_symbol:
          {
            const e = await async function (e) {
              const t = e.parameters;
              if ((0, f.isOwnIDE)()) {
                return (await _.commands.executeCommand("aicoding.symbols.search", t)) || {
                  symbols: []
                };
              }
              const n = await (0, d.findSymbolsInWorkspace)(t.query);
              if (!n) {
                return {
                  symbols: []
                };
              }
              const r = e => {
                switch (e) {
                  case _.SymbolKind.Class:
                    return u.SymbolType.CLASS;
                  case _.SymbolKind.Enum:
                    return u.SymbolType.ENUM;
                  case _.SymbolKind.Interface:
                    return u.SymbolType.INTERFACE;
                  case _.SymbolKind.Function:
                    return u.SymbolType.FUNCTION;
                  case _.SymbolKind.Method:
                    return u.SymbolType.METHOD;
                  case _.SymbolKind.Variable:
                    return u.SymbolType.VARIABLE;
                  case _.SymbolKind.Constant:
                    return u.SymbolType.CONSTANT;
                  case _.SymbolKind.Field:
                    return u.SymbolType.FIELD;
                  case _.SymbolKind.Object:
                    return u.SymbolType.OBJECT;
                  case _.SymbolKind.Struct:
                    return u.SymbolType.STRUCT;
                  default:
                    return u.SymbolType.VARIABLE;
                }
              };
              return {
                symbols: n.filter(e => e.location.uri.fsPath.startsWith(t.workspacePath)).map(e => {
                  const n = e.location.range;
                  const i = e.location.uri.fsPath;
                  let s = "";
                  try {
                    s = h.readFileSync(i, "utf8").split("\n").slice(n.start.line, n.end.line + 1).join("\n");
                  } catch (e) {
                    c.CosyLogger.error(`Failed to read file: ${i}`, e);
                  }
                  return {
                    symbolName: e.name,
                    symbolKey: `${e.containerName}.${e.name}`,
                    symbolType: r(e.kind),
                    workspacePath: t.workspacePath,
                    filePath: i,
                    startLine: n.start.line,
                    endLine: n.end.line,
                    startOffset: n.start.character,
                    endOffset: n.end.character,
                    snippet: s
                  };
                })
              };
            }(t);
            return {
              toolCallId: t.toolCallId,
              name: t.name,
              success: true,
              errorMessage: "",
              result: e
            };
          }
        case u.ToolNameEnum.search_symbol_relationship:
          {
            const e = await m(t);
            return {
              toolCallId: t.toolCallId,
              name: t.name,
              success: true,
              errorMessage: "",
              result: e
            };
          }
        case u.ToolNameEnum.read_file:
          {
            const e = await async function (e) {
              try {
                const t = e.parameters;
                if (!t?.file_path) {
                  return {
                    success: false,
                    errorMessage: "Missing file_path parameter"
                  };
                }
                const {
                  file_path: n,
                  range: r
                } = t;
                c.CosyLogger.debug(`ReadFile tool request for file: ${n}`, t);
                const i = _.Uri.file(n);
                const s = _.window.visibleTextEditors.find(e => e.document.uri.fsPath === n);
                let o;
                let a;
                let l;
                let u;
                if (s) {
                  o = s.document;
                  c.CosyLogger.debug(`File ${n} found in open editor`);
                } else {
                  try {
                    o = await _.workspace.openTextDocument(i);
                    c.CosyLogger.debug(`File ${n} opened via workspace API`);
                  } catch (e) {
                    c.CosyLogger.error(`Failed to open document: ${e}`);
                    return {
                      success: false,
                      errorMessage: `Failed to open document: ${e}`
                    };
                  }
                }
                if (r) {
                  const e = new _.Position(r.startLine, 0);
                  const t = new _.Position(r.endLine + 1, 0);
                  const n = new _.Range(e, t);
                  const i = o.validateRange(n);
                  a = o.getText(i);
                  l = i.start.line;
                  u = i.end.line;
                  c.CosyLogger.debug(`Read text from line ${r.startLine} to ${r.endLine}`);
                } else {
                  a = o.getText();
                  c.CosyLogger.debug(`Read entire document content, length: ${a.length}`);
                }
                return {
                  success: true,
                  data: {
                    path: n,
                    content: a,
                    startLine: l,
                    endLine: u,
                    isDirty: o.isDirty,
                    version: o.version,
                    languageId: o.languageId
                  }
                };
              } catch (e) {
                c.CosyLogger.error(`ReadFile tool error: ${e}`);
                return {
                  success: false,
                  errorMessage: `Unexpected error: ${e}`
                };
              }
            }(t);
            return {
              toolCallId: t.toolCallId,
              name: t.name,
              success: e.success,
              errorMessage: e.errorMessage || "",
              result: e.success ? e.data : undefined
            };
          }
        case u.ToolNameEnum.save_file:
          {
            const e = await async function (e) {
              try {
                const t = e.parameters;
                if (!t?.file_path) {
                  return {
                    success: false,
                    errorMessage: "Missing file_path parameter"
                  };
                }
                const {
                  file_path: n
                } = t;
                c.CosyLogger.debug(`SaveFile tool request for file: ${n}`, t);
                _.Uri.file(n);
                const r = _.window.visibleTextEditors.find(e => e.document.uri.fsPath === n);
                let i;
                let s;
                let o;
                let a;
                if (r) {
                  i = r.document;
                  c.CosyLogger.debug(`File ${n} found in open editor, isDirty: ${i.isDirty}`);
                  s = i.version;
                  a = i.languageId;
                  if (i.isDirty) {
                    if (!(await i.save())) {
                      c.CosyLogger.error(`Failed to save file: ${n}`);
                      return {
                        success: false,
                        errorMessage: `Failed to save file: ${n}`
                      };
                    }
                    c.CosyLogger.debug(`File ${n} saved successfully`);
                    o = i.version;
                  } else {
                    c.CosyLogger.debug(`File ${n} has no unsaved changes`);
                    o = i.version;
                  }
                }
                const l = {
                  path: n,
                  saved: true,
                  previousVersion: s,
                  currentVersion: o,
                  languageId: a
                };
                c.CosyLogger.debug(`SaveFile tool completed successfully for: ${n}`);
                return {
                  success: true,
                  data: l
                };
              } catch (e) {
                c.CosyLogger.error(`SaveFile tool error: ${e}`);
                return {
                  success: false,
                  errorMessage: `Unexpected error: ${e}`
                };
              }
            }(t);
            return {
              toolCallId: t.toolCallId,
              name: t.name,
              success: e.success,
              errorMessage: e.errorMessage || "",
              result: e.success ? e.data : undefined
            };
          }
      }
    }
  }
  interestedMessage() {
    return "tool/invoke";
  }
};