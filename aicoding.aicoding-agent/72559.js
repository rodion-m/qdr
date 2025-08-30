Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JavaMethodLocater2 = undefined;
const r = require("./89496.js");
const i = require("./19935.js");
const s = require("./12278.js");
function o(e) {
  let t = [];
  if (e.type === "method_declaration") {
    const n = e.firstChild.text;
    const r = e.previousSibling?.type !== "line_comment" && e.previousSibling?.type !== "block_comment" || e.previousSibling?.endPosition.row + 1 !== e.startPosition.row ? e.startPosition : e.previousSibling.startPosition;
    const i = e.endPosition;
    t.push({
      functionName: n,
      functionStart: r,
      functionEnd: i
    });
  }
  for (const n of e.children) {
    let e = o(n);
    t.push(...e);
  }
  return t;
}
exports.JavaMethodLocater2 = class {
  static getMethodPositions(e) {
    let t = (0, s.getCachedParseTreeForDocument)(e);
    if (t === null || t.tree === null) {
      return [];
    }
    if (!t.tree.rootNode) {
      return [];
    }
    const n = [];
    try {
      let e = o(t.tree.rootNode);
      if (e === null || e.length <= 0) {
        return n;
      }
      for (let t = 0; t < e.length; t++) {
        let s = e[t];
        if (s === null) {
          continue;
        }
        const o = s.functionName;
        const a = s.functionStart;
        const l = s.functionEnd;
        let c = new i.LensPosition(new r.Position(a.row, a.column), new r.Position(l.row, l.column));
        c.functionName = o;
        n.push(c);
      }
    } catch (e) {}
    return n;
  }
};