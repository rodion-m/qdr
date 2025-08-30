Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.parsePatch = function (e) {
  var t = e.split(/\n/);
  var n = [];
  var r = 0;
  function i() {
    var e = {};
    for (n.push(e); r < t.length;) {
      var i = t[r];
      if (/^(\-\-\-|\+\+\+|@@)\s/.test(i)) {
        break;
      }
      var a = /^(?:Index:|diff(?: -r \w+)+)\s+(.+?)\s*$/.exec(i);
      if (a) {
        e.index = a[1];
      }
      r++;
    }
    s(e);
    s(e);
    e.hunks = [];
    while (r < t.length) {
      var l = t[r];
      if (/^(Index:\s|diff\s|\-\-\-\s|\+\+\+\s|===================================================================)/.test(l)) {
        break;
      }
      if (/^@@/.test(l)) {
        e.hunks.push(o());
      } else {
        if (l) {
          throw new Error("Unknown line " + (r + 1) + " " + JSON.stringify(l));
        }
        r++;
      }
    }
  }
  function s(e) {
    var n = /^(---|\+\+\+)\s+(.*)\r?$/.exec(t[r]);
    if (n) {
      var i = n[1] === "---" ? "old" : "new";
      var s = n[2].split("\t", 2);
      var o = s[0].replace(/\\\\/g, "\\");
      if (/^".*"$/.test(o)) {
        o = o.substr(1, o.length - 2);
      }
      e[i + "FileName"] = o;
      e[i + "Header"] = (s[1] || "").trim();
      r++;
    }
  }
  function o() {
    var e = r;
    var n = t[r++].split(/@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
    var i = {
      oldStart: +n[1],
      oldLines: n[2] === undefined ? 1 : +n[2],
      newStart: +n[3],
      newLines: n[4] === undefined ? 1 : +n[4],
      lines: []
    };
    if (i.oldLines === 0) {
      i.oldStart += 1;
    }
    if (i.newLines === 0) {
      i.newStart += 1;
    }
    for (var s = 0, o = 0; r < t.length && (o < i.oldLines || s < i.newLines || (a = t[r]) !== null && a !== undefined && a.startsWith("\\")); r++) {
      var a;
      var l = t[r].length == 0 && r != t.length - 1 ? " " : t[r][0];
      if (l !== "+" && l !== "-" && l !== " " && l !== "\\") {
        throw new Error(`Hunk at line ${e + 1} contained invalid line ${t[r]}`);
      }
      i.lines.push(t[r]);
      if (l === "+") {
        s++;
      } else if (l === "-") {
        o++;
      } else if (l === " ") {
        s++;
        o++;
      }
    }
    if (!s && i.newLines === 1) {
      i.newLines = 0;
    }
    if (!o && i.oldLines === 1) {
      i.oldLines = 0;
    }
    if (s !== i.newLines) {
      throw new Error("Added line count did not match for hunk at line " + (e + 1));
    }
    if (o !== i.oldLines) {
      throw new Error("Removed line count did not match for hunk at line " + (e + 1));
    }
    return i;
  }
  while (r < t.length) {
    i();
  }
  return n;
};