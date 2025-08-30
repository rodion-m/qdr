var n;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getParseLanguage = exports.SupportedLanguage = undefined;
(function (e) {
  e.JavaScript = "javascript";
  e.JSX = "javascriptreact";
  e.TypeScript = "typescript";
  e.TSX = "typescriptreact";
  e.Java = "java";
  e.Go = "go";
  e.Python = "python";
  e.Dart = "dart";
  e.C = "c";
  e.Cpp = "cpp";
  e.CSharp = "csharp";
  e.Php = "php";
  e.Vue = "vue";
  e.ruby = "ruby";
  e.rust = "rust";
  e.php = "php";
  e.kotlin = "kotlin";
})(n || (exports.SupportedLanguage = n = {}));
exports.getParseLanguage = e => Object.entries(n).find(([t, n]) => n === e) ? e : null;