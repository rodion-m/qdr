var n;
var r;
var i;
var s;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AuthErrorOperationEnum = exports.UNLOGIN_AUTH = exports.UserType = exports.AuthStatus = exports.AuthStatusWhitelistEnum = exports.AuthStatusStatusEnum = undefined;
(function (e) {
  e[e.NOT_LOGIN = 1] = "NOT_LOGIN";
  e[e.LOGIN = 2] = "LOGIN";
  e[e.LOGIN_EXPIRED = 3] = "LOGIN_EXPIRED";
  e[e.ERROR = 4] = "ERROR";
  e[e.NETWORK_ERROR = 5] = "NETWORK_ERROR";
  e[e.IP_BANNED_ERROR = 6] = "IP_BANNED_ERROR";
  e[e.APP_DISABLED_ERROR = 7] = "APP_DISABLED_ERROR";
})(n || (exports.AuthStatusStatusEnum = n = {}));
(function (e) {
  e[e.NOT_WHITELIST = 1] = "NOT_WHITELIST";
  e[e.WAIT_PASS = 2] = "WAIT_PASS";
  e[e.PASS = 3] = "PASS";
  e[e.UNKNOWN = 4] = "UNKNOWN";
  e[e.NO_LICENCE = 5] = "NO_LICENCE";
  e[e.ORG_EXPIRED = 6] = "ORG_EXPIRED";
})(r || (exports.AuthStatusWhitelistEnum = r = {}));
class o {
  constructor(e) {
    this.whitelist = 1;
    this.status = e;
  }
}
exports.AuthStatus = o;
(function (e) {
  e.UserTypePersonalStandard = "personal_standard";
  e.UserTypePersonalProfessional = "personal_professional";
  e.UserTypeEnterpriseStandard = "enterprise_standard";
  e.UserTypeEnterpriseProfessional = "enterprise_professional";
})(i || (exports.UserType = i = {}));
exports.UNLOGIN_AUTH = new o(1);
(function (e) {
  e.changeIdentity = "1";
  e.null = "";
})(s || (exports.AuthErrorOperationEnum = s = {}));