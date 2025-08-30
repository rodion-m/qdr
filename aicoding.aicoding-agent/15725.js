Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./89496.js");
const i = require("./12278.js");
const s = require("./19935.js");
const o = require("./7137.js");
exports.default = class {
  static getMethodPositions(e, t, n) {
    let a = (0, i.getCachedParseTreeForDocument)(e);
    if (!a || !a.tree || !a.tree.rootNode) {
      return [];
    }
    let l = [];
    const c = a.tree.rootNode;
    if (!c.children || c.children.length === 0) {
      return [];
    }
    const u = a.tree;
    try {
      u.getLanguage()?.query(t).captures(c).forEach(e => {
        const t = e.node;
        const i = t.text;
        const o = t.previousSibling?.type && n.includes(t.previousSibling?.type) && t.previousSibling?.endPosition.row + 1 === t.startPosition.row ? t.previousSibling.startPosition : t.startPosition;
        const a = t.endPosition;
        let c = new s.LensPosition(new r.Position(o.row, o.column), new r.Position(a.row, a.column));
        c.functionName = i;
        l.push(c);
      });
    } catch (e) {
      o.CosyLogger.error("Method parse error: " + e?.toString());
    } finally {
      return l;
    }
  }
};