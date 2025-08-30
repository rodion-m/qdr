function n(e) {
  var t = e;
  return (t = (t = (t = t.replace(/&/g, "&amp;")).replace(/</g, "&lt;")).replace(/>/g, "&gt;")).replace(/"/g, "&quot;");
}
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.convertChangesToXML = function (e) {
  var t = [];
  for (var r = 0; r < e.length; r++) {
    var i = e[r];
    if (i.added) {
      t.push("<ins>");
    } else if (i.removed) {
      t.push("<del>");
    }
    t.push(n(i.value));
    if (i.added) {
      t.push("</ins>");
    } else if (i.removed) {
      t.push("</del>");
    }
  }
  return t.join("");
};