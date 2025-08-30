Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.read = undefined;
exports.read = function (e, t) {
  const n = t.fs.lstatSync(e);
  if (!n.isSymbolicLink() || !t.followSymbolicLink) {
    return n;
  }
  try {
    const n = t.fs.statSync(e);
    if (t.markSymbolicLink) {
      n.isSymbolicLink = () => true;
    }
    return n;
  } catch (e) {
    if (!t.throwErrorOnBrokenSymbolicLink) {
      return n;
    }
    throw e;
  }
};