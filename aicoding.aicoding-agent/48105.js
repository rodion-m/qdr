Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getCodeLensPositions = function (e) {
  switch (e.languageId) {
    case "java":
      return o.JavaMethodLocater2.getMethodPositions(e);
    case "go":
      return r.GolangMethodLocater.getMethodPositions(e);
    case "c":
      return a.CLangMethodLocater.getMethodPositions(e);
    case "cpp":
      return f.CppMethodLocater.getMethodPositions(e);
    case "javascriptreact":
    case "javascript":
      return h.JavascriptMethodLocaterV2.getMethodPositions(e);
    case "typescriptreact":
    case "typescript":
      return i.TypescriptMethodLocaterV2.getMethodPositions(e);
    case "python":
      return s.PythonCodeLensParser.getMethodPositions(e);
    case "vue":
      return l.VueMethodLocater.getMethodPositions(e);
    case "php":
      return c.PHPMethodLocater.getMethodPositions(e);
    case "ruby":
      return u.RubyMethodLocater.getMethodPositions(e);
    case "kotlin":
      return _.KotlinMethodLocater.getMethodPositions(e);
    case "rust":
      return d.RustMethodLocater.getMethodPositions(e);
  }
  return [];
};
const r = require("./36692.js");
const i = require("./90742.js");
const s = require("./50334.js");
const o = require("./72559.js");
const a = require("./55105.js");
const l = require("./20105.js");
const c = require("./70003.js");
const u = require("./29291.js");
const d = require("./87248.js");
const _ = require("./70.js");
const h = require("./40213.js");
const f = require("./80213.js");