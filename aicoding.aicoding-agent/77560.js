const r = require("./79235.js");
const i = require("./57824.js");
module.exports = r(e => {
  const t = +new Date();
  this.diff = t - (this.prevTime || t);
  this.prevTime = t;
  e.ms = `+${i(this.diff)}`;
  return e;
});