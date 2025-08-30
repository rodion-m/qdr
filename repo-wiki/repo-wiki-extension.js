(() => {
  "use strict";

  var e = {
    747: (e, t, i) => {
      var n;
      var r = Object.defineProperty;
      var o = Object.getOwnPropertyDescriptor;
      var s = Object.getOwnPropertyNames;
      var a = Object.prototype.hasOwnProperty;
      var l = {};
      ((e, t) => {
        for (var i in t) {
          r(e, i, {
            get: t[i],
            enumerable: true
          });
        }
      })(l, {
        config: () => h,
        t: () => p
      });
      n = l;
      e.exports = ((e, t, i, n) => {
        if (t && typeof t == "object" || typeof t == "function") {
          for (let i of s(t)) {
            if (!a.call(e, i) && i !== undefined) {
              r(e, i, {
                get: () => t[i],
                enumerable: !(n = o(t, i)) || n.enumerable
              });
            }
          }
        }
        return e;
      })(r({}, "__esModule", {
        value: true
      }), n);
      var c;
      var d = i(896);
      var u = i(943);
      function h(e) {
        if ("contents" in e) {
          c = typeof e.contents == "string" ? JSON.parse(e.contents) : e.contents;
        } else if ("fsPath" in e) {
          t = e.fsPath;
          const i = (0, d.readFileSync)(t, "utf8");
          const n = JSON.parse(i);
          c = w(n) ? n.contents.bundle : n;
        } else {
          var t;
          if (e.uri) {
            let t = e.uri;
            if (typeof e.uri == "string") {
              t = new URL(e.uri);
            }
            return new Promise((e, i) => {
              (async function (e) {
                if (e.protocol === "file:") {
                  return await (0, u.readFile)(e, "utf8");
                }
                if (e.protocol === "http:" || e.protocol === "https:") {
                  const t = await fetch(e.toString(), {
                    headers: {
                      "Accept-Encoding": "gzip, deflate",
                      Accept: "application/json"
                    },
                    redirect: "follow"
                  });
                  if (!t.ok) {
                    let i = `Unexpected ${t.status} response while trying to read ${e}`;
                    try {
                      i += `: ${await t.text()}`;
                    } catch {}
                    throw new Error(i);
                  }
                  return await t.text();
                }
                throw new Error("Unsupported protocol");
              })(t).then(t => {
                try {
                  const i = JSON.parse(t);
                  c = w(i) ? i.contents.bundle : i;
                  e();
                } catch (e) {
                  i(e);
                }
              }).catch(e => {
                i(e);
              });
            });
          }
        }
      }
      function p(...e) {
        const t = e[0];
        let i;
        let n;
        let r;
        if (typeof t == "string") {
          i = t;
          n = t;
          e.splice(0, 1);
          r = e && typeof e[0] == "object" ? e[0] : e;
        } else {
          if (t instanceof Array) {
            const i = e.slice(1);
            if (t.length !== i.length + 1) {
              throw new Error("expected a string as the first argument to l10n.t");
            }
            let n = t[0];
            for (let e = 1; e < t.length; e++) {
              n += `{${e - 1}}${t[e]}`;
            }
            return p(n, ...i);
          }
          n = t.message;
          i = n;
          if (t.comment && t.comment.length > 0) {
            i += `/${Array.isArray(t.comment) ? t.comment.join("") : t.comment}`;
          }
          r = t.args ?? {};
        }
        const o = c?.[i];
        if (o) {
          if (typeof o == "string") {
            return f(o, r);
          } else if (o.comment) {
            return f(o.message, r);
          } else {
            return f(n, r);
          }
        } else {
          return f(n, r);
        }
      }
      var g = /{([^}]+)}/g;
      function f(e, t) {
        if (Object.keys(t).length === 0) {
          return e;
        } else {
          return e.replace(g, (e, i) => t[i] ?? e);
        }
      }
      function w(e) {
        return typeof e?.contents?.bundle == "object" && typeof e?.version == "string";
      }
    },
    256: function (e, t, i) {
      var n;
      var r = this && this.__createBinding || (Object.create ? function (e, t, i, n = i) {
        var r = Object.getOwnPropertyDescriptor(t, i);
        if (!r || !!("get" in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[i];
            }
          };
        }
        Object.defineProperty(e, n, r);
      } : function (e, t, i, n = i) {
        e[n] = t[i];
      });
      var o = this && this.__setModuleDefault || (Object.create ? function (e, t) {
        Object.defineProperty(e, "default", {
          enumerable: true,
          value: t
        });
      } : function (e, t) {
        e.default = t;
      });
      var s = this && this.__importStar || (n = function (e) {
        n = Object.getOwnPropertyNames || function (e) {
          var t = [];
          for (var i in e) {
            if (Object.prototype.hasOwnProperty.call(e, i)) {
              t[t.length] = i;
            }
          }
          return t;
        };
        return n(e);
      }, function (e) {
        if (e && e.__esModule) {
          return e;
        }
        var t = {};
        if (e != null) {
          for (var i = n(e), s = 0; s < i.length; s++) {
            if (i[s] !== "default") {
              r(t, e, i[s]);
            }
          }
        }
        o(t, e);
        return t;
      });
      Object.defineProperty(t, "__esModule", {
        value: true
      });
      t.activate = async function (e) {
        u.L10nUtils.ensureInitialize(e);
        const t = a.extensions.getExtension("aicoding.aicoding-agent");
        if (!t || !t.isActive) {
          return;
        }
        const i = t.exports;
        const n = new h.StatusManager(e, i);
        a.commands.executeCommand("setContext", "repoWiki.generationInProgress", true);
        const r = new l.RepoWikiTreeProvider(e, i, n);
        const o = a.window.createTreeView("repoWiki.fileTree", {
          treeDataProvider: r,
          showCollapseAll: true
        });
        o.onDidChangeVisibility(e => {
          r.setVisible(e.visible);
        });
        o.onDidChangeSelection(() => {
          n.setComponentVisibility("tree", true);
        });
        o.onDidCollapseElement(() => {
          n.setComponentVisibility("tree", true);
        });
        o.onDidExpandElement(() => {
          n.setComponentVisibility("tree", true);
        });
        const s = new d.RepoWikiOverviewWebviewProvider(e.extensionUri, i, n, e);
        e.subscriptions.push(a.window.registerWebviewViewProvider(d.RepoWikiOverviewWebviewProvider.viewType, s, {
          webviewOptions: {
            retainContextWhenHidden: true
          }
        }));
        n.setComponentReferences(o, s);
        a.window.onDidChangeWindowState(e => {
          if (e.focused) {
            setTimeout(() => {
              n.setComponentVisibility("tree", o.visible);
              n.setComponentVisibility("webview", s.visible);
            }, 100);
          } else {
            n.setComponentVisibility("tree", false);
            n.setComponentVisibility("webview", false);
          }
        });
        const g = a.window.registerFileDecorationProvider({
          provideFileDecoration(e) {
            if (e.scheme === "repo-wiki-disabled") {
              return {
                color: new a.ThemeColor("disabledForeground"),
                tooltip: p.t("Document not completed, temporarily unavailable")
              };
            }
          }
        });
        e.subscriptions.push(g);
        const f = [a.commands.registerCommand("repoWiki.openFile", async t => {
          if (t) {
            try {
              let i = t;
              if (!t.loaded || !t.content) {
                i = await r.loadFileContent(t);
              }
              const n = function (e) {
                let t = e.replace(/\[([^\]]+)\]\(file:\/\/([^)]+)\)/g, (e, t, i) => `<a href="file://${i}">${t}</a>`);
                t = t.replace(/(^|[^"'])file:\/\/([^)\s<>"']+)/g, (e, t, i) => `${t}<a href="file://${i}">${i}</a>`);
                return t;
              }(await a.commands.executeCommand("markdown.api.render", i.content));
              c.RepoWikiMarkdownViewProvider.createOrShow(e.extensionUri, i, n);
            } catch (e) {
              a.window.showErrorMessage(p.t("Unable to open document: {0}", t.name));
            }
          } else {
            a.window.showWarningMessage(p.t("Document information unavailable"));
          }
        }), a.commands.registerCommand("repoWiki.fileTree.refresh", async () => {
          try {
            await r.refresh();
          } catch (e) {
            a.window.showErrorMessage(p.t("Failed to refresh document list"));
          }
        }), a.commands.registerCommand("repoWiki.retryGeneration", async e => {
          try {
            if (!e?.id) {
              a.window.showErrorMessage(p.t("Unable to retry: Document information incomplete"));
              return;
            }
            await a.window.withProgress({
              location: a.ProgressLocation.Notification,
              title: p.t("Retrying document generation: {0}", e.name),
              cancellable: false
            }, async t => {
              try {
                await i.repoWiki.regenerateWikiContent(e.id);
                t.report({
                  increment: 100,
                  message: p.t("Retry request sent")
                });
                setTimeout(() => {
                  n.refreshCatalogManually();
                }, 1000);
              } catch (e) {
                a.window.showErrorMessage(p.t("Retry generation failed: {0}", e instanceof Error ? e.message : p.t("Unknown error")));
              }
            });
          } catch (e) {
            a.window.showErrorMessage(p.t("Error occurred during retry generation"));
          }
        })];
        e.subscriptions.push(...f);
      };
      t.deactivate = function () {};
      const a = s(i(398));
      const l = i(211);
      const c = i(128);
      const d = i(870);
      const u = i(961);
      const h = i(722);
      const p = s(i(747));
    },
    128: function (e, t, i) {
      var n;
      var r = this && this.__createBinding || (Object.create ? function (e, t, i, n = i) {
        var r = Object.getOwnPropertyDescriptor(t, i);
        if (!r || !!("get" in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[i];
            }
          };
        }
        Object.defineProperty(e, n, r);
      } : function (e, t, i, n = i) {
        e[n] = t[i];
      });
      var o = this && this.__setModuleDefault || (Object.create ? function (e, t) {
        Object.defineProperty(e, "default", {
          enumerable: true,
          value: t
        });
      } : function (e, t) {
        e.default = t;
      });
      var s = this && this.__importStar || (n = function (e) {
        n = Object.getOwnPropertyNames || function (e) {
          var t = [];
          for (var i in e) {
            if (Object.prototype.hasOwnProperty.call(e, i)) {
              t[t.length] = i;
            }
          }
          return t;
        };
        return n(e);
      }, function (e) {
        if (e && e.__esModule) {
          return e;
        }
        var t = {};
        if (e != null) {
          for (var i = n(e), s = 0; s < i.length; s++) {
            if (i[s] !== "default") {
              r(t, e, i[s]);
            }
          }
        }
        o(t, e);
        return t;
      });
      Object.defineProperty(t, "__esModule", {
        value: true
      });
      t.RepoWikiMarkdownViewProvider = undefined;
      const a = s(i(398));
      const l = i(864);
      const c = s(i(747));
      const d = i(971);
      class u {
        static createOrShow(e, t, i) {
          const n = t.name;
          const r = u._openPanels.get(n);
          if (r) {
            r.reveal(a.ViewColumn.One);
            return;
          }
          const o = a.ViewColumn.One;
          const s = a.window.createWebviewPanel("repoWikiMarkdown", `${n}`, o, {
            enableScripts: true,
            localResourceRoots: [e],
            retainContextWhenHidden: true
          });
          u._openPanels.set(n, s);
          s.webview.html = u._getHtmlForWebview(s.webview, e, t, i);
          s.webview.onDidReceiveMessage(async e => {
            switch (e.type) {
              case "openLink":
                await u._handleOpenLink(e.href);
                break;
              case "mermaidTrack":
                await (0, d.trackToExtension)(e.eventType, e.eventData);
            }
          }, undefined, []);
          s.onDidDispose(() => {
            u._openPanels.delete(n);
          });
        }
        static async _handleOpenLink(e) {
          try {
            if (e.startsWith("file://")) {
              const {
                filePath: t,
                lineRange: i
              } = u._parseFileLink(e);
              let n = a.Uri.parse(t);
              let r = t.replace("file://", "");
              r = r.replace(/\/$/, "");
              const o = r.startsWith("/") || /^[a-zA-Z]:/.test(r);
              if (n.scheme === "file" && !o) {
                const e = a.workspace.workspaceFolders?.[0];
                if (e) {
                  n = a.Uri.joinPath(e.uri, r);
                }
              }
              const s = {
                viewColumn: a.ViewColumn.One
              };
              if (i) {
                const e = i.start - 1;
                const t = i.end ? i.end - 1 : e;
                s.selection = new a.Range(new a.Position(e, 0), new a.Position(t, Number.MAX_SAFE_INTEGER));
              }
              await a.commands.executeCommand("vscode.open", n, s);
            } else if (e.startsWith("http://") || e.startsWith("https://")) {
              await a.env.openExternal(a.Uri.parse(e));
            } else {
              const t = a.workspace.workspaceFolders?.[0];
              if (t) {
                const {
                  filePath: i,
                  lineRange: n
                } = u._parseFileLink(e);
                const r = a.Uri.joinPath(t.uri, i);
                const o = {
                  viewColumn: a.ViewColumn.One
                };
                if (n) {
                  const e = n.start - 1;
                  const t = n.end ? n.end - 1 : e;
                  o.selection = new a.Range(new a.Position(e, 0), new a.Position(t, Number.MAX_SAFE_INTEGER));
                }
                await a.commands.executeCommand("vscode.open", r, o);
              }
            }
          } catch (t) {
            a.window.showErrorMessage(c.t("Unable to open link: {0}", e));
          }
        }
        static _parseFileLink(e) {
          const t = e.indexOf("#");
          if (t === -1) {
            return {
              filePath: e
            };
          }
          const i = e.substring(0, t);
          const n = e.substring(t + 1).match(/^L(\d+)(?:-L(\d+))?$/);
          if (n) {
            return {
              filePath: i,
              lineRange: {
                start: parseInt(n[1], 10),
                end: n[2] ? parseInt(n[2], 10) : undefined
              }
            };
          } else {
            return {
              filePath: i
            };
          }
        }
        static _getHtmlForWebview(e, t, i, n) {
          const r = (0, l.getNonce)();
          const o = n || `<p>${c.t("Unable to render markdown content")}</p>`;
          const s = e.asWebviewUri(a.Uri.joinPath(t, "media", "markdown.css"));
          const d = e.asWebviewUri(a.Uri.joinPath(t, "media", "highlight.css"));
          const u = e.asWebviewUri(a.Uri.joinPath(t, "media", "toc.css"));
          const h = e.asWebviewUri(a.Uri.joinPath(t, "media", "toc.js"));
          const p = e.asWebviewUri(a.Uri.joinPath(t, "media", "webview-common.js"));
          const g = e.asWebviewUri(a.Uri.joinPath(t, "media", "mermaid-11.0.0", "mermaid.esm.min.mjs"));
          const f = e.asWebviewUri(a.Uri.joinPath(t, "media", "mermaid-init.js"));
          return `<!DOCTYPE html>\n            <html lang="en">\n            <head>\n                <meta charset="UTF-8">\n                <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${e.cspSource} 'unsafe-inline'; img-src ${e.cspSource} https: data: blob:; media-src ${e.cspSource} https: data: blob:; script-src ${e.cspSource} 'nonce-${r}' 'unsafe-eval'; connect-src ${e.cspSource};">\n                <meta name="viewport" content="width=device-width, initial-scale=1.0">\n                <title>${i.name}</title>\n                <link rel="stylesheet" href="${s}">\n                <link rel="stylesheet" href="${d}">\n                <link rel="stylesheet" href="${u}">\n                <style>\n                    .mermaid {\n                        display: flex;\n                        justify-content: center;\n                        margin: 1em 0;\n                    }\n                    .mermaid svg {\n                        max-width: 100%;\n                        height: auto;\n                    }\n                    /* 增强链接样式 */\n                    a[href^="file://"] {\n                        color: var(--vscode-textLink-foreground);\n                        text-decoration: none;\n                        cursor: pointer;\n                    }\n                    a[href^="file://"]:hover {\n                        text-decoration: underline;\n                        color: var(--vscode-textLink-activeForeground);\n                    }\n                </style>\n            </head>\n            <body class="vscode-${a.window.activeColorTheme.kind === a.ColorThemeKind.Light ? "light" : "dark"}">\n                <div class="markdown-container">\n                    <button class="toc-toggle" id="tocToggle">\n                        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill="currentColor" version="1.1" width="20" height="20" viewBox="0 0 20 20"><defs><clipPath id="master_svg0_259_3309"><rect x="0" y="0" width="20" height="20" rx="0"/></clipPath></defs><g clip-path="url(#master_svg0_259_3309)"><g><path d="M4.62009765625,3.70001220703125L3.10009765625,3.70001220703125L3.10009765625,5.30001220703125L4.62009765625,5.30001220703125L4.62009765625,9.20001220703125L4.60009765625,9.20001220703125L4.60009765625,10.80001220703125L4.62009765625,10.80001220703125L4.62009765625,15.40001220703125C4.62009765625,15.94121220703125,5.05889765625,16.38001220703125,5.60009765625,16.38001220703125L7.75009765625,16.38001220703125L7.75009765625,14.82001220703125L6.18009765625,14.82001220703125L6.18009765625,10.80001220703125L7.70009765625,10.80001220703125L7.70009765625,9.20001220703125L6.18009765625,9.20001220703125L6.18009765625,5.30001220703125L7.70009765625,5.30001220703125L7.70009765625,3.70001220703125L4.62009765625,3.70001220703125ZM16.90009765625,3.70001220703125L9.30009765625,3.70001220703125L9.30009765625,5.30001220703125L16.90009765625,5.30001220703125L16.90009765625,3.70001220703125ZM16.90009765625,9.20001220703125L9.30009765625,9.20001220703125L9.30009765625,10.80001220703125L16.90009765625,10.80001220703125L16.90009765625,9.20001220703125ZM9.30009765625,14.70001220703125L16.90009765625,14.70001220703125L16.90009765625,16.30001220703125L9.30009765625,16.30001220703125L9.30009765625,14.70001220703125Z" fill="currentColor" fill-opacity="0.8799999952316284"/></g></g></svg>\n                    </button>\n\n                    <div class="content" id="content">\n                        ${o}\n                    </div>\n\n                    <div class="toc-panel" id="tocPanel">\n                        <div class="toc-header">\n                            <span class="toc-title">${c.t("Table of Contents")}</span>\n                            <button class="toc-close" id="tocClose">×</button>\n                        </div>\n                        <div class="toc-content">\n                            <ul class="toc-list" id="tocList"></ul>\n                            <div class="toc-empty" id="tocEmpty" style="display: none;">\n                                ${c.t("No headings available")}\n                            </div>\n                        </div>\n                    </div>\n                </div>\n\n                <script nonce="${r}" src="${p}"><\/script>\n                <script nonce="${r}" src="${h}"><\/script>\n                <script nonce="${r}" data-mermaid-uri="${g}" src="${f}"><\/script>\n            </body>\n            </html>`;
        }
      }
      t.RepoWikiMarkdownViewProvider = u;
      u._openPanels = new Map();
    },
    211: function (e, t, i) {
      var n;
      var r = this && this.__createBinding || (Object.create ? function (e, t, i, n = i) {
        var r = Object.getOwnPropertyDescriptor(t, i);
        if (!r || !!("get" in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[i];
            }
          };
        }
        Object.defineProperty(e, n, r);
      } : function (e, t, i, n = i) {
        e[n] = t[i];
      });
      var o = this && this.__setModuleDefault || (Object.create ? function (e, t) {
        Object.defineProperty(e, "default", {
          enumerable: true,
          value: t
        });
      } : function (e, t) {
        e.default = t;
      });
      var s = this && this.__importStar || (n = function (e) {
        n = Object.getOwnPropertyNames || function (e) {
          var t = [];
          for (var i in e) {
            if (Object.prototype.hasOwnProperty.call(e, i)) {
              t[t.length] = i;
            }
          }
          return t;
        };
        return n(e);
      }, function (e) {
        if (e && e.__esModule) {
          return e;
        }
        var t = {};
        if (e != null) {
          for (var i = n(e), s = 0; s < i.length; s++) {
            if (i[s] !== "default") {
              r(t, e, i[s]);
            }
          }
        }
        o(t, e);
        return t;
      });
      Object.defineProperty(t, "__esModule", {
        value: true
      });
      t.RepoWikiTreeProvider = undefined;
      const a = s(i(398));
      const l = s(i(747));
      t.RepoWikiTreeProvider = class {
        constructor(e, t, i) {
          this.context = e;
          this.qoderApi = t;
          this.statusManager = i;
          this._onDidChangeTreeData = new a.EventEmitter();
          this.onDidChangeTreeData = this._onDidChangeTreeData.event;
          this.wikiFiles = [];
          this.isLoading = false;
          this.isVisible = false;
          this.statusManager.addCatalogListener(this);
          if (this.qoderApi.auth.isLogin()) {
            this.loadWikiCatalogs().then(() => {
              this._onDidChangeTreeData.fire();
            }).catch(e => {
              console.error(l.t("Failed to initialize wiki catalog loading"), e);
            });
          }
          this.context.subscriptions.push({
            dispose: () => {
              this.statusManager.removeCatalogListener(this);
            }
          });
        }
        convertWikiCatalogToMarkdownFile(e) {
          const t = e.status || "unknown";
          return {
            id: e.id,
            name: e.name,
            path: e.id,
            status: t,
            description: undefined,
            loaded: false,
            children: e.subCatalog?.map(e => this.convertWikiCatalogToMarkdownFile(e))
          };
        }
        async loadWikiCatalogs() {
          if (this.isLoading) {
            return this.wikiFiles;
          }
          this.isLoading = true;
          try {
            const e = await this.qoderApi.repoWiki.getWikiCatalogs();
            if (e.Result) {
              this.wikiFiles = e.Result.map(e => this.convertWikiCatalogToMarkdownFile(e));
            } else {
              this.wikiFiles = [];
            }
          } catch (e) {
            console.error(l.t("Failed to load wiki catalogs"), e);
            this.wikiFiles = [];
          } finally {
            this.isLoading = false;
          }
          return this.wikiFiles;
        }
        async loadFileContent(e) {
          if (e.loaded && e.content) {
            return e;
          }
          if (e.loading) {
            return new Promise(t => {
              const i = setInterval(() => {
                if (!e.loading && e.loaded) {
                  clearInterval(i);
                  t(e);
                }
              }, 100);
            });
          }
          e.loading = true;
          try {
            const t = await this.qoderApi.repoWiki.getWikiContent(e.id);
            if (t.Result?.content) {
              e.content = t.Result.content;
            } else {
              e.content = `# ${e.name}\n\n${l.t("Document ID")}: ${e.id}\n${l.t("Status")}: ${e.status}\n\n*${l.t("No content available")}*`;
            }
            e.loaded = true;
            e.loading = false;
            return e;
          } catch (t) {
            console.error(l.t("Failed to load wiki content"), t);
            e.content = `# ${e.name}\n\n${l.t("Document ID")}: ${e.id}\n${l.t("Status")}: ${e.status}\n\n*${l.t("Load failed: {0}", t instanceof Error ? t.message : l.t("Unknown error"))}*`;
            e.loaded = true;
            e.loading = false;
            a.window.showErrorMessage(l.t("Failed to load document content: {0}", e.name));
            return e;
          }
        }
        onCatalogUpdate() {
          this.autoRefreshWikiCatalogs().catch(e => {
            console.error("目录更新失败", e);
          });
        }
        setVisible(e) {
          if (this.isVisible !== e) {
            this.isVisible = e;
            this.statusManager.setComponentVisibility("tree", e);
            if (e) {
              this.refresh();
            }
          }
        }
        async autoRefreshWikiCatalogs() {
          try {
            if (!this.isVisible || this.isLoading) {
              return;
            }
            await this.loadWikiCatalogs();
            this._onDidChangeTreeData.fire();
          } catch (e) {
            console.error(l.t("Auto refresh wiki catalog failed"), e);
          }
        }
        async handleStatusRequest() {
          await this.statusManager.fetchStatusImmediately();
        }
        async refresh() {
          try {
            this.wikiFiles = [];
            this.isLoading = false;
            await this.loadWikiCatalogs();
            this._onDidChangeTreeData.fire();
          } catch (e) {
            console.error(l.t("Manual refresh wiki catalog failed"), e);
            a.window.showErrorMessage(l.t("Failed to refresh wiki catalog"));
          }
        }
        getTreeItem(e) {
          const t = e.children && e.children.length > 0;
          const i = new a.TreeItem(e.name, t ? a.TreeItemCollapsibleState.Expanded : a.TreeItemCollapsibleState.None);
          i.description = e.description;
          i.iconPath = undefined;
          if (e.status === "completed") {
            i.command = {
              command: "repoWiki.openFile",
              title: l.t("Open Markdown File"),
              arguments: [e]
            };
          } else if (e.status === "failed") {
            i.contextValue = "failedWikiItem";
            i.resourceUri = a.Uri.parse(`repo-wiki-disabled:${e.name}`);
          } else {
            i.resourceUri = a.Uri.parse(`repo-wiki-disabled:${e.name}`);
          }
          return i;
        }
        async getChildren(e) {
          if (e) {
            return e.children || [];
          } else {
            return await this.loadWikiCatalogs();
          }
        }
        getParent() {
          return null;
        }
      };
    },
    870: function (e, t, i) {
      var n;
      var r = this && this.__createBinding || (Object.create ? function (e, t, i, n = i) {
        var r = Object.getOwnPropertyDescriptor(t, i);
        if (!r || !!("get" in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[i];
            }
          };
        }
        Object.defineProperty(e, n, r);
      } : function (e, t, i, n = i) {
        e[n] = t[i];
      });
      var o = this && this.__setModuleDefault || (Object.create ? function (e, t) {
        Object.defineProperty(e, "default", {
          enumerable: true,
          value: t
        });
      } : function (e, t) {
        e.default = t;
      });
      var s = this && this.__importStar || (n = function (e) {
        n = Object.getOwnPropertyNames || function (e) {
          var t = [];
          for (var i in e) {
            if (Object.prototype.hasOwnProperty.call(e, i)) {
              t[t.length] = i;
            }
          }
          return t;
        };
        return n(e);
      }, function (e) {
        if (e && e.__esModule) {
          return e;
        }
        var t = {};
        if (e != null) {
          for (var i = n(e), s = 0; s < i.length; s++) {
            if (i[s] !== "default") {
              r(t, e, i[s]);
            }
          }
        }
        o(t, e);
        return t;
      });
      Object.defineProperty(t, "__esModule", {
        value: true
      });
      t.RepoWikiOverviewWebviewProvider = undefined;
      const a = s(i(398));
      const l = i(864);
      const c = s(i(747));
      class d {
        constructor(e, t, i, n) {
          this._extensionUri = e;
          this.qoderApi = t;
          this.statusManager = i;
          this.context = n;
          this.statusManager.addStatusListener(this);
          this.context.subscriptions.push({
            dispose: () => {
              this.statusManager.removeStatusListener(this);
            }
          });
        }
        get visible() {
          return this._webviewView?.visible ?? false;
        }
        resolveWebviewView(e, t, i) {
          this._webviewView = e;
          e.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._extensionUri]
          };
          e.webview.html = this._getHtmlForWebview(e.webview);
          this._sendI18nStrings();
          e.onDidChangeVisibility(() => {
            this.statusManager.setComponentVisibility("webview", e.visible);
          });
          this.statusManager.setComponentVisibility("webview", e.visible);
          e.webview.onDidReceiveMessage(async e => {
            switch (e.type) {
              case "repoWiki.pause":
                await this.repoWikiPause();
                break;
              case "repoWiki.resume":
                await this.repoWikiResume();
                break;
              case "repoWiki.retry":
                await this.repoWikiRetry();
                break;
              case "repoWiki.getStatus":
                await this.statusManager.fetchStatusImmediately();
            }
          }, undefined, []);
        }
        async repoWikiPause() {
          try {
            await this.qoderApi.repoWiki.pauseWikiGeneration();
          } catch (e) {
            a.window.showErrorMessage(c.t("Pause operation failed"));
          }
        }
        async repoWikiResume() {
          try {
            await this.qoderApi.repoWiki.startWikiGeneration();
          } catch (e) {
            a.window.showErrorMessage(c.t("Resume operation failed"));
          }
        }
        async repoWikiRetry() {
          try {
            await this.qoderApi.repoWiki.startWikiGeneration();
          } catch (e) {
            a.window.showErrorMessage(c.t("Retry operation failed"));
          }
        }
        onStatusUpdate(e, t) {
          this.updateStatus(e, t);
        }
        updateStatus(e, t) {
          this._webviewView?.webview.postMessage({
            type: "statusUpdate",
            status: e,
            statusDetails: t
          });
        }
        _sendI18nStrings() {
          const e = {
            waiting: c.t("Pending..."),
            queuing: c.t("Pending..."),
            initializing: c.t("Initializing..."),
            generating_directory: c.t("Generating directory..."),
            generating_document: c.t("Generating document..."),
            paused: c.t("Paused"),
            completed: c.t("Completed"),
            partly_completed: c.t("Partly completed"),
            initialization_failed: c.t("Initialization failed"),
            directory_generation_failed: c.t("Directory generation failed"),
            document_generation_failed: c.t("Document generation failed"),
            not_source_control: c.t("Source Control projects only"),
            too_many_files: c.t("Repository size limit exceeded"),
            no_file_failed: c.t("Empty Folder"),
            waiting_to_start_analysis: c.t("The repository is waiting to be analyzed…"),
            queuing_for_processing: c.t("The repository is waiting to be analyzed…"),
            initializing_analysis_system: c.t("Initializing analysis"),
            generating_document_directory_structure: c.t("Generating document directory structure"),
            generating_document_content: c.t("Generating document content"),
            generation_process_paused: c.t("Click “Continue” to resume generation"),
            document_generation_completed: c.t("Document generation completed"),
            error_during_initialization: c.t("Error during initialization"),
            error_during_directory_generation: c.t("Directory generation failed. You can regenerate it."),
            error_during_document_generation: c.t("Error during document generation"),
            project_not_in_version_control: c.t("Source Control projects only"),
            project_files_exceed_limit: c.t("Analysis is unavailable because the repository contains more than 6,000 files"),
            no_file_failed_description: c.t("The folder is empty, so the Wiki cannot be generated. Add at least one valid file in Explorer, then reopen the folder."),
            pause: c.t("Pause"),
            start: c.t("Continue"),
            retry: c.t("Retry"),
            progress_details: c.t("Progress: {0}/{1} ({2}%) - Processing: {3}, Failed: {4}"),
            completion_details: c.t("Completed: {0}/{1}, Failed: {2}"),
            unknown_status: c.t("Unknown status"),
            start_status_polling: c.t("Start status polling"),
            stop_status_polling: c.t("Stop status polling"),
            webview_visibility_changed: c.t("RepoWiki webview visibility changed: {0}")
          };
          this._webviewView?.webview.postMessage({
            type: "i18nStrings",
            strings: e
          });
        }
        _getHtmlForWebview(e) {
          const t = (0, l.getNonce)();
          const i = e.asWebviewUri(a.Uri.joinPath(this._extensionUri, "media", "repo-wiki.js"));
          const n = e.asWebviewUri(a.Uri.joinPath(this._extensionUri, "media", "repo-wiki.css"));
          const r = e.asWebviewUri(a.Uri.joinPath(this._extensionUri, "media", "loading.svg"));
          const o = e.asWebviewUri(a.Uri.joinPath(this._extensionUri, "media", "failed.svg"));
          const s = e.asWebviewUri(a.Uri.joinPath(this._extensionUri, "media", "warning.svg"));
          const d = e.asWebviewUri(a.Uri.joinPath(this._extensionUri, "media", "pause.svg"));
          return `<!DOCTYPE html>\n<html>\n<head>\n\t<meta charset="UTF-8">\n\t<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${e.cspSource} 'unsafe-inline'; script-src 'nonce-${t}'; img-src ${e.cspSource}; ">\n\t<meta name="viewport" content="width=device-width, initial-scale=1.0">\n\t<title>RepoWiki</title>\n\t<link rel="stylesheet" href="${n}">\n</head>\n<body>\n\t<div class="card">\n\t\t<div class="card_info">\n\t\t\t<div class="card_progress">\n\t\t\t\t<div class="card_progress_icon"></div>\n\t\t\t\t<span class="card_progress_text">${c.t("Waiting...")}</span>\n\t\t\t</div>\n\t\t\t<div class="card_progress_description">${c.t("Waiting to start analysis")}</div>\n\t\t</div>\n\t\t<div class="card_operation">\n\t\t\t<button class="card_operation_button" id="pauseBtn" type="button">Pause</button>\n\t\t</div>\n\t</div>\n\n\n\t<script nonce="${t}">\n\t\t// 将图标URI传递给JavaScript\n\t\twindow.iconUris = {\n\t\t\tloading: '${r}',\n\t\t\tfailed: '${o}',\n\t\t\twarning: '${s}',\n\t\t\tpause: '${d}'\n\t\t};\n\t<\/script>\n\t<script nonce="${t}" src="${i}"><\/script>\n</body>\n</html>`;
        }
      }
      t.RepoWikiOverviewWebviewProvider = d;
      d.viewType = "repoWiki.webview";
    },
    722: function (e, t, i) {
      var n;
      var r = this && this.__createBinding || (Object.create ? function (e, t, i, n = i) {
        var r = Object.getOwnPropertyDescriptor(t, i);
        if (!r || !!("get" in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[i];
            }
          };
        }
        Object.defineProperty(e, n, r);
      } : function (e, t, i, n = i) {
        e[n] = t[i];
      });
      var o = this && this.__setModuleDefault || (Object.create ? function (e, t) {
        Object.defineProperty(e, "default", {
          enumerable: true,
          value: t
        });
      } : function (e, t) {
        e.default = t;
      });
      var s = this && this.__importStar || (n = function (e) {
        n = Object.getOwnPropertyNames || function (e) {
          var t = [];
          for (var i in e) {
            if (Object.prototype.hasOwnProperty.call(e, i)) {
              t[t.length] = i;
            }
          }
          return t;
        };
        return n(e);
      }, function (e) {
        if (e && e.__esModule) {
          return e;
        }
        var t = {};
        if (e != null) {
          for (var i = n(e), s = 0; s < i.length; s++) {
            if (i[s] !== "default") {
              r(t, e, i[s]);
            }
          }
        }
        o(t, e);
        return t;
      });
      Object.defineProperty(t, "__esModule", {
        value: true
      });
      t.StatusManager = undefined;
      const a = s(i(398));
      const l = i(971);
      t.StatusManager = class {
        constructor(e, t) {
          this.context = e;
          this.qoderApi = t;
          this.isPolling = false;
          this.statusListeners = new Set();
          this.catalogListeners = new Set();
          this.hasAnyVisibleComponent = false;
          this.isLoadingCatalog = false;
          this.treeVisible = false;
          this.webviewVisible = false;
          this.context.subscriptions.push({
            dispose: () => {
              this.stopPolling();
              this.stopVisibilityCheck();
            }
          });
          this.startVisibilityCheck();
        }
        addStatusListener(e) {
          this.statusListeners.add(e);
        }
        removeStatusListener(e) {
          this.statusListeners.delete(e);
        }
        addCatalogListener(e) {
          this.catalogListeners.add(e);
        }
        removeCatalogListener(e) {
          this.catalogListeners.delete(e);
        }
        setComponentReferences(e, t) {
          this.treeViewRef = e;
          this.webviewProviderRef = t;
        }
        startVisibilityCheck() {
          this.visibilityCheckTimer = setInterval(() => {
            this.checkActualVisibility();
          }, 3000);
        }
        stopVisibilityCheck() {
          if (this.visibilityCheckTimer) {
            clearInterval(this.visibilityCheckTimer);
            this.visibilityCheckTimer = undefined;
          }
        }
        checkActualVisibility() {
          let e = false;
          let t = false;
          if (this.treeViewRef) {
            e = this.treeViewRef.visible;
          }
          if (this.webviewProviderRef && this.webviewProviderRef.visible !== undefined) {
            t = this.webviewProviderRef.visible;
          }
          if (e !== this.treeVisible) {
            this.setComponentVisibility("tree", e);
          }
          if (t !== this.webviewVisible) {
            this.setComponentVisibility("webview", t);
          }
        }
        setComponentVisibility(e, t) {
          if ((e === "tree" ? this.treeVisible : this.webviewVisible) === t) {
            return;
          }
          if (e === "tree") {
            this.treeVisible = t;
          } else {
            this.webviewVisible = t;
          }
          const i = this.hasAnyVisibleComponent;
          this.hasAnyVisibleComponent = this.treeVisible || this.webviewVisible;
          if (this.hasAnyVisibleComponent !== i) {
            if (this.hasAnyVisibleComponent) {
              this.startPolling();
              this.fetchStatusImmediately();
              this.notifyCatalogUpdate();
              if (e === "tree" && t) {
                this.trackTreeViewExposure();
              }
            } else {
              this.stopPolling();
            }
          }
        }
        get isTreeVisible() {
          return this.treeVisible;
        }
        get isWebviewVisible() {
          return this.webviewVisible;
        }
        startPolling() {
          if (!this.isPolling) {
            this.isPolling = true;
            this.statusTimer = setInterval(async () => {
              if (this.hasAnyVisibleComponent) {
                await this.fetchWikiStatus();
              }
            }, 10000);
            this.catalogTimer = setInterval(async () => {
              if (this.hasAnyVisibleComponent) {
                await this.refreshCatalog();
              }
            }, 10000);
          }
        }
        stopPolling() {
          if (this.isPolling) {
            this.isPolling = false;
            if (this.statusTimer) {
              clearInterval(this.statusTimer);
              this.statusTimer = undefined;
            }
            if (this.catalogTimer) {
              clearInterval(this.catalogTimer);
              this.catalogTimer = undefined;
            }
          }
        }
        async fetchWikiStatus() {
          try {
            if (this.statusListeners.size === 0) {
              return;
            }
            const e = await this.qoderApi.repoWiki.getWikiStatus();
            let t;
            let i;
            if (e.errorCode !== "0" && e.errorCode !== "") {
              t = "INITIALIZING_FAILED";
            } else {
              t = e.Result.wiki_present_status;
              i = e.Result.status_details;
            }
            await this.updateVSCodeContext(t);
            this.statusListeners.forEach(e => {
              try {
                e.onStatusUpdate(t, i);
              } catch (e) {
                console.error("StatusManager: 通知状态监听器失败", e);
              }
            });
          } catch (e) {
            await this.updateVSCodeContext("INITIALIZING_FAILED");
            this.statusListeners.forEach(e => {
              try {
                e.onStatusUpdate("INITIALIZING_FAILED");
              } catch (e) {
                console.error("StatusManager: 通知状态监听器失败", e);
              }
            });
          }
        }
        async fetchStatusImmediately() {
          await this.fetchWikiStatus();
        }
        async refreshCatalog() {
          if (!this.isLoadingCatalog && this.catalogListeners.size !== 0) {
            this.isLoadingCatalog = true;
            try {
              this.notifyCatalogUpdate();
            } finally {
              this.isLoadingCatalog = false;
            }
          }
        }
        notifyCatalogUpdate() {
          this.catalogListeners.forEach(e => {
            try {
              e.onCatalogUpdate();
            } catch (e) {
              console.error("StatusManager: 通知目录监听器失败", e);
            }
          });
        }
        async refreshCatalogManually() {
          this.notifyCatalogUpdate();
        }
        async updateVSCodeContext(e) {
          try {
            const t = e !== "COMPLETED";
            await a.commands.executeCommand("setContext", "repoWiki.generationInProgress", t);
            await new Promise(e => setTimeout(e, 30));
          } catch (e) {
            await a.commands.executeCommand("setContext", "repoWiki.generationInProgress", false);
          }
        }
        async trackTreeViewExposure() {
          try {
            await (0, l.trackToExtension)("repowiki-exposure");
          } catch (e) {
            console.error("StatusManager: TreeView曝光埋点发送失败", e);
          }
        }
        get pollingActive() {
          return this.isPolling;
        }
        get anyComponentVisible() {
          return this.hasAnyVisibleComponent;
        }
      };
    },
    971: function (e, t, i) {
      var n;
      var r = this && this.__createBinding || (Object.create ? function (e, t, i, n = i) {
        var r = Object.getOwnPropertyDescriptor(t, i);
        if (!r || !!("get" in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[i];
            }
          };
        }
        Object.defineProperty(e, n, r);
      } : function (e, t, i, n = i) {
        e[n] = t[i];
      });
      var o = this && this.__setModuleDefault || (Object.create ? function (e, t) {
        Object.defineProperty(e, "default", {
          enumerable: true,
          value: t
        });
      } : function (e, t) {
        e.default = t;
      });
      var s = this && this.__importStar || (n = function (e) {
        n = Object.getOwnPropertyNames || function (e) {
          var t = [];
          for (var i in e) {
            if (Object.prototype.hasOwnProperty.call(e, i)) {
              t[t.length] = i;
            }
          }
          return t;
        };
        return n(e);
      }, function (e) {
        if (e && e.__esModule) {
          return e;
        }
        var t = {};
        if (e != null) {
          for (var i = n(e), s = 0; s < i.length; s++) {
            if (i[s] !== "default") {
              r(t, e, i[s]);
            }
          }
        }
        o(t, e);
        return t;
      });
      Object.defineProperty(t, "__esModule", {
        value: true
      });
      t.trackToExtension = async function (e, t) {
        try {
          await a.commands.executeCommand("aicoding.sendStatistics", {
            eventType: e,
            eventData: t
          });
        } catch (e) {
          console.error("Error sending statistics:", e);
        }
      };
      const a = s(i(398));
    },
    864: (e, t) => {
      Object.defineProperty(t, "__esModule", {
        value: true
      });
      t.getNonce = function () {
        let e = "";
        for (let t = 0; t < 32; t++) {
          e += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(Math.floor(Math.random() * 62));
        }
        return e;
      };
    },
    961: function (e, t, i) {
      var n;
      var r = this && this.__createBinding || (Object.create ? function (e, t, i, n = i) {
        var r = Object.getOwnPropertyDescriptor(t, i);
        if (!r || !!("get" in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[i];
            }
          };
        }
        Object.defineProperty(e, n, r);
      } : function (e, t, i, n = i) {
        e[n] = t[i];
      });
      var o = this && this.__setModuleDefault || (Object.create ? function (e, t) {
        Object.defineProperty(e, "default", {
          enumerable: true,
          value: t
        });
      } : function (e, t) {
        e.default = t;
      });
      var s = this && this.__importStar || (n = function (e) {
        n = Object.getOwnPropertyNames || function (e) {
          var t = [];
          for (var i in e) {
            if (Object.prototype.hasOwnProperty.call(e, i)) {
              t[t.length] = i;
            }
          }
          return t;
        };
        return n(e);
      }, function (e) {
        if (e && e.__esModule) {
          return e;
        }
        var t = {};
        if (e != null) {
          for (var i = n(e), s = 0; s < i.length; s++) {
            if (i[s] !== "default") {
              r(t, e, i[s]);
            }
          }
        }
        o(t, e);
        return t;
      });
      Object.defineProperty(t, "__esModule", {
        value: true
      });
      t.L10nUtils = t.languageType = undefined;
      const a = s(i(398));
      const l = s(i(747));
      const c = s(i(896));
      const d = s(i(928));
      t.languageType = {
        简体中文: "zh-cn",
        English: "en"
      };
      class u {
        static ensureInitialize(e) {
          if (u.initializedL10n) {
            return;
          }
          const t = a.env.language;
          let i;
          console.log("VSCode language:", t);
          i = t.startsWith("zh") ? "zh-cn" : "en";
          u.lang = i;
          const n = e.extensionPath;
          const r = new Map();
          r.set("zh-cn", "/l10n/bundle.l10n.zh-cn.json");
          r.set("en", "/l10n/bundle.l10n.json");
          const o = {};
          r.forEach((e, t) => {
            const i = d.join(n, e);
            console.log(`Loading l10n file: ${i}`);
            if (c.existsSync(i)) {
              try {
                const e = c.readFileSync(i, "utf8");
                o[t] = JSON.parse(e);
                console.log(`Successfully loaded ${t} l10n file`);
              } catch (e) {
                console.error(`Failed to load ${t} l10n file:`, e);
              }
            } else {
              console.warn(`L10n file not found: ${i}`);
            }
          });
          if (o[i]) {
            l.config({
              contents: o[i]
            });
            console.log(`L10n initialized with language: ${i}`);
          } else {
            console.warn(`No l10n content found for language: ${i}`);
          }
          u.initializedL10n = true;
          u.contents = o;
        }
      }
      t.L10nUtils = u;
      u.initializedL10n = false;
      u.lang = "zh-cn";
      u.contents = {};
    },
    398: e => {
      e.exports = require("vscode");
    },
    896: e => {
      e.exports = require("fs");
    },
    943: e => {
      e.exports = require("fs/promises");
    },
    928: e => {
      e.exports = require("path");
    }
  };
  var t = {};
  var i = function i(n) {
    var r = t[n];
    if (r !== undefined) {
      return r.exports;
    }
    var o = t[n] = {
      exports: {}
    };
    e[n].call(o.exports, o, o.exports, i);
    return o.exports;
  }(256);
  var n = exports;
  for (var r in i) {
    n[r] = i[r];
  }
  if (i.__esModule) {
    Object.defineProperty(n, "__esModule", {
      value: true
    });
  }
})();
//# sourceMappingURL=https://main.vscode-cdn.net/sourcemaps/1027023a517ed77de8a5cf43069a7824fc4d129f/extensions/repo-wiki/dist/extension.js.map
