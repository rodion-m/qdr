Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getSyntaxNodeByTriggerContext = s;
exports.judgeCanTriggerInMiddleOfLineUseTreeSitter = function (e) {
  if (!["javascript", "typescript", "javascriptreact", "typescriptreact", "vue"].includes(e.language)) {
    return false;
  }
  const {
    document: t,
    triggerPosition: n
  } = e;
  const r = s(e);
  if (!r) {
    return false;
  }
  const o = t.lineAt(n).text;
  const a = o[n.character - 1];
  const l = o[n.character];
  i.CosyLogger.debug(`Found node at cursor position (${n.line}, ${n.character}):`);
  i.CosyLogger.debug(`Node type: ${r.type}`);
  i.CosyLogger.debug(`Node text: ${r.text}`);
  i.CosyLogger.debug(`Node position: (${r.startPosition.row}, ${r.startPosition.column}) (${r.endPosition.row}, ${r.endPosition.column})`);
  i.CosyLogger.debug("charBeforeCursor", a);
  i.CosyLogger.debug("charAfterCursor", l);
  i.CosyLogger.debug(`Node parent type: ${r.parent?.type}`);
  i.CosyLogger.debug(`Node parent text: ${r.parent?.text}`);
  return (r.type === "start_tag" || r.type === "self_closing_tag") && a === " " && l === " " || r.type === "quoted_attribute_value" && a === "\"" && l === "\"" || (r.type === "jsx_opening_element" || r.type === "jsx_self_closing_element") && (a === " " && l === " " || a === " " && l === ">") || r.type === "jsx_expression" && a === "{" && l === "}" || r.type === "string" && r.parent?.type === "jsx_attribute" && (a === "\"" && l === "\"" || a === " " && l === " " || a === " " && l === "\"" || a === "'" && l === "'" || a === " " && l === "'") || r.type === "template_string" && r.parent?.type === "jsx_expression" && a === "`" && l === "`" || r.type === "string" && r.parent?.type === "jsx_expression" && a === "\"" && l === "\"" || r.type === "string" && r.parent?.type === "jsx_expression" && a === "'" && l === "'" || r.type === "arguments" && a === " " && l === " " || r.type === "formal_parameters" && a === " " && l === " " || (r.type === "object_pattern" || r.type === "object") && (a === " " && l === " " || a === "{" && l === "}" || a === "{" && l === " " || a === " " && l === "}") || r.type === "named_imports" && (a === " " && l === " " || a === "{" && l === "}" || a === "{" && l === " " || a === " " && l === "}") || (r.type === "array" || r.type === "array_pattern") && (a === " " && l === " " || a === "[" && l === "]" || a === "[" && l === " " || a === " " && l === "]") || r.type === "binary_expression" && (a === " " && l === " " || a === "(" && l === ")" || a === "(" && l === " " || a === " " && l === ")");
};
const r = require("./12278.js");
const i = require("./7137.js");
function s(e) {
  const {
    document: t,
    triggerPosition: n
  } = e;
  const i = (0, r.getCachedParseTreeForDocument)(t);
  const s = i?.tree?.rootNode;
  if (!s) {
    return;
  }
  let o = s.namedDescendantForPosition({
    row: n.line,
    column: n.character
  });
  if (o) {
    if (t.languageId === "vue" && o.type === "raw_text") {
      const e = (0, r.getCachedParseTreeForVueScripts)(t);
      if (!e) {
        return;
      }
      let i;
      e?.trees.forEach(e => {
        if (e.startPosition.row === o.startPosition.row && e.startPosition.column === o.startPosition.column) {
          const t = e.tree.rootNode;
          if (!t) {
            return;
          }
          i = t.namedDescendantForPosition({
            row: n.line - e.startPosition.row,
            column: n.character
          });
        }
      });
      if (!i) {
        return;
      }
      o = i;
    }
    return o;
  }
}