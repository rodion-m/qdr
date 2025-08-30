Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.merge = undefined;
const r = require("./60155.js");
function i(e) {
  e.forEach(e => e.emit("close"));
}
exports.merge = function (e) {
  const t = r(e);
  e.forEach(e => {
    e.once("error", e => t.emit("error", e));
  });
  t.once("close", () => i(e));
  t.once("end", () => i(e));
  return t;
};