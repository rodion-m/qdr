var r;
var i = this && this.__createBinding || (Object.create ? function (e, t, n, r = n) {
  var i = Object.getOwnPropertyDescriptor(t, n);
  if (!i || !!("get" in i ? !t.__esModule : i.writable || i.configurable)) {
    i = {
      enumerable: true,
      get: function () {
        return t[n];
      }
    };
  }
  Object.defineProperty(e, r, i);
} : function (e, t, n, r = n) {
  e[r] = t[n];
});
var s = this && this.__setModuleDefault || (Object.create ? function (e, t) {
  Object.defineProperty(e, "default", {
    enumerable: true,
    value: t
  });
} : function (e, t) {
  e.default = t;
});
var o = this && this.__importStar || (r = function (e) {
  r = Object.getOwnPropertyNames || function (e) {
    var t = [];
    for (var n in e) {
      if (Object.prototype.hasOwnProperty.call(e, n)) {
        t[t.length] = n;
      }
    }
    return t;
  };
  return r(e);
}, function (e) {
  if (e && e.__esModule) {
    return e;
  }
  var t = {};
  if (e != null) {
    for (var n = r(e), o = 0; o < n.length; o++) {
      if (n[o] !== "default") {
        i(t, e, n[o]);
      }
    }
  }
  s(t, e);
  return t;
});
var a = this && this.__importDefault || function (e) {
  if (e && e.__esModule) {
    return e;
  } else {
    return {
      default: e
    };
  }
};
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.moveDirContentSync = function (e, t) {
  try {
    _(e, t);
    l.rmSync(e, {
      recursive: true,
      force: true
    });
  } catch (e) {
    u.CosyLogger.error("Error moving dir: " + e?.message);
  }
};
exports.deleteFolderRecursive = function e(t) {
  if (l.existsSync(t)) {
    l.readdirSync(t).forEach(n => {
      const r = c.default.join(t, n);
      if (l.lstatSync(r).isDirectory()) {
        e(r);
      } else {
        l.unlinkSync(r);
      }
    });
    l.rmdirSync(t);
  }
};
const l = o(require("./57147.js"));
const c = a(require("./71017.js"));
const u = require("./7137.js");
function d(e, t) {
  l.copyFileSync(e, t);
  l.unlinkSync(e);
}
function _(e, t) {
  if (!l.existsSync(t)) {
    l.mkdirSync(t, {
      recursive: true
    });
  }
  const n = l.readdirSync(e);
  for (const r of n) {
    const n = c.default.join(e, r);
    const i = c.default.join(t, r);
    if (l.statSync(n).isDirectory()) {
      _(n, i);
      l.rmSync(n, {
        recursive: true,
        force: true
      });
    } else {
      d(n, i);
    }
  }
}