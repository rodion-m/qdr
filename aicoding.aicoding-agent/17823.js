const {
  Colorizer: r
} = require("./98580.js");
module.exports = e => {
  r.addColors(e.colors || e);
  return e;
};