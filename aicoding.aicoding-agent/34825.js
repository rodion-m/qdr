Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.splitWhen = exports.flatten = undefined;
exports.flatten = function (e) {
  return e.reduce((e, t) => [].concat(e, t), []);
};
exports.splitWhen = function (e, t) {
  const n = [[]];
  let r = 0;
  for (const i of e) {
    if (t(i)) {
      r++;
      n[r] = [];
    } else {
      n[r].push(i);
    }
  }
  return n;
};