var r = this && this.__importDefault || function (e) {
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
exports.SnapshotSyncAllHandler = undefined;
const i = r(require("./71017.js"));
const s = require("./77893.js");
const o = require("./82763.js");
exports.SnapshotSyncAllHandler = class {
  async handle(...e) {
    const t = e[0];
    if (t.workingSpaceFiles?.length) {
      t.workingSpaceFiles = t.workingSpaceFiles.map(e => ({
        ...e,
        fileName: i.default.basename(e.fileId)
      }));
    }
    s.Global.postMessageToWebView(o.WebViewMessageTypes.MSG_TYPE_SNAPSHOT_SYNCALL, {
      message: {
        snapshotList: t
      }
    });
  }
  interestedMessage() {
    return "snapshot/syncAll";
  }
};