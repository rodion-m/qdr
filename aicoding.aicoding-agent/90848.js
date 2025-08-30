module.exports = function (e) {
  return function (t, n, r) {
    if (n % 2 == 0) {
      return t;
    } else {
      return e.inverse(t);
    }
  };
};