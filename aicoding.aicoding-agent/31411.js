Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.readdir = exports.readdirWithFileTypes = exports.read = undefined;
const r = require("./66203.js");
const i = require("./54595.js");
const s = require("./91107.js");
const o = require("./66582.js");
const a = require("./34587.js");
function l(e, t, n) {
  t.fs.readdir(e, {
    withFileTypes: true
  }, (r, s) => {
    if (r !== null) {
      u(n, r);
      return;
    }
    const l = s.map(n => ({
      dirent: n,
      name: n.name,
      path: a.joinPathSegments(e, n.name, t.pathSegmentSeparator)
    }));
    if (!t.followSymbolicLinks) {
      d(n, l);
      return;
    }
    const c = l.map(e => function (e, t) {
      return n => {
        if (e.dirent.isSymbolicLink()) {
          t.fs.stat(e.path, (r, i) => {
            if (r !== null) {
              if (t.throwErrorOnBrokenSymbolicLink) {
                n(r);
                return;
              } else {
                n(null, e);
                return;
              }
            }
            e.dirent = o.fs.createDirentFromStats(e.name, i);
            n(null, e);
          });
        } else {
          n(null, e);
        }
      };
    }(e, t));
    i(c, (e, t) => {
      if (e === null) {
        d(n, t);
      } else {
        u(n, e);
      }
    });
  });
}
function c(e, t, n) {
  t.fs.readdir(e, (s, l) => {
    if (s !== null) {
      u(n, s);
      return;
    }
    const c = l.map(n => {
      const i = a.joinPathSegments(e, n, t.pathSegmentSeparator);
      return e => {
        r.stat(i, t.fsStatSettings, (r, s) => {
          if (r !== null) {
            e(r);
            return;
          }
          const a = {
            name: n,
            path: i,
            dirent: o.fs.createDirentFromStats(n, s)
          };
          if (t.stats) {
            a.stats = s;
          }
          e(null, a);
        });
      };
    });
    i(c, (e, t) => {
      if (e === null) {
        d(n, t);
      } else {
        u(n, e);
      }
    });
  });
}
function u(e, t) {
  e(t);
}
function d(e, t) {
  e(null, t);
}
exports.read = function (e, t, n) {
  if (t.stats || !s.IS_SUPPORT_READDIR_WITH_FILE_TYPES) {
    c(e, t, n);
  } else {
    l(e, t, n);
  }
};
exports.readdirWithFileTypes = l;
exports.readdir = c;