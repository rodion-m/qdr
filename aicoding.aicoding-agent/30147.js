let n;
function r() {
  if (n === undefined) {
    throw new Error("No runtime abstraction layer installed");
  }
  return n;
}
Object.defineProperty(exports, "__esModule", {
  value: true
});
(function (e) {
  e.install = function (e) {
    if (e === undefined) {
      throw new Error("No runtime abstraction layer provided");
    }
    n = e;
  };
})(r ||= {});
exports.default = r;