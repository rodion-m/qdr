var r = require("./57147.js");
var i = require("./71017.js");
var s = require("./30381.js");
var o = require("./6113.js");
var a = require("./82361.js");
var l = {};
module.exports = l;
var c = ["daily", "test", "m", "h", "custom"];
var u = "YYYYMMDDHHmm";
function d(e, t) {
  if (e.hash === o.createHash(e.hashType).update(e.name + "LOG_FILE" + e.date).digest("hex")) {
    try {
      if (r.existsSync(e.name)) {
        r.unlinkSync(e.name);
      }
    } catch (n) {
      if (t) {
        console.error(new Date(), "[FileStreamRotator] Could not remove old log file: ", e.name);
      }
    }
  }
}
l.getFrequency = function (e) {
  var t = e.toLowerCase().match(/^(\d+)([mh])$/);
  if (t) {
    return function (e, t) {
      if (typeof t == "number") {
        switch (e) {
          case "m":
            if (t < 0 || t > 60) {
              return false;
            }
            break;
          case "h":
            if (t < 0 || t > 24) {
              return false;
            }
        }
        return {
          type: e,
          digit: t
        };
      }
    }(t[2], parseInt(t[1]));
  } else {
    return function (e) {
      switch (e) {
        case "custom":
        case "daily":
          return {
            type: e,
            digit: undefined
          };
        case "test":
          return {
            type: e,
            digit: 0
          };
      }
      return false;
    }(e) || false;
  }
};
l.parseFileSize = function (e) {
  if (e && typeof e == "string") {
    var t = e.toLowerCase().match(/^((?:0\.)?\d+)([kmg])$/);
    if (t) {
      switch (t[2]) {
        case "k":
          return t[1] * 1024;
        case "m":
          return t[1] * 1024 * 1024;
        case "g":
          return t[1] * 1024 * 1024 * 1024;
      }
    }
  }
  return null;
};
l.getDate = function (e, t, n) {
  t = t || u;
  let r = n ? s.utc() : s().local();
  if (e && c.indexOf(e.type) !== -1) {
    switch (e.type) {
      case "m":
        var i = Math.floor(r.minutes() / e.digit) * e.digit;
        return r.minutes(i).format(t);
      case "h":
        var o = Math.floor(r.hour() / e.digit) * e.digit;
        return r.hour(o).format(t);
      case "daily":
      case "custom":
      case "test":
        return r.format(t);
    }
  }
  return r.format(t);
};
l.setAuditLog = function (e, t, n) {
  var s = null;
  if (e) {
    var o = e.toString().substr(-1);
    var a = e.toString().match(/^(\d+)/);
    if (Number(a[1]) > 0) {
      var l = i.dirname(n.replace(/%DATE%.+/, "_filename"));
      try {
        if (t) {
          var c = i.resolve(t);
          s = JSON.parse(r.readFileSync(c, {
            encoding: "utf-8"
          }));
        } else {
          c = i.resolve(l + "/.audit.json");
          s = JSON.parse(r.readFileSync(c, {
            encoding: "utf-8"
          }));
        }
      } catch (e) {
        if (e.code !== "ENOENT") {
          return null;
        }
        s = {
          keep: {
            days: false,
            amount: Number(a[1])
          },
          auditLog: t || l + "/.audit.json",
          files: []
        };
      }
      s.keep = {
        days: o === "d",
        amount: Number(a[1])
      };
    }
  }
  return s;
};
l.writeAuditLog = function (e, t) {
  try {
    _(e.auditLog);
    r.writeFileSync(e.auditLog, JSON.stringify(e, null, 4));
  } catch (n) {
    if (t) {
      console.error(new Date(), "[FileStreamRotator] Failed to store log audit at:", e.auditLog, "Error:", n);
    }
  }
};
l.addLogToAudit = function (e, t, n, r) {
  if (t && t.files) {
    if (t.files.findIndex(function (t) {
      return t.name === e;
    }) !== -1) {
      return t;
    }
    var i = Date.now();
    t.files.push({
      date: i,
      name: e,
      hash: o.createHash(t.hashType).update(e + "LOG_FILE" + i).digest("hex")
    });
    if (t.keep.days) {
      var a = s().subtract(t.keep.amount, "days").valueOf();
      var c = t.files.filter(function (e) {
        return e.date > a || (e.hashType = t.hashType, d(e, r), n.emit("logRemoved", e), false);
      });
      t.files = c;
    } else {
      var u = t.files.splice(-t.keep.amount);
      if (t.files.length > 0) {
        t.files.filter(function (e) {
          e.hashType = t.hashType;
          d(e, r);
          n.emit("logRemoved", e);
          return false;
        });
      }
      t.files = u;
    }
    l.writeAuditLog(t, r);
  }
  return t;
};
l.getStream = function (e) {
  var t = null;
  var o = null;
  var d = this;
  if (!e.filename) {
    console.error(new Date(), "[FileStreamRotator] No filename supplied. Defaulting to STDOUT");
    return process.stdout;
  }
  if (e.frequency) {
    t = d.getFrequency(e.frequency);
  }
  let f = d.setAuditLog(e.max_logs, e.audit_file, e.filename);
  if (f != null) {
    f.hashType = e.audit_hash_type !== undefined ? e.audit_hash_type : "md5";
  }
  d.verbose = e.verbose === undefined || e.verbose;
  var p = null;
  var m = 0;
  var g = 0;
  if (e.size) {
    p = l.parseFileSize(e.size);
  }
  var y = e.date_format || u;
  if (t && t.type == "daily") {
    if (!e.date_format) {
      y = "YYYY-MM-DD";
    }
    if (s().format(y) != s().endOf("day").format(y) || s().format(y) == s().add(1, "day").format(y)) {
      if (d.verbose) {
        console.log(new Date(), "[FileStreamRotator] Changing type to custom as date format changes more often than once a day or not every day");
      }
      t.type = "custom";
    }
  }
  if (t) {
    o = e.frequency ? d.getDate(t, y, e.utc) : "";
  }
  e.create_symlink = e.create_symlink || false;
  e.extension = e.extension || "";
  var b = e.filename;
  var w = null;
  var T = b + (o ? "." + o : "");
  if (b.match(/%DATE%/)) {
    T = b.replace(/%DATE%/g, o || d.getDate(null, y, e.utc));
  }
  if (p) {
    var E = null;
    var M = T;
    if (f && f.files && f.files instanceof Array && f.files.length > 0) {
      var v = f.files[f.files.length - 1].name;
      if (v.match(M)) {
        var S = v.match(M + "\\.(\\d+)");
        if (S) {
          M = v;
          m = S[1];
        }
      }
    }
    for (m == 0 && M == T && (M += e.extension); r.existsSync(M);) {
      E = M;
      m++;
      M = T + "." + m + e.extension;
    }
    if (E) {
      var C = r.statSync(E);
      if (C.size < p) {
        M = E;
        m--;
        g = C.size;
      }
    }
    T = M;
  } else {
    T += e.extension;
  }
  if (d.verbose) {
    console.log(new Date(), "[FileStreamRotator] Logging to: ", T);
  }
  _(T);
  var L = e.file_options || {
    flags: "a"
  };
  var P = r.createWriteStream(T, L);
  if (o && t && c.indexOf(t.type) > -1 || p > 0) {
    if (d.verbose) {
      console.log(new Date(), "[FileStreamRotator] Rotating file: ", t ? t.type : "", p ? "size: " + p : "");
    }
    var O;
    var k = new a();
    k.auditLog = f;
    k.end = function () {
      P.end.apply(P, arguments);
    };
    h(P, k);
    k.on("close", function () {
      if (O) {
        O.close();
      }
    });
    k.on("new", function (t) {
      k.auditLog = d.addLogToAudit(t, k.auditLog, k, d.verbose);
      if (e.create_symlink) {
        (function (e, t, n) {
          let s = t || "current.log";
          let o = i.dirname(e);
          let a = i.basename(e);
          let l = o + "/" + s;
          try {
            if (r.lstatSync(l).isSymbolicLink()) {
              r.unlinkSync(l);
              r.symlinkSync(a, l);
            }
          } catch (e) {
            if (e && e.code == "ENOENT") {
              try {
                r.symlinkSync(a, l);
              } catch (e) {
                if (n) {
                  console.error(new Date(), "[FileStreamRotator] Could not create symlink file: ", l, " -> ", a);
                }
              }
            }
          }
        })(t, e.symlink_name, d.verbose);
      }
      if (e.watch_log) {
        k.emit("addWatcher", t);
      }
    });
    k.on("addWatcher", function (t) {
      if (O) {
        O.close();
      }
      if (e.watch_log) {
        O = function (e, t) {
          if (!e) {
            return null;
          }
          try {
            r.lstatSync(e);
            return r.watch(e, function (t, n) {
              if (t == "rename") {
                try {
                  r.lstatSync(e);
                } catch (t) {
                  (function (e, t) {
                    k.emit("createLog", t);
                  })(0, e);
                }
              }
            });
          } catch (n) {
            if (t) {
              console.log(new Date(), "[FileStreamRotator] Could not add watcher for " + e);
            }
          }
        }(t, d.verbose);
      }
    });
    k.on("createLog", function (e) {
      try {
        r.lstatSync(e);
      } catch (t) {
        if (P && P.end == "function") {
          P.end();
        }
        P = r.createWriteStream(e, L);
        k.emit("new", e);
        h(P, k);
      }
    });
    k.write = function (i, s) {
      var a = t ? this.getDate(t, y, e.utc) : o;
      if (a != o || p && g > p) {
        var l = b + (o && t ? "." + a : "");
        if (b.match(/%DATE%/) && o) {
          l = b.replace(/%DATE%/g, a);
        }
        if (p && g > p) {
          l += "." + ++m + e.extension;
        } else {
          m = 0;
          l += e.extension;
        }
        g = 0;
        if (d.verbose) {
          console.log(new Date(), require("./73837.js").format("[FileStreamRotator] Changing logs from %s to %s", T, l));
        }
        o = a;
        w = T;
        T = l;
        if (e.end_stream === true) {
          P.end();
        } else {
          P.destroy();
        }
        _(T);
        P = r.createWriteStream(l, L);
        k.emit("new", l);
        k.emit("rotate", w, l);
        h(P, k);
      }
      P.write(i, s);
      g += Buffer.byteLength(i, s);
    }.bind(this);
    process.nextTick(function () {
      k.emit("new", T);
    });
    k.emit("new", T);
    return k;
  }
  if (d.verbose) {
    console.log(new Date(), "[FileStreamRotator] File won't be rotated: ", e.frequency, e.size);
  }
  process.nextTick(function () {
    P.emit("new", T);
  });
  return P;
};
function _(e) {
  i.dirname(e).split(i.sep).reduce(function (e, t) {
    e += t + i.sep;
    if (!r.existsSync(e)) {
      try {
        r.mkdirSync(e);
      } catch (e) {
        if (e.code !== "EEXIST") {
          throw e;
        }
      }
    }
    return e;
  }, "");
}
function h(e, t) {
  e.on("close", function () {
    t.emit("close");
  });
  e.on("finish", function () {
    t.emit("finish");
  });
  e.on("error", function (e) {
    t.emit("error", e);
  });
  e.on("open", function (e) {
    t.emit("open", e);
  });
}