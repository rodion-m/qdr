Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createFileSystemAdapter = exports.FILE_SYSTEM_ADAPTER = undefined;
const r = require("./57147.js");
exports.FILE_SYSTEM_ADAPTER = {
  lstat: r.lstat,
  stat: r.stat,
  lstatSync: r.lstatSync,
  statSync: r.statSync,
  readdir: r.readdir,
  readdirSync: r.readdirSync
};
exports.createFileSystemAdapter = function (e) {
  if (e === undefined) {
    return exports.FILE_SYSTEM_ADAPTER;
  } else {
    return Object.assign(Object.assign({}, exports.FILE_SYSTEM_ADAPTER), e);
  }
};