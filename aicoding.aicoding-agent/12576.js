var n;
var r;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PreCompletionTriggerModeEnum = exports.CompletionTriggerModeEnum = exports.ModelGenerateLengthLabelEnum = exports.ModelLevelEnum = undefined;
exports.getModelGenerateLengthValue = function (e, t = false) {
  if (t) {
    if (!s.has(e)) {
      throw new Error(`ModelGenerateLengthLabelEnum ${e} is not valid`);
    }
    return s.get(e) || "level_1";
  }
  if (!i.has(e)) {
    throw new Error(`ModelGenerateLengthLabelEnum ${e} is not valid`);
  }
  return i.get(e) || "lv_3";
};
(function (e) {
  e.SMALL = "small";
  e.BASE = "base";
  e.LARGE = "large";
})(n || (exports.ModelLevelEnum = n = {}));
(function (e) {
  e.Line = "line";
  e.Short = "short";
  e.Medium = "medium";
  e.Long = "long";
  e.Disable = "disable";
})(r || (exports.ModelGenerateLengthLabelEnum = r = {}));
const i = new Map();
i.set(r.Line, "line");
i.set(r.Short, "lv_3");
i.set(r.Medium, "lv_4");
i.set(r.Long, "lv_5");
i.set(r.Disable, "disable");
const s = new Map();
var o;
var a;
s.set(r.Line, "line");
s.set(r.Short, "lv_4");
s.set(r.Medium, "level_1");
s.set(r.Long, "level_2");
s.set(r.Disable, "disable");
(function (e) {
  e.AUTO = "auto";
  e.MANUAL = "manual";
})(o || (exports.CompletionTriggerModeEnum = o = {}));
(function (e) {
  e.AUTO = "auto";
  e.MANUAL = "manual";
  e.CURSOR = "cursor";
})(a || (exports.PreCompletionTriggerModeEnum = a = {}));