Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PythonCodeLensParser = undefined;
const r = require("./19935.js");
const i = require("./89496.js");
const s = require("./12278.js");
function o(e) {
  let t = [];
  if (e.type === "function_definition") {
    const n = e.firstChild?.text;
    let r = e;
    if (e.previousSibling?.type === "decorator" && e.parent?.type === "decorated_definition") {
      r = e.parent;
    }
    const i = r.previousSibling?.type === "comment" && r.previousSibling?.endPosition.row + 1 === r.startPosition.row ? r.previousSibling.startPosition : r.startPosition;
    const s = e.endPosition;
    t.push({
      functionName: n,
      functionStart: i,
      functionEnd: s
    });
  }
  for (const n of e.children) {
    let e = o(n);
    t.push(...e);
  }
  return t;
}
exports.PythonCodeLensParser = class {
  static getMethodPositions(e) {
    let t = (0, s.getCachedParseTreeForDocument)(e);
    if (t === null || t.tree === null) {
      return [];
    }
    if (!t.tree.rootNode) {
      return [];
    }
    let n = o(t.tree.rootNode);
    if (n === null || n.length <= 0) {
      return [];
    }
    const a = [];
    for (let e = 0; e < n.length; e++) {
      let t = n[e];
      const s = t.functionName;
      const o = t.functionStart;
      const l = t.functionEnd;
      let c = new r.LensPosition(new i.Position(o.row, o.column), new i.Position(l.row, l.column));
      c.functionName = s;
      a.push(c);
    }
    return a;
  }
};