module.exports = function (e) {
  var t = ["red", "yellow", "green", "blue", "magenta"];
  return function (n, r, i) {
    if (n === " ") {
      return n;
    } else {
      return e[t[r++ % t.length]](n);
    }
  };
};