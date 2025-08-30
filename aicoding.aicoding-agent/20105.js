Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VueMethodLocater = undefined;
exports.findFunctions = a;
const r = require("./89496.js");
const i = require("./12278.js");
const s = require("./19935.js");
const o = require("./7137.js");
function a(e, t) {
  const n = [];
  try {
    t.tree.getLanguage()?.query("\n    [\n      (function_declaration)\n      (method_definition)\n      ((declaration\n        (variable_declarator\n            name: (identifier)\n            value: (arrow_function)\n          )))\n      ((declaration\n        (variable_declarator\n            name: (identifier)\n            value: (function_expression)\n          )))\n      (public_field_definition\n        value: (arrow_function)\n      )\n    ] @methods\n    ").captures(e).forEach(e => {
      const i = e.node;
      const o = i.text;
      const a = i.previousSibling?.type === "comment" && i.previousSibling?.endPosition.row + 1 === i.startPosition.row ? i.previousSibling.startPosition : i.startPosition;
      const l = i.endPosition;
      const c = t.startPosition.row || 0;
      const u = t.startPosition.column || 0;
      let d = new s.LensPosition(new r.Position(a.row + c, a.column + u), new r.Position(l.row + c, l.column + u));
      d.functionName = o;
      n.push(d);
    });
  } catch (e) {
    o.CosyLogger.error("Method parse error: " + e?.toString());
  } finally {
    return n;
  }
}
exports.VueMethodLocater = class {
  static getMethodPositions(e) {
    let t = (0, i.getCachedParseTreeForDocument)(e);
    if (t === null || t.tree === null) {
      return [];
    }
    let n = (0, i.getCachedParseTreeForVueScripts)(e);
    if (!n) {
      return [];
    }
    let r = [];
    n.trees.forEach(e => {
      if (!e.tree?.rootNode) {
        return;
      }
      let t = a(e?.tree.rootNode, e);
      r = r.concat(t);
    });
    return r;
  }
};