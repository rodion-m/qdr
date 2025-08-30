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
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.parseJsonc = _;
exports.getThemeConfiguration = async function (e) {
  try {
    const t = a.extensions.all;
    for (const n of t) {
      const t = n.packageJSON;
      if (t.contributes && t.contributes.themes) {
        const r = t.contributes.themes.find(t => t.label === e || t.id === e);
        if (r) {
          const e = h(u.join(n.extensionPath, r.path), n.extensionPath);
          if (e && Object.keys(e).length > 0) {
            return e;
          }
        }
      }
    }
  } catch (e) {
    console.error("Failed to get theme configuration:", e);
  }
  return null;
};
const a = require("./89496.js");
const l = require("./12973.js");
const c = o(require("./57147.js"));
const u = o(require("./71017.js"));
const d = require("./96486.js");
function _(e) {
  const t = [];
  const n = (0, l.parse)(e, t, {
    allowEmptyContent: true,
    allowTrailingComma: true
  });
  if (t.length) {
    throw new Error(`Failed to parse JSONC:\n${e.slice(0, 1000)}\n${t[0]}`);
  }
  return n;
}
function h(e, t, n = new Set()) {
  if (n.has(e)) {
    console.warn(`Circular include detected: ${e}`);
    return {};
  }
  n.add(e);
  if (!c.existsSync(e)) {
    console.warn(`Theme file not found: ${e}`);
    return {};
  }
  try {
    const r = _(c.readFileSync(e, "utf8"));
    if (r.include) {
      const i = h(u.resolve(u.dirname(e), r.include), t, n);
      return (0, d.mergeWith)({}, i, r, (e, t, n) => {
        if (n === "tokenColors" && Array.isArray(e) && Array.isArray(t)) {
          const n = [...e];
          t.forEach(e => {
            const t = n.findIndex(t => t.scope === e.scope);
            if (t > -1) {
              n[t] = e;
            } else {
              n.push(e);
            }
          });
          return n;
        }
      });
    }
    return r;
  } catch (e) {
    return {};
  }
}