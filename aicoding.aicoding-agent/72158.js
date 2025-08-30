const r = require("./22037.js");
const {
  LEVEL: i,
  MESSAGE: s
} = require("./15396.js");
const o = require("./71037.js");
module.exports = class extends o {
  constructor(e = {}) {
    super(e);
    this.name = e.name || "console";
    this.stderrLevels = this._stringArrayToSet(e.stderrLevels);
    this.consoleWarnLevels = this._stringArrayToSet(e.consoleWarnLevels);
    this.eol = typeof e.eol == "string" ? e.eol : r.EOL;
    this.forceConsole = e.forceConsole || false;
    this._consoleLog = console.log.bind(console);
    this._consoleWarn = console.warn.bind(console);
    this._consoleError = console.error.bind(console);
    this.setMaxListeners(30);
  }
  log(e, t) {
    setImmediate(() => this.emit("logged", e));
    if (this.stderrLevels[e[i]]) {
      if (console._stderr && !this.forceConsole) {
        console._stderr.write(`${e[s]}${this.eol}`);
      } else {
        this._consoleError(e[s]);
      }
      if (t) {
        t();
      }
      return;
    } else if (this.consoleWarnLevels[e[i]]) {
      if (console._stderr && !this.forceConsole) {
        console._stderr.write(`${e[s]}${this.eol}`);
      } else {
        this._consoleWarn(e[s]);
      }
      if (t) {
        t();
      }
      return;
    } else {
      if (console._stdout && !this.forceConsole) {
        console._stdout.write(`${e[s]}${this.eol}`);
      } else {
        this._consoleLog(e[s]);
      }
      if (t) {
        t();
      }
      return;
    }
  }
  _stringArrayToSet(e, t) {
    if (!e) {
      return {};
    }
    t = t || "Cannot make set from type other than Array of string elements";
    if (!Array.isArray(e)) {
      throw new Error(t);
    }
    return e.reduce((e, n) => {
      if (typeof n != "string") {
        throw new Error(t);
      }
      e[n] = true;
      return e;
    }, {});
  }
};