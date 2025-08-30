const {
  Writable: r
} = require("./70514.js");
module.exports = class extends r {
  constructor(e) {
    super({
      objectMode: true
    });
    if (!e) {
      throw new Error("RejectionStream requires a TransportStream instance.");
    }
    this.handleRejections = true;
    this.transport = e;
  }
  _write(e, t, n) {
    if (e.rejection) {
      return this.transport.log(e, n);
    } else {
      n();
      return true;
    }
  }
};