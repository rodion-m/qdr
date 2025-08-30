const t = {};
function n(e, n, r) {
  r ||= Error;
  class i extends r {
    constructor(e, t, r) {
      super(function (e, t, r) {
        if (typeof n == "string") {
          return n;
        } else {
          return n(e, t, r);
        }
      }(e, t, r));
    }
  }
  i.prototype.name = r.name;
  i.prototype.code = e;
  t[e] = i;
}
function r(e, t) {
  if (Array.isArray(e)) {
    const n = e.length;
    e = e.map(e => String(e));
    if (n > 2) {
      return `one of ${t} ${e.slice(0, n - 1).join(", ")}, or ${e[n - 1]}`;
    } else if (n === 2) {
      return `one of ${t} ${e[0]} or ${e[1]}`;
    } else {
      return `of ${t} ${e[0]}`;
    }
  }
  return `of ${t} ${String(e)}`;
}
n("ERR_INVALID_OPT_VALUE", function (e, t) {
  return "The value \"" + t + "\" is invalid for option \"" + e + "\"";
}, TypeError);
n("ERR_INVALID_ARG_TYPE", function (e, t, n) {
  let i;
  var s;
  let o;
  if (typeof t == "string" && (s = "not ", t.substr(0, 4) === s)) {
    i = "must not be";
    t = t.replace(/^not /, "");
  } else {
    i = "must be";
  }
  if (function (e, t, n) {
    if (n === undefined || n > e.length) {
      n = e.length;
    }
    return e.substring(n - 9, n) === t;
  }(e, " argument")) {
    o = `The ${e} ${i} ${r(t, "type")}`;
  } else {
    o = `The "${e}" ${typeof l != "number" && (l = 0), l + 1 > (a = e).length || a.indexOf(".", l) === -1 ? "argument" : "property"} ${i} ${r(t, "type")}`;
  }
  var a;
  var l;
  o += ". Received type " + typeof n;
  return o;
}, TypeError);
n("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF");
n("ERR_METHOD_NOT_IMPLEMENTED", function (e) {
  return "The " + e + " method is not implemented";
});
n("ERR_STREAM_PREMATURE_CLOSE", "Premature close");
n("ERR_STREAM_DESTROYED", function (e) {
  return "Cannot call " + e + " after a stream was destroyed";
});
n("ERR_MULTIPLE_CALLBACK", "Callback called multiple times");
n("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable");
n("ERR_STREAM_WRITE_AFTER_END", "write after end");
n("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError);
n("ERR_UNKNOWN_ENCODING", function (e) {
  return "Unknown encoding: " + e;
}, TypeError);
n("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event");
module.exports.q = t;