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
exports.getCachedParseTreeForDocument = f;
exports.getCachedParseTreeForVueScripts = function (e) {
  const t = g(e);
  if (!t) {
    return null;
  }
  const n = (0, u.getParser)(t);
  const r = e.uri.toString();
  const i = h.get(r);
  if (i && n) {
    return {
      trees: i,
      parser: n,
      cacheKey: r
    };
  } else {
    return null;
  }
};
exports.getRootNodeForDocument = function (e) {
  let t = f(e);
  if (t === null || t.tree === null) {
    return null;
  } else {
    return t.tree.rootNode;
  }
};
exports.parseDocument = p;
exports.updateParseTreeCache = m;
exports.updateParseTreeOnEdit = function (e) {
  if (e.document.uri.scheme !== "file" || e.document.uri.fsPath.endsWith(".log")) {
    return;
  }
  const {
    document: t,
    contentChanges: n
  } = e;
  d.CosyUtils.generateUUID();
  Date.now();
  const r = f(t);
  if (r) {
    if (e.document.lineCount > 500 && t.languageId !== "vue") {
      const {
        tree: e,
        parser: i,
        cacheKey: s
      } = r;
      for (const r of n) {
        const n = r.rangeOffset;
        const i = r.rangeOffset + r.rangeLength;
        const s = r.rangeOffset + r.text.length;
        const o = t.positionAt(n);
        const a = t.positionAt(i);
        const l = t.positionAt(s);
        const c = y(o);
        const u = y(a);
        const d = y(l);
        e.edit({
          startIndex: n,
          oldEndIndex: i,
          newEndIndex: s,
          startPosition: c,
          oldEndPosition: u,
          newEndPosition: d
        });
      }
      const o = i.parse(t.getText(), e);
      _.set(s, o);
    } else {
      p(t);
    }
  }
};
exports.asPoint = y;
exports.parseAllVisibleDocuments = function () {
  for (const e of l.window.visibleTextEditors) {
    p(e.document);
  }
};
const a = require("./36344.js");
const l = o(require("./89496.js"));
const c = require("./4151.js");
const u = require("./437.js");
const d = require("./78262.js");
const _ = new a.LRUCache({
  max: 10
});
const h = new a.LRUCache({
  max: 20
});
function f(e) {
  const t = g(e);
  if (!t) {
    return null;
  }
  const n = (0, u.getParser)(t);
  const r = e.uri.toString();
  const i = _.get(r);
  if (i && n) {
    return {
      tree: i,
      parser: n,
      cacheKey: r
    };
  } else {
    return null;
  }
}
async function p(e) {
  if (e.uri.scheme !== "file") {
    return;
  }
  const t = g(e);
  if (!t) {
    return;
  }
  const n = await (0, u.createParser)({
    language: t
  });
  if (n) {
    m(e, n);
  }
}
function m(e, t) {
  const n = t.parse(e.getText());
  _.set(e.uri.toString(), n);
  if (e.languageId === "vue") {
    const t = n.rootNode.children.filter(e => e.type === "script_element");
    const r = [];
    t.forEach(async e => {
      const t = e.children.filter(e => e.type === "raw_text")[0];
      const n = await (0, u.createParser)({
        language: c.SupportedLanguage.TSX
      });
      if (t && n) {
        const e = t.text;
        const i = n.parse(e);
        r.push({
          tree: i,
          startPosition: t.startPosition,
          startIndex: t.startIndex
        });
      }
    });
    h.set(e.uri.toString(), r);
  }
}
function g(e) {
  const t = (0, c.getParseLanguage)(e.languageId);
  if (e.lineCount <= 10000 && t) {
    return t;
  } else {
    return null;
  }
}
function y(e) {
  return {
    row: e.line,
    column: e.character
  };
}