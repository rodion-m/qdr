const t = Symbol("kDone");
const n = Symbol("kRun");
module.exports = class {
  constructor(e) {
    this[t] = () => {
      this.pending--;
      this[n]();
    };
    this.concurrency = e || Infinity;
    this.jobs = [];
    this.pending = 0;
  }
  add(e) {
    this.jobs.push(e);
    this[n]();
  }
  [n]() {
    if (this.pending !== this.concurrency && this.jobs.length) {
      const e = this.jobs.shift();
      this.pending++;
      e(this[t]);
    }
  }
};