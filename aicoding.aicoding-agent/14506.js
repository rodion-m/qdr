Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getNonce = function () {
  let e = "";
  for (let t = 0; t < 32; t++) {
    e += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(Math.floor(Math.random() * 62));
  }
  return e;
};