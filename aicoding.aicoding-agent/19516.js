const r = require;
if (typeof r.addon == "function") {
  module.exports = r.addon.bind(r);
} else {
  module.exports = require("./7524.js");
}