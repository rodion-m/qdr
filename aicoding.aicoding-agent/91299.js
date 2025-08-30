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
exports.applyFileDiffs = async function (e, t) {
  const n = await Promise.allSettled(e.map(e => async function (e, t) {
    const {
      filePath: n,
      diff: r,
      modifiedContent: i
    } = e;
    const s = d.resolve(t.workspacePath, n);
    try {
      let e = "";
      try {
        e = await f(s, "utf-8");
      } catch (e) {
        console.warn(`文件不存在: ${s}`);
      }
      const o = (0, a.applyPatch)(e, r);
      if (o !== false) {
        const e = {
          filePath: n,
          success: true,
          content: o,
          hasConflicts: false,
          conflictCount: 0
        };
        if (t.writeToDisk) {
          if (o.trim() === "") {
            await async function (e) {
              try {
                await u.promises.unlink(e);
              } catch (e) {
                if (e.code !== "ENOENT") {
                  throw e;
                }
              }
            }(s);
          } else {
            await m(d.dirname(s));
            await p(s, o, "utf-8");
          }
        }
        return e;
      }
      if (!t.baseCommit) {
        return {
          filePath: n,
          success: false,
          content: e,
          hasConflicts: false,
          conflictCount: 0,
          error: "diff apply 失败且未提供 baseCommit"
        };
      }
      const l = await async function (e, t, n) {
        try {
          if (!n) {
            throw new Error("文件路径不能为空");
          }
          const r = t || "HEAD";
          const {
            stdout: i,
            stderr: s
          } = await h(`git show ${r}:${n}`, {
            cwd: e,
            timeout: 10000
          });
          if (s) {
            throw new Error(`Git 命令执行错误: ${s}`);
          }
          return i;
        } catch (e) {
          if (e instanceof Error) {
            console.warn("get file content at commit error: " + e.message);
          }
          return "";
        }
      }(t.workspacePath, t.baseCommit, n);
      const c = (0, _.threeWayMerge)(l, e, i);
      const g = function (e) {
        const t = e.match(/<<<<<<< Local/g);
        if (t) {
          return t.length;
        } else {
          return 0;
        }
      }(c);
      const y = {
        filePath: n,
        success: true,
        content: c,
        hasConflicts: g > 0,
        conflictCount: g
      };
      if (t.writeToDisk) {
        await m(d.dirname(s));
        await p(s, c, "utf-8");
      }
      return y;
    } catch (e) {
      return {
        filePath: n,
        success: false,
        content: "",
        hasConflicts: false,
        conflictCount: 0,
        error: e instanceof Error ? e.message : "未知错误"
      };
    }
  }(e, t)));
  const r = [];
  let i = 0;
  let s = 0;
  n.forEach((t, n) => {
    const o = e[n];
    if (t.status === "fulfilled") {
      const e = t.value;
      r.push(e);
      if (e.success && !e.hasConflicts) {
        i++;
      }
      if (e.hasConflicts) {
        s++;
      }
    } else {
      const e = {
        filePath: o.filePath,
        success: false,
        content: "",
        hasConflicts: false,
        conflictCount: 0,
        error: t.reason instanceof Error ? t.reason.message : "未知错误"
      };
      r.push(e);
    }
  });
  return {
    results: r,
    success: i === e.length && s === 0,
    successCount: i,
    conflictCount: s
  };
};
const a = require("./89479.js");
const l = require("./32081.js");
const c = require("./73837.js");
const u = o(require("./57147.js"));
const d = o(require("./71017.js"));
const _ = require("./37524.js");
const h = (0, c.promisify)(l.exec);
const f = (0, c.promisify)(u.readFile);
const p = (0, c.promisify)(u.writeFile);
async function m(e) {
  try {
    await u.promises.mkdir(e, {
      recursive: true
    });
  } catch (e) {
    if (e.code !== "EEXIST") {
      throw e;
    }
  }
}