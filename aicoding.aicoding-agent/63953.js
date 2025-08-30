Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.readdir = exports.readdirWithFileTypes = exports.read = undefined;
const r = require("./66203.js");
const i = require("./91107.js");
const s = require("./66582.js");
const o = require("./34587.js");
function a(e, t) {
  return t.fs.readdirSync(e, {
    withFileTypes: true
  }).map(n => {
    const r = {
      dirent: n,
      name: n.name,
      path: o.joinPathSegments(e, n.name, t.pathSegmentSeparator)
    };
    if (r.dirent.isSymbolicLink() && t.followSymbolicLinks) {
      try {
        const e = t.fs.statSync(r.path);
        r.dirent = s.fs.createDirentFromStats(r.name, e);
      } catch (e) {
        if (t.throwErrorOnBrokenSymbolicLink) {
          throw e;
        }
      }
    }
    return r;
  });
}
function l(e, t) {
  return t.fs.readdirSync(e).map(n => {
    const i = o.joinPathSegments(e, n, t.pathSegmentSeparator);
    const a = r.statSync(i, t.fsStatSettings);
    const l = {
      name: n,
      path: i,
      dirent: s.fs.createDirentFromStats(n, a)
    };
    if (t.stats) {
      l.stats = a;
    }
    return l;
  });
}
exports.read = function (e, t) {
  if (!t.stats && i.IS_SUPPORT_READDIR_WITH_FILE_TYPES) {
    return a(e, t);
  } else {
    return l(e, t);
  }
};
exports.readdirWithFileTypes = a;
exports.readdir = l;