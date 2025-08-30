var r = require("./12781.js");
if (process.env.READABLE_STREAM === "disable" && r) {
  module.exports = r.Readable;
  Object.assign(module.exports, r);
  module.exports.Stream = r;
} else {
  (exports = module.exports = require("./93680.js")).Stream = r || exports;
  exports.Readable = exports;
  exports.Writable = require("./13450.js");
  exports.Duplex = require("./46068.js");
  exports.Transform = require("./84791.js");
  exports.PassThrough = require("./19812.js");
  exports.finished = require("./96706.js");
  exports.pipeline = require("./33967.js");
}