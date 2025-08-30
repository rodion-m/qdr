var r = require("./6113.js");
function i(e, t) {
  return function (e, t) {
    var n;
    if ((n = t.algorithm !== "passthrough" ? r.createHash(t.algorithm) : new u()).write === undefined) {
      n.write = n.update;
      n.end = n.update;
    }
    c(t, n).dispatch(e);
    if (!n.update) {
      n.end("");
    }
    if (n.digest) {
      return n.digest(t.encoding === "buffer" ? undefined : t.encoding);
    }
    var i = n.read();
    if (t.encoding === "buffer") {
      return i;
    } else {
      return i.toString(t.encoding);
    }
  }(e, t = a(e, t));
}
(exports = module.exports = i).sha1 = function (e) {
  return i(e);
};
exports.keys = function (e) {
  return i(e, {
    excludeValues: true,
    algorithm: "sha1",
    encoding: "hex"
  });
};
exports.MD5 = function (e) {
  return i(e, {
    algorithm: "md5",
    encoding: "hex"
  });
};
exports.keysMD5 = function (e) {
  return i(e, {
    algorithm: "md5",
    encoding: "hex",
    excludeValues: true
  });
};
var s = r.getHashes ? r.getHashes().slice() : ["sha1", "md5"];
s.push("passthrough");
var o = ["buffer", "hex", "binary", "base64"];
function a(e, t) {
  t = t || {};
  var n = {
    algorithm: t.algorithm || "sha1",
    encoding: t.encoding || "hex",
    excludeValues: !!t.excludeValues
  };
  n.algorithm = n.algorithm.toLowerCase();
  n.encoding = n.encoding.toLowerCase();
  n.ignoreUnknown = t.ignoreUnknown === true;
  n.respectType = t.respectType !== false;
  n.respectFunctionNames = t.respectFunctionNames !== false;
  n.respectFunctionProperties = t.respectFunctionProperties !== false;
  n.unorderedArrays = t.unorderedArrays === true;
  n.unorderedSets = t.unorderedSets !== false;
  n.unorderedObjects = t.unorderedObjects !== false;
  n.replacer = t.replacer || undefined;
  n.excludeKeys = t.excludeKeys || undefined;
  if (e === undefined) {
    throw new Error("Object argument required.");
  }
  for (var r = 0; r < s.length; ++r) {
    if (s[r].toLowerCase() === n.algorithm.toLowerCase()) {
      n.algorithm = s[r];
    }
  }
  if (s.indexOf(n.algorithm) === -1) {
    throw new Error("Algorithm \"" + n.algorithm + "\"  not supported. supported values: " + s.join(", "));
  }
  if (o.indexOf(n.encoding) === -1 && n.algorithm !== "passthrough") {
    throw new Error("Encoding \"" + n.encoding + "\"  not supported. supported values: " + o.join(", "));
  }
  return n;
}
function l(e) {
  return typeof e == "function" && /^function\s+\w*\s*\(\s*\)\s*{\s+\[native code\]\s+}$/i.exec(Function.prototype.toString.call(e)) != null;
}
function c(e, t, n) {
  n = n || [];
  function r(e) {
    if (t.update) {
      return t.update(e, "utf8");
    } else {
      return t.write(e, "utf8");
    }
  }
  return {
    dispatch: function (t) {
      if (e.replacer) {
        t = e.replacer(t);
      }
      var n = typeof t;
      if (t === null) {
        n = "null";
      }
      return this["_" + n](t);
    },
    _object: function (t) {
      var i;
      var s = Object.prototype.toString.call(t);
      var o = /\[object (.*)\]/i.exec(s);
      o = (o = o ? o[1] : "unknown:[" + s + "]").toLowerCase();
      if ((i = n.indexOf(t)) >= 0) {
        return this.dispatch("[CIRCULAR:" + i + "]");
      }
      n.push(t);
      if (typeof Buffer != "undefined" && Buffer.isBuffer && Buffer.isBuffer(t)) {
        r("buffer:");
        return r(t);
      }
      if (o === "object" || o === "function" || o === "asyncfunction") {
        var a = Object.keys(t);
        if (e.unorderedObjects) {
          a = a.sort();
        }
        if (e.respectType !== false && !l(t)) {
          a.splice(0, 0, "prototype", "__proto__", "constructor");
        }
        if (e.excludeKeys) {
          a = a.filter(function (t) {
            return !e.excludeKeys(t);
          });
        }
        r("object:" + a.length + ":");
        var c = this;
        return a.forEach(function (n) {
          c.dispatch(n);
          r(":");
          if (!e.excludeValues) {
            c.dispatch(t[n]);
          }
          r(",");
        });
      }
      if (!this["_" + o]) {
        if (e.ignoreUnknown) {
          return r("[" + o + "]");
        }
        throw new Error("Unknown object type \"" + o + "\"");
      }
      this["_" + o](t);
    },
    _array: function (t, i) {
      i = i !== undefined ? i : e.unorderedArrays !== false;
      var s = this;
      r("array:" + t.length + ":");
      if (!i || t.length <= 1) {
        return t.forEach(function (e) {
          return s.dispatch(e);
        });
      }
      var o = [];
      var a = t.map(function (t) {
        var r = new u();
        var i = n.slice();
        c(e, r, i).dispatch(t);
        o = o.concat(i.slice(n.length));
        return r.read().toString();
      });
      n = n.concat(o);
      a.sort();
      return this._array(a, false);
    },
    _date: function (e) {
      return r("date:" + e.toJSON());
    },
    _symbol: function (e) {
      return r("symbol:" + e.toString());
    },
    _error: function (e) {
      return r("error:" + e.toString());
    },
    _boolean: function (e) {
      return r("bool:" + e.toString());
    },
    _string: function (e) {
      r("string:" + e.length + ":");
      r(e.toString());
    },
    _function: function (t) {
      r("fn:");
      if (l(t)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(t.toString());
      }
      if (e.respectFunctionNames !== false) {
        this.dispatch("function-name:" + String(t.name));
      }
      if (e.respectFunctionProperties) {
        this._object(t);
      }
    },
    _number: function (e) {
      return r("number:" + e.toString());
    },
    _xml: function (e) {
      return r("xml:" + e.toString());
    },
    _null: function () {
      return r("Null");
    },
    _undefined: function () {
      return r("Undefined");
    },
    _regexp: function (e) {
      return r("regex:" + e.toString());
    },
    _uint8array: function (e) {
      r("uint8array:");
      return this.dispatch(Array.prototype.slice.call(e));
    },
    _uint8clampedarray: function (e) {
      r("uint8clampedarray:");
      return this.dispatch(Array.prototype.slice.call(e));
    },
    _int8array: function (e) {
      r("int8array:");
      return this.dispatch(Array.prototype.slice.call(e));
    },
    _uint16array: function (e) {
      r("uint16array:");
      return this.dispatch(Array.prototype.slice.call(e));
    },
    _int16array: function (e) {
      r("int16array:");
      return this.dispatch(Array.prototype.slice.call(e));
    },
    _uint32array: function (e) {
      r("uint32array:");
      return this.dispatch(Array.prototype.slice.call(e));
    },
    _int32array: function (e) {
      r("int32array:");
      return this.dispatch(Array.prototype.slice.call(e));
    },
    _float32array: function (e) {
      r("float32array:");
      return this.dispatch(Array.prototype.slice.call(e));
    },
    _float64array: function (e) {
      r("float64array:");
      return this.dispatch(Array.prototype.slice.call(e));
    },
    _arraybuffer: function (e) {
      r("arraybuffer:");
      return this.dispatch(new Uint8Array(e));
    },
    _url: function (e) {
      return r("url:" + e.toString());
    },
    _map: function (t) {
      r("map:");
      var n = Array.from(t);
      return this._array(n, e.unorderedSets !== false);
    },
    _set: function (t) {
      r("set:");
      var n = Array.from(t);
      return this._array(n, e.unorderedSets !== false);
    },
    _file: function (e) {
      r("file:");
      return this.dispatch([e.name, e.size, e.type, e.lastModfied]);
    },
    _blob: function () {
      if (e.ignoreUnknown) {
        return r("[blob]");
      }
      throw Error("Hashing Blob objects is currently not supported\n(see https://github.com/puleos/object-hash/issues/26)\nUse \"options.replacer\" or \"options.ignoreUnknown\"\n");
    },
    _domwindow: function () {
      return r("domwindow");
    },
    _bigint: function (e) {
      return r("bigint:" + e.toString());
    },
    _process: function () {
      return r("process");
    },
    _timer: function () {
      return r("timer");
    },
    _pipe: function () {
      return r("pipe");
    },
    _tcp: function () {
      return r("tcp");
    },
    _udp: function () {
      return r("udp");
    },
    _tty: function () {
      return r("tty");
    },
    _statwatcher: function () {
      return r("statwatcher");
    },
    _securecontext: function () {
      return r("securecontext");
    },
    _connection: function () {
      return r("connection");
    },
    _zlib: function () {
      return r("zlib");
    },
    _context: function () {
      return r("context");
    },
    _nodescript: function () {
      return r("nodescript");
    },
    _httpparser: function () {
      return r("httpparser");
    },
    _dataview: function () {
      return r("dataview");
    },
    _signal: function () {
      return r("signal");
    },
    _fsevent: function () {
      return r("fsevent");
    },
    _tlswrap: function () {
      return r("tlswrap");
    }
  };
}
function u() {
  return {
    buf: "",
    write: function (e) {
      this.buf += e;
    },
    end: function (e) {
      this.buf += e;
    },
    read: function () {
      return this.buf;
    }
  };
}
exports.writeToStream = function (e, t, n) {
  if (n === undefined) {
    n = t;
    t = {};
  }
  return c(t = a(e, t), n).dispatch(e);
};