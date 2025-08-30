function n(e, t) {
  this.encoder = e;
  this.addBOM = true;
}
function r(e, t) {
  this.decoder = e;
  this.pass = false;
  this.options = t || {};
}
exports.PrependBOM = n;
n.prototype.write = function (e) {
  if (this.addBOM) {
    e = "﻿" + e;
    this.addBOM = false;
  }
  return this.encoder.write(e);
};
n.prototype.end = function () {
  return this.encoder.end();
};
exports.StripBOM = r;
r.prototype.write = function (e) {
  var t = this.decoder.write(e);
  if (!this.pass && !!t) {
    if (t[0] === "﻿") {
      t = t.slice(1);
      if (typeof this.options.stripBOM == "function") {
        this.options.stripBOM();
      }
    }
    this.pass = true;
  }
  return t;
};
r.prototype.end = function () {
  return this.decoder.end();
};