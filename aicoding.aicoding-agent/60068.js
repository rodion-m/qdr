var n;
var r;
var i;
var s;
var o;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.FileOperationEnum = exports.SnapShotOperationEnum = exports.fileStatusEnum = exports.SnapShotStatusEnum = exports.fileChangeModeEnum = undefined;
(function (e) {
  e.MODIFIED = "MODIFIED";
  e.ADD = "ADD";
  e.DELETE = "DELETE";
})(n || (exports.fileChangeModeEnum = n = {}));
(function (e) {
  e.INIT = "INIT";
  e.GENERATING = "GENERATING";
  e.APPLYING = "APPLYING";
  e.APPLIED = "APPLIED";
  e.ACCEPTED = "ACCEPTED";
  e.PARTIALLY_ACCEPTED = "PARTIALLY_ACCEPTED";
  e.GENERATING_CANCELLED = "GENERATING_CANCELLED";
  e.APPLYING_CANCELLED = "APPLYING_CANCELLED";
  e.REJECTED = "REJECTED";
  e.OUTDATED = "OUTDATED";
  e.ACTIVE_INIT = "ACTIVE_INIT";
})(r || (exports.SnapShotStatusEnum = r = {}));
(function (e) {
  e.GENERATING = "GENERATING";
  e.APPLYING = "APPLYING";
  e.APPLIED = "APPLIED";
  e.ACCEPTED = "ACCEPTED";
  e.GENERATING_CANCELLED = "GENERATING_CANCELLED";
  e.APPLYING_CANCELLED = "APPLYING_CANCELLED";
  e.REJECTED = "REJECTED";
  e.PENDING = "PENDING";
  e.APPLYING_FAILED = "APPLYING_FAILED";
  e.GENERATING_FAILED = "GENERATING_FAILED";
  e.APPLYING_CHECK_FAILED = "APPLYING_CHECK_FAILED";
  e.DELETING = "DELETING";
  e.DELETED = "DELETED";
  e.DELETING_FALIED = "DELETING_FALIED";
})(i || (exports.fileStatusEnum = i = {}));
(function (e) {
  e.ACCEPT_ALL = "ACCEPT_ALL";
  e.REJECT_ALL = "REJECT_ALL";
  e.CANCEL = "CANCEL";
  e.SWITCH = "SWITCH";
  e.UPDATE_CHAT_RECORD = "UPDATE_CHAT_RECORD";
  e.APPLY = "APPLY";
  e.ACTIVATE = "ACTIVATE";
})(s || (exports.SnapShotOperationEnum = s = {}));
(function (e) {
  e.ACCEPT = "ACCEPT";
  e.REJECT = "REJECT";
  e.SYNC = "SYNC";
  e.START_APPLIED = "START_APPLIED";
  e.COMPLETE_APPLIED = "COMPLETE_APPLIED";
})(o || (exports.FileOperationEnum = o = {}));