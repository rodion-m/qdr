var n;
var r;
var i;
var s;
var o;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RemoteWsEvent = exports.InlineProviderType = exports.LoginDedicatedType = exports.RegionEnv = exports.LoginType = undefined;
(function (e) {
  e.WEB = "WEB";
  e.REMOTE_WEB = "REMOTE_WEB";
  e.GENERATE_URL = "GENERATE_URL";
  e.NAME_ONLY = "name_only";
  e.PERSONAL_TOKEN = "personal_token";
  e.AK_SK = "ak_sk";
})(n || (exports.LoginType = n = {}));
(function (e) {
  e.cn = "cn";
  e.intl = "intl";
})(r || (exports.RegionEnv = r = {}));
(function (e) {
  e.standard = "standard";
  e.dedicated = "dedicated";
})(i || (exports.LoginDedicatedType = i = {}));
(function (e) {
  e.DEFAULT = "default";
  e.STREAM = "stream";
})(s || (exports.InlineProviderType = s = {}));
(function (e) {
  e.CLOSE = "remote:ws:closed";
  e.CONNECTED = "remote:ws:connected";
  e.CONNECTING = "remote:ws:connecting";
  e.ERROR = "remote:ws:error";
})(o || (exports.RemoteWsEvent = o = {}));