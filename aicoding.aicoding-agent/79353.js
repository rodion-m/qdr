module.exports = function (e) {
  var t = ["underline", "inverse", "grey", "yellow", "red", "green", "blue", "white", "cyan", "magenta", "brightYellow", "brightRed", "brightGreen", "brightBlue", "brightWhite", "brightCyan", "brightMagenta"];
  return function (n, r, i) {
    if (n === " ") {
      return n;
    } else {
      return e[t[Math.round(Math.random() * (t.length - 2))]](n);
    }
  };
};