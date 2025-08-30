function n(e, t) {
  e(t);
}
function r(e, t) {
  e(null, t);
}
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.read = undefined;
exports.read = function (e, t, i) {
  t.fs.lstat(e, (s, o) => {
    if (s === null) {
      if (o.isSymbolicLink() && t.followSymbolicLink) {
        t.fs.stat(e, (e, s) => {
          if (e !== null) {
            if (t.throwErrorOnBrokenSymbolicLink) {
              n(i, e);
              return;
            } else {
              r(i, o);
              return;
            }
          }
          if (t.markSymbolicLink) {
            s.isSymbolicLink = () => true;
          }
          r(i, s);
        });
      } else {
        r(i, o);
      }
    } else {
      n(i, s);
    }
  });
};