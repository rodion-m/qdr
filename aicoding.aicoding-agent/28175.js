Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.buildQuestionText = function ({
  taskTitle: e,
  chatContext: t
}) {
  let n = e || "";
  if (t) {
    n += `${e ? "\n" : ""}${function (e) {
      const t = function (e) {
        if (!e) {
          return "";
        }
        let t = e.text;
        if (t === undefined || t === "") {
          t = e.description;
        }
        if (t === undefined || t === "") {
          t = e.description;
        }
        if (t === undefined || t === "") {
          t = e.code || "";
        }
        return t || "";
      }(e);
      if (e.language) {
        n = t;
        return `\`\`\`${e.language}\n${n}\n\`\`\``;
      } else {
        return t;
      }
      var n;
    }(t)}`;
  }
  return n;
};