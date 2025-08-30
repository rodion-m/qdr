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
const a = o(require("./89496.js"));
const l = require("./77893.js");
const c = require("./78262.js");
const u = require("./60068.js");
const d = require("./84323.js");
const _ = require("./10460.js");
class h {
  constructor(e) {
    this.queue = [];
    this.isDone = false;
    this.fileBuffers = new Map();
    this.lastActivityTime = Date.now();
    this.TIMEOUT_MS = 3000000;
    this.fileBufferedText = new Map();
    this.streamedGenerate = false;
    this.id = e;
    this.startTimeoutCheck();
  }
  startTimeoutCheck() {
    this.timeoutId = setTimeout(() => {
      if (Date.now() - this.lastActivityTime > this.TIMEOUT_MS) {
        this.tryToEndStream();
      } else {
        this.startTimeoutCheck();
      }
    }, this.TIMEOUT_MS);
  }
  updateActivity() {
    this.lastActivityTime = Date.now();
  }
  processIncrementalText(e, t) {
    const n = ((this.fileBufferedText.get(e) || "") + t).replace(/\\n/g, "\n").split("\n");
    const r = n.pop() || "";
    this.fileBufferedText.set(e, r);
    this.streamedGenerate = true;
    for (const t of n) {
      this.pushToStream({
        filePath: e,
        content: t + "\n",
        type: "file_line",
        isLastLine: false
      });
    }
  }
  finishIncrementalText(e) {
    const t = this.fileBufferedText.get(e);
    if (t) {
      this.pushToStream({
        filePath: e,
        content: t,
        type: "file_line",
        isLastLine: true
      });
    }
    this.fileBufferedText.delete(e);
  }
  endStream() {
    console.log("[CosyIdeDiffApplyModelProvider] endStream");
    this.isDone = true;
    if (this.resolveNext) {
      this.resolveNext({
        value: undefined,
        done: true
      });
      this.resolveNext = undefined;
    }
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }
  tryToEndStream() {
    let e = false;
    l.Global.workSpaceFileMap.forEach(t => {
      if (t.status === u.fileStatusEnum.GENERATING || t.status === u.fileStatusEnum.APPLYING) {
        e = true;
      }
    });
    if (e) {
      return;
    }
    if (!l.Global.isQuestSessionRunning() && !(0, _.isAnswerGenerating)(l.Global.activeSession)) {
      this.endStream();
      return;
    }
    let t = 0;
    const n = () => {
      t++;
      if (t >= 3000) {
        this.endStream();
        return;
      }
      let e = false;
      l.Global.workSpaceFileMap.forEach(t => {
        if (t.status === u.fileStatusEnum.GENERATING || t.status === u.fileStatusEnum.APPLYING) {
          e = true;
        }
      });
      if (!e && !this.isDone) {
        if (l.Global.isQuestSessionRunning() || (0, _.isAnswerGenerating)(l.Global.activeSession)) {
          setTimeout(n, 1000);
        } else {
          this.endStream();
        }
      }
    };
    setTimeout(n, 1000);
  }
  async handleWorkingSpaceFileSync(e) {
    this.updateActivity();
    if (!e.workingSpaceFile) {
      return;
    }
    const t = l.Global.workSpaceFileMap.get(e.workingSpaceFile.id);
    l.Global.workSpaceFileMap.set(e.workingSpaceFile.id, e.workingSpaceFile);
    const {
      content: n,
      status: r,
      fileId: i,
      id: s,
      mode: o
    } = e.workingSpaceFile;
    if (r === u.fileStatusEnum.GENERATING && n) {
      this.processIncrementalText(i, n);
    }
    l.Global.ideDiffApplyFileMap.set(i, {
      ideChatSessionId: l.Global.currentIdeChatSessionId,
      workingSpaceFile: e.workingSpaceFile
    });
    if (r === u.fileStatusEnum.APPLIED && t && t.status !== u.fileStatusEnum.APPLIED) {
      if (this.streamedGenerate) {
        this.finishIncrementalText(i);
      }
      setTimeout(() => {
        (0, d.handleOpenWorkSpaceFile)({
          file: {
            fileId: i
          },
          inactive: true
        });
      }, 500);
      const t = this.fileBuffers.get(i) || "";
      if (t) {
        this.pushToStream({
          filePath: i,
          content: t,
          type: "file_line",
          isLastLine: false
        });
      }
      this.fileBuffers.delete(i);
      try {
        const t = await l.Global.languageClient.getWorkingSpaceFileFullContent({
          id: s,
          sessionId: e.workingSpaceFile.sessionId,
          fileId: i
        });
        if (t && !t.errorCode && t.content !== undefined && t.content !== null) {
          this.pushToStream({
            filePath: i,
            content: "",
            type: "file_stream_reset",
            isLastLine: false
          });
          console.log("[CosyIdeDiffApplyModelProvider] pushToStream file_full_content", i);
          this.pushToStream({
            filePath: i,
            content: t.content,
            type: "file_full_content",
            isLastLine: true
          });
        } else {
          console.error("IdeDiffApply - get fullContentResult error:", t?.errorCode);
        }
      } catch (e) {
        console.error("IdeDiffApply - get fullContentResult error:", e);
      }
      this.pushToStream({
        type: "file_stream_end",
        filePath: i,
        content: "",
        isLastLine: false
      });
      l.Global.saveIdeDiffApplyFileMap();
      if (this.fileBuffers.size === 0) {
        this.tryToEndStream();
      }
      return;
    }
  }
  [Symbol.asyncIterator]() {
    return this;
  }
  async next() {
    if (this.queue.length > 0) {
      return {
        value: this.queue.shift(),
        done: false
      };
    } else if (this.isDone) {
      return {
        value: undefined,
        done: true
      };
    } else {
      return new Promise(e => {
        this.resolveNext = e;
      });
    }
  }
  pushToStream(e) {
    if (this.resolveNext) {
      this.resolveNext({
        value: e,
        done: false
      });
      this.resolveNext = undefined;
    } else {
      this.queue.push(e);
    }
  }
  return() {
    this.isDone = true;
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    if (l.Global.ideDiffApplyStreamIterator === this) {
      l.Global.ideDiffApplyStreamIterator = null;
    }
    return Promise.resolve({
      value: undefined,
      done: true
    });
  }
}
exports.default = class {
  async provideLanguageModelResponse(e, t, n, r, i) {
    if (e[0].role !== a.LanguageModelChatMessageRole.User) {
      return;
    }
    const s = new h(c.CosyUtils.generateUUID());
    l.Global.ideDiffApplyStreamIterator = s;
    for await (const {
      filePath: e,
      content: t,
      type: n,
      isLastLine: i
    } of s) {
      r.report({
        index: 0,
        part: new a.LanguageModelTextPart(JSON.stringify({
          filePath: e,
          content: t,
          type: n,
          isLastLine: i
        }))
      });
    }
  }
  provideTokenCount(e, t) {
    return new Promise((e, t) => {
      e(1);
    });
  }
};