module.exports = class {
  constructor(e) {
    const t = require("./9848.js");
    if (typeof e != "object" || Array.isArray(e) || !(e instanceof t)) {
      throw new Error("Logger is required for profiling");
    }
    this.logger = e;
    this.start = Date.now();
  }
  done(...e) {
    if (typeof e[e.length - 1] == "function") {
      console.warn("Callback function no longer supported as of winston@3.0.0");
      e.pop();
    }
    const t = typeof e[e.length - 1] == "object" ? e.pop() : {};
    t.level = t.level || "info";
    t.durationMs = Date.now() - this.start;
    return this.logger.write(t);
  }
};