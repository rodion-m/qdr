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
exports.getTestFilePath = function (e) {
  try {
    if (e) {
      let t = function (e, t = "") {
        if (!e) {
          throw new Error("Invalid file path");
        }
        const n = l.dirname(e);
        const r = l.basename(e, t);
        if (t === ".java") {
          const e = l.normalize(n);
          const i = new RegExp(`src${l.sep}main${l.sep}java`.replace(/\\/g, "\\\\"), "g");
          if (i.test(e)) {
            const e = n.replace(i, `src${l.sep}test${l.sep}java`);
            let s = l.join(e, `${r}${t}`);
            if (!a.existsSync(e)) {
              a.mkdirSync(e, {
                recursive: true
              });
            }
            if (a.existsSync(s)) {
              const n = Date.now();
              s = l.join(e, `${r}_${n}${t}`);
            }
            return s;
          }
        }
        let i = {
          testExt: `${t}`,
          prefix: "",
          suffix: "_test"
        };
        if (t in d) {
          i = d[t];
        }
        let s = `${i.prefix}${r}${i.suffix}${i.testExt}`;
        let o = l.join(n, s);
        try {
          if (!a.existsSync(n)) {
            a.mkdirSync(n, {
              recursive: true
            });
          }
          if (a.existsSync(o)) {
            const e = Date.now();
            s = `${i.prefix}${r}${i.suffix}_${e}${i.testExt}`;
            o = l.join(n, s);
          }
        } catch (e) {
          throw e;
        }
        return o;
      }(e, l.extname(e));
      return t;
    }
  } catch (e) {
    c.CosyLogger.warn("Qoder get test file path error ", e);
    return "";
  }
  return "";
};
exports.getTimestampFilePath = function (e) {
  try {
    if (e) {
      const t = l.extname(e);
      const n = l.dirname(e);
      const r = Date.now();
      const i = l.basename(e, t);
      const s = l.join(n, `${i}${t}`);
      if (!a.existsSync(n)) {
        a.mkdirSync(n, {
          recursive: true
        });
      }
      if (a.existsSync(s)) {
        return l.join(n, `${i}_${r}${t}`);
      } else {
        return s;
      }
    }
  } catch (e) {
    c.CosyLogger.warn("Qoder get test file path error ", e);
    return "";
  }
  return "";
};
exports.minIndent = function (e) {
  let t;
  e.split("\n").forEach(e => {
    if (e.trim().length === 0) {
      return;
    }
    const n = e.match(/^(\s+)/);
    if (n) {
      const e = n[1];
      if (t === undefined || e.length < t.length) {
        t = e;
      }
    } else {
      t = "";
    }
  });
  return t || "";
};
exports.addIndentForCode = function (e, t) {
  return e.split("\n").map(e => e.trim().length === 0 ? e : t + e).join("\n");
};
exports.getSaveFilePath = function (e, t, r) {
  const i = [u.ChatTaskEnum.REPLY_TASK, u.ChatTaskEnum.RETRY_TASK, u.ChatTaskEnum.CONTINUE_TASK, u.ChatTaskEnum.FREE_INPUT];
  const s = r ? function (e) {
    return {
      typescript: ".ts",
      javascript: ".js",
      python: ".py",
      java: ".java",
      cpp: ".cpp",
      ruby: ".rb",
      php: ".php",
      html: ".html",
      css: ".css",
      xml: ".xml",
      json: ".json",
      markdown: ".md",
      shell: ".sh",
      swift: ".swift",
      kotlin: ".kt",
      go: ".go",
      rust: ".rs",
      scala: ".scala",
      perl: ".pl",
      bash: ".sh",
      mermaid: ".mmd"
    }[e.toLowerCase()] || `.${e}`;
  }(r) : "";
  if (i.includes(t)) {
    if (e) {
      const t = l.dirname(e);
      return l.join(t, `untitled${s}`);
    }
    return l.join(require("./22037.js").homedir(), `untitled${s}`);
  }
  if (e) {
    const t = l.extname(e);
    if (s) {
      return e.replace(t, s);
    } else {
      return e;
    }
  }
  return `untitled${s}`;
};
exports.extractFileName = function (e) {
  const t = e.match(/^(?:[#]|\/\/|<!--\s*)(?:[^:：]*[：:])?\s*(.+?\.[a-zA-Z]+)\s*(?:-->)?$/);
  if (t) {
    return t[1];
  } else {
    return null;
  }
};
const a = o(require("./57147.js"));
const l = o(require("./71017.js"));
const c = require("./7137.js");
const u = require("./24106.js");
const d = {
  ".py": {
    testExt: ".py",
    prefix: "test_",
    suffix: ""
  },
  ".java": {
    testExt: ".java",
    prefix: "",
    suffix: "Test"
  },
  ".go": {
    testExt: ".go",
    prefix: "",
    suffix: "_test"
  },
  ".vue": {
    testExt: ".ts",
    prefix: "",
    suffix: ".spec"
  },
  ".js": {
    testExt: ".js",
    prefix: "",
    suffix: ".test"
  },
  ".jsx": {
    testExt: ".jsx",
    prefix: "",
    suffix: ".test"
  },
  ".ts": {
    testExt: ".ts",
    prefix: "",
    suffix: ".test"
  },
  ".tsx": {
    testExt: ".tsx",
    prefix: "",
    suffix: ".test"
  }
};