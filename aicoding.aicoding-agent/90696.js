Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.convertChangesToDMP = function (e) {
  var t;
  var n;
  var r = [];
  for (var i = 0; i < e.length; i++) {
    n = (t = e[i]).added ? 1 : t.removed ? -1 : 0;
    r.push([n, t.value]);
  }
  return r;
};