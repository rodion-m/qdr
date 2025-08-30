Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LogoutCmdHandler = undefined;
const r = require("./77893.js");
const i = require("./64302.js");
const s = require("./7137.js");
const o = require("./27734.js");
exports.LogoutCmdHandler = class {
  async executeCMD(...e) {
    if (r.Global.authStatus != o.UNLOGIN_AUTH) {
      await r.Global.languageClient.authLogout();
      (0, i.doLogoutAction)();
      s.CosyLogger.trace("logout command received.");
    }
  }
};