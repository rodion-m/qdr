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
exports.getDefinitionLocations = h;
exports.getHoverItems = async function (e, t) {
  return await a.commands.executeCommand("vscode.executeHoverProvider", e.uri, t);
};
exports.getSymbolReferenceSnippets = async function (e, t, n, r) {
  const i = new a.Position(n, r);
  if (t && _.has(t) && _.get(t)?.success) {
    return _.get(t);
  }
  const s = {
    items: [],
    success: false
  };
  if (!e) {
    return s;
  }
  let o = await h(e, i);
  if (o.every(t => t.uri.fsPath == e.uri.fsPath)) {
    o = await h(e, i);
  }
  for (let t of o) {
    if (t.uri.fsPath == e.uri.fsPath) {
      continue;
    }
    const n = await f(t.uri.fsPath);
    const r = p(n, t.range);
    if (!/:\s*any\s*;$/.test(r)) {
      const e = new u.TextDocumentReference(t.uri.path, n);
      s.items.push(e);
    }
    s.success ||= true;
  }
  const l = `${e.uri.toString()}:${n}:${r}`;
  _.set(l, s);
  return s;
};
exports.findSymbolsInWorkspace = function (e) {
  return a.commands.executeCommand("vscode.executeWorkspaceSymbolProvider", e);
};
exports.findInFiles = async function (e) {
  return await a.commands.executeCommand("workbench.action.findInFiles", {
    query: e,
    triggerSearch: true,
    isRegex: true,
    isCaseSensitive: false,
    matchWholeWord: false
  });
};
exports.findFiles = async function (e) {
  return await a.workspace.findFiles(e, "**/node_modules/**");
};
const a = o(require("./89496.js"));
const l = o(require("./57147.js"));
const c = require("./36344.js");
const u = require("./38430.js");
const d = e => "targetUri" in e ? new a.Location(e.targetUri, e.targetRange) : e;
const _ = new c.LRUCache({
  max: 100
});
async function h(e, t) {
  return (await a.commands.executeCommand("vscode.executeDefinitionProvider", e.uri, t)).map(e => d(e));
}
function f(e) {
  return new Promise((t, n) => {
    l.readFile(e, "utf-8", (n, r) => {
      if (n) {
        a.workspace.openTextDocument(e).then(e => {
          t(e.getText());
        });
      }
      t(r);
    });
  });
}
function p(e, t) {
  try {
    const n = e.split(/\r?\n/);
    const r = t.start.line;
    const i = Math.min(t.end.line, n.length - 1);
    const s = n.slice(r, i + 1);
    if (s.length === 0) {
      return "";
    } else {
      s[0] = s[0].substring(t.start.character);
      s[s.length - 1] = s[s.length - 1].substring(0, t.end.character);
      return s.join("\n");
    }
  } catch (e) {
    return "";
  }
}