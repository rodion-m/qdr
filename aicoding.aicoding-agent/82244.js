Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CloudModelManualTrigger = exports.CloudModelAutoTrigger = exports.AbstractModelTrigger = exports.CloudModelParam = exports.LocalModelParam = exports.ChangeUserSettingParams = undefined;
const r = require("./22618.js");
const i = require("./12576.js");
class s extends r.BaseUserSetting {}
exports.ChangeUserSettingParams = s;
class o extends r.BaseUserSetting {
  constructor() {
    super(...arguments);
    this.enable = true;
    this.maxCandidateNum = 3;
  }
}
exports.LocalModelParam = o;
class a extends r.BaseUserSetting {
  constructor() {
    super(...arguments);
    this.enable = true;
    this.autoTrigger = new c();
    this.manualTrigger = new u();
  }
}
exports.CloudModelParam = a;
class l extends r.BaseUserSetting {
  constructor() {
    super(...arguments);
    this.modelLevel = i.ModelLevelEnum.SMALL;
    this.generateLength = i.ModelGenerateLengthLabelEnum.Medium;
  }
}
exports.AbstractModelTrigger = l;
class c extends l {
  constructor() {
    super(...arguments);
    this.enable = false;
  }
}
exports.CloudModelAutoTrigger = c;
class u extends l {}
exports.CloudModelManualTrigger = u;