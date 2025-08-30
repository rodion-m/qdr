const r = require("./60562.js");
const {
  configs: i
} = require("./15396.js");
exports.cli = r.levels(i.cli);
exports.npm = r.levels(i.npm);
exports.syslog = r.levels(i.syslog);
exports.addColors = r.levels;