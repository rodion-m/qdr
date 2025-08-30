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
exports.TRIGGER_CANCELED_LOG_PREFIX = undefined;
exports.isMiddleOfLineAndNotValid = function (e) {
  const t = d(e);
  const n = _(e);
  return !!t && !n;
};
exports.isMiddleOfTheLine = d;
exports.isValidMiddleOfTheLinePosition = _;
exports.isTriggerAfterLastTriggerAccept = function (e, t) {
  return !!t && !!t.accepted && (!!t.acceptPosition.isEqual(e.triggerPosition) || !!t.acceptPosition.isEqual(e.cursorPosition));
};
exports.isTriggerAfterDeletion = function (e) {
  return !!e.fileEvent && e.fileEvent.event === "delete" && !!(e.gmtCreate - e.fileEvent.modifiedTime < 100);
};
exports.isTriggerAtSpecialChar = function (e) {
  let t = e.triggerPosition.character;
  let n = e.lineText[t - 1];
  return n === ";" || n === "," || n === "`" || n === "；" || n === "。" || n === "，" || n === "）" || n === "（";
};
exports.isTriggerAfterContinueChars = function (e, t) {
  if (e && t && e.triggerPosition.line === t.triggerPosition.line && e.lineText && t.lineText && e.triggerPosition.character === t.triggerPosition.character + 1) {
    const n = f(e);
    const r = f(t);
    if (n && r && n === r && h.indexOf(n) >= 0) {
      return true;
    }
  }
  return false;
};
exports.isTriggerInLiteralString = function (e) {
  if (e.lineText.length === 0) {
    return false;
  }
  let t = g(e.triggerPosition, e.document);
  return !!t && !(n = e.language, r = t.type, n === "python" || p.get(n) !== r);
  var n;
  var r;
};
exports.isTriggerInWords = function (e) {
  let t = e.triggerPosition.character;
  return !!(t > 0) && !!(t < e.lineLength) && !!m(e.lineText[t - 1]) && !!m(e.lineText[t]);
};
exports.isTriggerAfterFunctionBlock = function (e) {
  try {
    let r = (0, u.getRootNodeForDocument)(e.document);
    if (!r) {
      return false;
    }
    let i = e.triggerPosition;
    switch (e.language) {
      case "java":
        let s = g(e.triggerPosition, e.document);
        return !!s && function (e, r) {
          if (r.type !== "class_body") {
            return false;
          }
          let i = n(r.descendantsOfType("method_declaration"), e);
          return !!i && !!t(i, e);
        }(i, s);
      case "go":
        return function (e, r) {
          let i = n(r.descendantsOfType("function_declaration"), e);
          return !!i && !!t(i, e);
        }(i, r);
      case "c":
      case "cpp":
        return function (e, r) {
          let i = n(r.descendantsOfType("function_definition"), e);
          return !!i && !!t(i, e);
        }(i, r);
      case "javascript":
      case "javascriptreact":
      case "typescript":
      case "typescriptreact":
        return function (e, r) {
          let i = n(r.descendantsOfType("function_declaration"), e);
          return !!i && !i.hasError() && !!t(i, e);
        }(i, r);
    }
  } catch (e) {}
  return false;
  function t(e, t) {
    return !!e && !!t && (e.endPosition.row + 1 === t.line || e.endPosition.row === t.line);
  }
  function n(e, t) {
    function n(e, t) {
      return t.endPosition.row < e.line || t.endPosition.row === e.line && t.endPosition.column <= e.character;
    }
    if (!e || e.length <= 0) {
      return null;
    }
    if (e.length === 1) {
      if (n(t, e[0])) {
        return e[0];
      }
    } else {
      let r = 0;
      let i = e[r];
      let s = e[r + 1];
      for (; r < e.length - 1; r++) {
        if (n(t, i) && t.line <= s.startPosition.row) {
          return e[r];
        }
        i = e[r];
        s = e[r + 1];
      }
      if (n(t, s)) {
        return s;
      }
    }
    return null;
  }
};
exports.isTriggerInLanguageComments = function (e) {
  if (!(0, u.getRootNodeForDocument)(e.document)) {
    return false;
  }
  let t = g(e.triggerPosition, e.document);
  if (!t) {
    return false;
  }
  switch (e.language) {
    case "java":
      if (t.type === "block_comment" || e.lineText.includes("//")) {
        return true;
      }
    case "go":
    case "c":
    case "cpp":
    case "javascript":
    case "javascriptreact":
    case "typescript":
    case "typescriptreact":
      if (t.type === "comment" || e.lineText.includes("//")) {
        return true;
      }
  }
  return false;
};
exports.isTriggerWithCodeSnippetPrefix = function (e) {
  return !!e && !(t = e, /^[A-Za-z_]+$/.test(t)) && (c.CosyLogger.trace(`trigger with code snippet prefix. candidateText=${e}`), true);
  var t;
};
exports.isCandidateMatchTriggerLinePrefix = function (e, t) {
  if (e == "" || !t || t == "") {
    return true;
  }
  let n;
  let r = e.length - 1;
  for (; r >= 0; r--) {
    if (!/^[0-9a-zA-Z_]$/.test(e[r])) {
      if (r >= e.length - 1) {
        break;
      }
      n = e.substring(r + 1, e.length);
      break;
    }
  }
  if (r < 0) {
    n = e;
  }
  if (n == null) {
    c.CosyLogger.trace(`trigger candidate text not match line word, find lastWordPart is undefined. lineText=${e}`);
    return true;
  }
  let i = t.startsWith(n);
  c.CosyLogger.trace(`trigger candidate text match line word result: linePrefix=${n}, candidateText=${t}, matchPrefix=${i}`);
  return i;
};
exports.isTriggerWithCodeSelection = function (e) {
  return !!e && !e.selection.isEmpty;
};
exports.isDocumentTooLarge = function (e) {
  try {
    e.getText();
    return false;
  } catch (e) {
    if (e instanceof RangeError) {
      return true;
    }
    throw e;
  }
};
exports.isDocumentTooShort = function (e) {
  return e.getText().length < 10;
};
exports.isMultiCursorInput = function () {
  const e = a.window.activeTextEditor;
  if (!e) {
    return false;
  }
  const t = e.selections;
  return t?.length > 1;
};
exports.isNewLine = function (e, t) {
  return !!e && e.lineAt(t.line).text.trimStart().trimEnd().length === 0;
};
exports.isPrefix = function (e, t) {
  return t.trim().toLowerCase().startsWith(e.trim().toLowerCase());
};
exports.isSuffix = function (e, t) {
  return t.trim().toLowerCase().endsWith(e.trim().toLowerCase());
};
const a = o(require("./89496.js"));
const l = require("./93770.js");
const c = require("./7137.js");
const u = require("./12278.js");
function d(e) {
  const {
    document: t,
    triggerPosition: n
  } = e;
  return t.lineAt(n).text.substr(n.character).trim().length != 0;
}
function _(e) {
  const {
    document: t,
    triggerPosition: n
  } = e;
  const r = t.lineAt(n).text.substr(n.character).trim();
  if (!/\w/.test(r)) {
    return true;
  }
  let i = false;
  try {
    i = (0, l.judgeCanTriggerInMiddleOfLineUseTreeSitter)(e);
  } catch (e) {
    c.CosyLogger.error("TreeSitter parse error: 234");
  }
  return !!i;
}
exports.TRIGGER_CANCELED_LOG_PREFIX = "Cosy InlineCompletion canceled:";
const h = ["(", ")", "[", "]", "{", "}", "\"", "'", "`", ":", ";", ",", ".", "\t", "$"];
function f(e) {
  if (e && e.lineText) {
    let t = e.triggerPosition.character;
    let n = e.lineText[t - 1];
    if (n) {
      return n;
    }
  }
}
const p = new Map();
function m(e) {
  return /[a-zA-Z0-9]/.test(e);
}
function g(e, t) {
  let n = (0, u.getCachedParseTreeForDocument)(t);
  if (n === null || n.tree === null) {
    return null;
  }
  const r = n.tree.rootNode;
  if (r) {
    let t = {
      row: e.line,
      column: e.character
    };
    let n = r.namedDescendantForPosition(t);
    if (n) {
      return n;
    }
  }
  return null;
}
p.set("java", "string_literal");
p.set("python", "string");
p.set("go", "interpreted_string_literal");
p.set("javascript", "string");
p.set("typescript", "string");
p.set("javascriptreact", "string");
p.set("typescriptreact", "string");
p.set("c", "string_literal");
p.set("cpp", "string_literal");