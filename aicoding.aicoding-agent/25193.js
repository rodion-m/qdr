const {
  Writable: r
} = require("./70514.js");
module.exports = class extends r {
  constructor(e) {
    super({
      objectMode: true
    });
    if (!e) {
      throw new Error("ExceptionStream requires a TransportStream instance.");
    }
    this.handleExceptions = true;
    this.transport = e;
  }
  _write(e, t, n) {
    if (e.exception) {
      return this.transport.log(e, n);
    } else {
      n();
      return true;
    }
  }
};