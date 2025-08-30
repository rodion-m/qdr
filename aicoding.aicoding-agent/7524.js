var r = require("./57147.js");
var i = require("./71017.js");
var s = require("./22037.js");
var o = require;
var a = process.config && process.config.variables || {};
var l = !!process.env.PREBUILDS_ONLY;
var c = process.versions.modules;
var u = process.versions && process.versions.electron || process.env.ELECTRON_RUN_AS_NODE || typeof window != "undefined" && window.process && window.process.type === "renderer" ? "electron" : process.versions && process.versions.nw ? "node-webkit" : "node";
var d = process.env.npm_config_arch || s.arch();
var _ = process.env.npm_config_platform || s.platform();
var h = process.env.LIBC || (function (e) {
  return e === "linux" && r.existsSync("/etc/alpine-release");
}(_) ? "musl" : "glibc");
var f = process.env.ARM_VERSION || (d === "arm64" ? "8" : a.arm_version) || "";
var p = (process.versions.uv || "").split(".")[0];
function m(e) {
  return o(m.resolve(e));
}
function g(e) {
  try {
    return r.readdirSync(e);
  } catch (e) {
    return [];
  }
}
function y(e, t) {
  var n = g(e).filter(t);
  return n[0] && i.join(e, n[0]);
}
function b(e) {
  return /\.node$/.test(e);
}
function w(e) {
  var t = e.split("-");
  if (t.length === 2) {
    var n = t[0];
    var r = t[1].split("+");
    if (n && r.length && r.every(Boolean)) {
      return {
        name: e,
        platform: n,
        architectures: r
      };
    }
  }
}
function T(e, t) {
  return function (n) {
    return n != null && n.platform === e && n.architectures.includes(t);
  };
}
function E(e, t) {
  return e.architectures.length - t.architectures.length;
}
function M(e) {
  var t = e.split(".");
  var n = {
    file: e,
    specificity: 0
  };
  if (t.pop() === "node") {
    for (var r = 0; r < t.length; r++) {
      var i = t[r];
      if (i === "node" || i === "electron" || i === "node-webkit") {
        n.runtime = i;
      } else if (i === "napi") {
        n.napi = true;
      } else if (i.slice(0, 3) === "abi") {
        n.abi = i.slice(3);
      } else if (i.slice(0, 2) === "uv") {
        n.uv = i.slice(2);
      } else if (i.slice(0, 4) === "armv") {
        n.armv = i.slice(4);
      } else {
        if (i !== "glibc" && i !== "musl") {
          continue;
        }
        n.libc = i;
      }
      n.specificity++;
    }
    return n;
  }
}
function v(e, t) {
  return function (n) {
    return n != null && (!n.runtime || n.runtime === e || !!function (e) {
      return e.runtime === "node" && e.napi;
    }(n)) && (!n.abi || n.abi === t || !!n.napi) && (!n.uv || n.uv === p) && (!n.armv || n.armv === f) && (!n.libc || n.libc === h);
  };
}
function S(e) {
  return function (t, n) {
    if (t.runtime !== n.runtime) {
      if (t.runtime === e) {
        return -1;
      } else {
        return 1;
      }
    } else if (t.abi !== n.abi) {
      if (t.abi) {
        return -1;
      } else {
        return 1;
      }
    } else if (t.specificity !== n.specificity) {
      if (t.specificity > n.specificity) {
        return -1;
      } else {
        return 1;
      }
    } else {
      return 0;
    }
  };
}
module.exports = m;
m.resolve = m.path = function (e) {
  e = i.resolve(e || ".");
  try {
    var t = o(i.join(e, "package.json")).name.toUpperCase().replace(/-/g, "_");
    if (process.env[t + "_PREBUILD"]) {
      e = process.env[t + "_PREBUILD"];
    }
  } catch (e) {}
  if (!l) {
    var n = y(i.join(e, "build/Release"), b);
    if (n) {
      return n;
    }
    var r = y(i.join(e, "build/Debug"), b);
    if (r) {
      return r;
    }
  }
  var s = C(e);
  if (s) {
    return s;
  }
  var a = C(i.dirname(process.execPath));
  if (a) {
    return a;
  }
  var m = ["platform=" + _, "arch=" + d, "runtime=" + u, "abi=" + c, "uv=" + p, f ? "armv=" + f : "", "libc=" + h, "node=" + process.versions.node, process.versions.electron ? "electron=" + process.versions.electron : "", "webpack=true"].filter(Boolean).join(" ");
  throw new Error("No native build was found for " + m + "\n    loaded from: " + e + "\n");
  function C(e) {
    var t = g(i.join(e, "prebuilds")).map(w).filter(T(_, d)).sort(E)[0];
    if (t) {
      var n = i.join(e, "prebuilds", t.name);
      var r = g(n).map(M).filter(v(u, c)).sort(S(u))[0];
      if (r) {
        return i.join(n, r.file);
      } else {
        return undefined;
      }
    }
  }
};
m.parseTags = M;
m.matchTags = v;
m.compareTags = S;
m.parseTuple = w;
m.matchTuple = T;
m.compareTuples = E;