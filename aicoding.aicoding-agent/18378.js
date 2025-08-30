Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.timeFormat = function (e) {
  const t = new Date().getTime() - e;
  const n = 3600000;
  const i = 86400000;
  const s = i * 30;
  if (t < 60000) {
    return r.L10nUtils.t("time.justnow");
  } else if (t < n) {
    return `${Math.floor(t / 60000)}m`;
  } else if (t < i) {
    return `${Math.floor(t / n)}h`;
  } else if (t < s) {
    return `${Math.floor(t / i)}d`;
  } else {
    return `${Math.floor(t / s)}M`;
  }
};
const r = require("./12862.js");