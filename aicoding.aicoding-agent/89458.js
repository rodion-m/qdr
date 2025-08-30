var n;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.EventTypes = undefined;
(function (e) {
  e.COSY_START = "cosy.start";
  e.COSY_START_FINISH = "cosy.start.finish";
  e.COSY_AUTH_STATUS_CHANGED = "cosy.auth.status.changed";
  e.COSY_BINARY_PROCESS_START_FINISH = "cosy.binary.process.start.finish";
  e.LANGUAGE_SERVER_CONNECTED = "language.server.connected";
  e.AUTH_STATUS_CHANGED = "cosy.auth.status.changed";
  e.SETTING_CHANGED = "cosy.setting.changed";
  e.REMOTE_WS_ERROR = "remote_ws_error";
  e.REMOTE_WS_CLOSED = "remote_ws_closed";
  e.REMOTE_WS_CONNECTED = "remote_ws_connected";
})(n || (exports.EventTypes = n = {}));