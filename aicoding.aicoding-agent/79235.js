class t extends Error {
  constructor(e) {
    super(`Format functions must be synchronous taking a two arguments: (info, opts)\nFound: ${e.toString().split("\n")[0]}\n`);
    Error.captureStackTrace(this, t);
  }
}
module.exports = e => {
  if (e.length > 2) {
    throw new t(e);
  }
  function n(e = {}) {
    this.options = e;
  }
  function r(e) {
    return new n(e);
  }
  n.prototype.transform = e;
  r.Format = n;
  return r;
};