function n(e) {
  for (var t in e) {
    this[t] = e[t];
  }
}
exports.get = function (e) {
  var n = Error.stackTraceLimit;
  Error.stackTraceLimit = Infinity;
  var r = {};
  var i = Error.prepareStackTrace;
  Error.prepareStackTrace = function (e, t) {
    return t;
  };
  Error.captureStackTrace(r, e || exports.get);
  var s = r.stack;
  Error.prepareStackTrace = i;
  Error.stackTraceLimit = n;
  return s;
};
exports.parse = function (e) {
  if (!e.stack) {
    return [];
  }
  var t = this;
  return e.stack.split("\n").slice(1).map(function (e) {
    if (e.match(/^\s*[-]{4,}$/)) {
      return t._createParsedCallSite({
        fileName: e,
        lineNumber: null,
        functionName: null,
        typeName: null,
        methodName: null,
        columnNumber: null,
        native: null
      });
    }
    var n = e.match(/at (?:(.+)\s+\()?(?:(.+?):(\d+)(?::(\d+))?|([^)]+))\)?/);
    if (n) {
      var r = null;
      var i = null;
      var s = null;
      var o = null;
      var a = null;
      var l = n[5] === "native";
      if (n[1]) {
        var c = (s = n[1]).lastIndexOf(".");
        if (s[c - 1] == ".") {
          c--;
        }
        if (c > 0) {
          r = s.substr(0, c);
          i = s.substr(c + 1);
          var u = r.indexOf(".Module");
          if (u > 0) {
            s = s.substr(u + 1);
            r = r.substr(0, u);
          }
        }
        o = null;
      }
      if (i) {
        o = r;
        a = i;
      }
      if (i === "<anonymous>") {
        a = null;
        s = null;
      }
      var d = {
        fileName: n[2] || null,
        lineNumber: parseInt(n[3], 10) || null,
        functionName: s,
        typeName: o,
        methodName: a,
        columnNumber: parseInt(n[4], 10) || null,
        native: l
      };
      return t._createParsedCallSite(d);
    }
  }).filter(function (e) {
    return !!e;
  });
};
["this", "typeName", "functionName", "methodName", "fileName", "lineNumber", "columnNumber", "function", "evalOrigin"].forEach(function (e) {
  n.prototype[e] = null;
  n.prototype["get" + e[0].toUpperCase() + e.substr(1)] = function () {
    return this[e];
  };
});
["topLevel", "eval", "native", "constructor"].forEach(function (e) {
  n.prototype[e] = false;
  n.prototype["is" + e[0].toUpperCase() + e.substr(1)] = function () {
    return this[e];
  };
});
exports._createParsedCallSite = function (e) {
  return new n(e);
};