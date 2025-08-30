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
exports.WorkingSpaceFileSyncHandler = undefined;
const a = require("./77893.js");
const l = require("./82763.js");
const c = require("./41809.js");
const u = o(require("./71017.js"));
exports.WorkingSpaceFileSyncHandler = class {
  async handle(...e) {
    const t = e[0];
    const n = t?.workingSpaceFile;
    a.Global.postMessageToWebView(l.WebViewMessageTypes.MSG_TYPE_WORKSPACE_FILE_SYNC, {
      message: {
        ...t,
        workingSpaceFile: {
          ...n,
          fileName: u.basename(n.fileId)
        }
      }
    });
    if ((0, c.isOwnIDE)()) {
      if (a.Global.ideDiffApplyStreamIterator) {
        a.Global.ideDiffApplyStreamIterator.handleWorkingSpaceFileSync(t);
      }
      (0, c.sendDataToOwnIde)({
        type: "workingSpaceFile/sync",
        data: {
          workingSpaceFile: {
            ...n,
            fileName: u.basename(n.fileId)
          }
        }
      });
    } else {
      await a.Global.diffController?.updateDiffApplyView({
        syncWorkSpaceFileMsg: t
      });
    }
  }
  interestedMessage() {
    return "workingSpaceFile/sync";
  }
};