var r;
var i = require("./2399.js").Buffer;
var s = require("./65395.js");
var o = module.exports;
o.encodings = null;
o.defaultCharUnicode = "�";
o.defaultCharSingleByte = "?";
o.encode = function (e, t, n) {
  e = "" + (e || "");
  var r = o.getEncoder(t, n);
  var s = r.write(e);
  var a = r.end();
  if (a && a.length > 0) {
    return i.concat([s, a]);
  } else {
    return s;
  }
};
o.decode = function (e, t, n) {
  if (typeof e == "string") {
    if (!o.skipDecodeWarning) {
      console.error("Iconv-lite warning: decode()-ing strings is deprecated. Refer to https://github.com/ashtuchkin/iconv-lite/wiki/Use-Buffers-when-decoding");
      o.skipDecodeWarning = true;
    }
    e = i.from("" + (e || ""), "binary");
  }
  var r = o.getDecoder(t, n);
  var s = r.write(e);
  var a = r.end();
  if (a) {
    return s + a;
  } else {
    return s;
  }
};
o.encodingExists = function (e) {
  try {
    o.getCodec(e);
    return true;
  } catch (e) {
    return false;
  }
};
o.toEncoding = o.encode;
o.fromEncoding = o.decode;
o._codecDataCache = {};
o.getCodec = function (e) {
  o.encodings ||= require("./46934.js");
  var t = o._canonicalizeEncoding(e);
  var r = {};
  while (true) {
    var i = o._codecDataCache[t];
    if (i) {
      return i;
    }
    var s = o.encodings[t];
    switch (typeof s) {
      case "string":
        t = s;
        break;
      case "object":
        for (var a in s) {
          r[a] = s[a];
        }
        r.encodingName ||= t;
        t = s.type;
        break;
      case "function":
        r.encodingName ||= t;
        i = new s(r, o);
        o._codecDataCache[r.encodingName] = i;
        return i;
      default:
        throw new Error("Encoding not recognized: '" + e + "' (searched as: '" + t + "')");
    }
  }
};
o._canonicalizeEncoding = function (e) {
  return ("" + e).toLowerCase().replace(/:\d{4}$|[^0-9a-z]/g, "");
};
o.getEncoder = function (e, t) {
  var n = o.getCodec(e);
  var r = new n.encoder(t, n);
  if (n.bomAware && t && t.addBOM) {
    r = new s.PrependBOM(r, t);
  }
  return r;
};
o.getDecoder = function (e, t) {
  var n = o.getCodec(e);
  var r = new n.decoder(t, n);
  if (!!n.bomAware && (!t || t.stripBOM !== false)) {
    r = new s.StripBOM(r, t);
  }
  return r;
};
o.enableStreamingAPI = function (e) {
  if (!o.supportsStreams) {
    var t = require("./38044.js")(e);
    o.IconvLiteEncoderStream = t.IconvLiteEncoderStream;
    o.IconvLiteDecoderStream = t.IconvLiteDecoderStream;
    o.encodeStream = function (e, t) {
      return new o.IconvLiteEncoderStream(o.getEncoder(e, t), t);
    };
    o.decodeStream = function (e, t) {
      return new o.IconvLiteDecoderStream(o.getDecoder(e, t), t);
    };
    o.supportsStreams = true;
  }
};
try {
  r = require("./12781.js");
} catch (e) {}
if (r && r.Transform) {
  o.enableStreamingAPI(r);
} else {
  o.encodeStream = o.decodeStream = function () {
    throw new Error("iconv-lite Streaming API is not enabled. Use iconv.enableStreamingAPI(require('stream')); to enable it.");
  };
}