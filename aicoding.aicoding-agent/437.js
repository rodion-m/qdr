var r = this && this.__importDefault || function (e) {
  if (e && e.__esModule) {
    return e;
  } else {
    return {
      default: e
    };
  }
};
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getParser = function (e) {
  return c[e];
};
exports.createParser = async function (e) {
  const {
    language: t,
    grammarDirectory: n = __dirname
  } = e;
  const r = c[t];
  if (r) {
    return r;
  }
  let s = i.default.join(o.Global.extensionRoot, "/wasm");
  try {
    let e = {
      locateFile: () => i.default.join(s, "/tree-sitter.wasm"),
      logReadFiles: true
    };
    await l.init(e);
    const n = new l();
    const r = i.default.resolve(s, u[t]);
    a.CosyLogger.trace(`success load wasm, language=${t}, path=${r}`);
    const o = await l.Language.load(r);
    n.setLanguage(o);
    c[t] = n;
    return n;
  } catch (e) {
    a.CosyLogger.error("createParser error. wasm path=" + s, e);
  }
};
const i = r(require("./71017.js"));
const s = require("./4151.js");
const o = require("./77893.js");
const a = require("./7137.js");
const l = require("./54087.js");
const c = {};
const u = {
  [s.SupportedLanguage.JavaScript]: "tree-sitter-javascript.wasm",
  [s.SupportedLanguage.JSX]: "tree-sitter-javascript.wasm",
  [s.SupportedLanguage.TypeScript]: "tree-sitter-typescript.wasm",
  [s.SupportedLanguage.TSX]: "tree-sitter-tsx.wasm",
  [s.SupportedLanguage.Java]: "tree-sitter-java.wasm",
  [s.SupportedLanguage.Go]: "tree-sitter-go.wasm",
  [s.SupportedLanguage.Python]: "tree-sitter-python.wasm",
  [s.SupportedLanguage.Dart]: "tree-sitter-dart.wasm",
  [s.SupportedLanguage.C]: "tree-sitter-c.wasm",
  [s.SupportedLanguage.Cpp]: "tree-sitter-cpp.wasm",
  [s.SupportedLanguage.CSharp]: "tree-sitter-c_sharp.wasm",
  [s.SupportedLanguage.Php]: "tree-sitter-php.wasm",
  [s.SupportedLanguage.Vue]: "tree-sitter-html.wasm",
  [s.SupportedLanguage.ruby]: "tree-sitter-ruby.wasm",
  [s.SupportedLanguage.rust]: "tree-sitter-rust.wasm",
  [s.SupportedLanguage.kotlin]: "tree-sitter-kotlin.wasm"
};