var r = require("./22037.js");
var i = require("./43719.js");
var s = process.env;
var o = undefined;
function a(e) {
  var t = function (e) {
    if (o === false) {
      return 0;
    }
    if (i("color=16m") || i("color=full") || i("color=truecolor")) {
      return 3;
    }
    if (i("color=256")) {
      return 2;
    }
    if (e && !e.isTTY && o !== true) {
      return 0;
    }
    var t = o ? 1 : 0;
    if (process.platform === "win32") {
      var n = r.release().split(".");
      if (Number(process.versions.node.split(".")[0]) >= 8 && Number(n[0]) >= 10 && Number(n[2]) >= 10586) {
        if (Number(n[2]) >= 14931) {
          return 3;
        } else {
          return 2;
        }
      } else {
        return 1;
      }
    }
    if ("CI" in s) {
      if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI"].some(function (e) {
        return e in s;
      }) || s.CI_NAME === "codeship") {
        return 1;
      } else {
        return t;
      }
    }
    if ("TEAMCITY_VERSION" in s) {
      if (/^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(s.TEAMCITY_VERSION)) {
        return 1;
      } else {
        return 0;
      }
    }
    if ("TERM_PROGRAM" in s) {
      var a = parseInt((s.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
      switch (s.TERM_PROGRAM) {
        case "iTerm.app":
          if (a >= 3) {
            return 3;
          } else {
            return 2;
          }
        case "Hyper":
          return 3;
        case "Apple_Terminal":
          return 2;
      }
    }
    if (/-256(color)?$/i.test(s.TERM)) {
      return 2;
    } else if (/^screen|^xterm|^vt100|^rxvt|color|ansi|cygwin|linux/i.test(s.TERM) || "COLORTERM" in s) {
      return 1;
    } else {
      s.TERM;
      return t;
    }
  }(e);
  return function (e) {
    return e !== 0 && {
      level: e,
      hasBasic: true,
      has256: e >= 2,
      has16m: e >= 3
    };
  }(t);
}
if (i("no-color") || i("no-colors") || i("color=false")) {
  o = false;
} else if (i("color") || i("colors") || i("color=true") || i("color=always")) {
  o = true;
}
if ("FORCE_COLOR" in s) {
  o = s.FORCE_COLOR.length === 0 || parseInt(s.FORCE_COLOR, 10) !== 0;
}
module.exports = {
  supportsColor: a,
  stdout: a(process.stdout),
  stderr: a(process.stderr)
};