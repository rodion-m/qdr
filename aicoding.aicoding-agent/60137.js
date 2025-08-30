module.exports = function (e) {
  const t = e.length;
  let n = 0;
  while (n < t) {
    if (e[n] & 128) {
      if ((e[n] & 224) == 192) {
        if (n + 1 === t || (e[n + 1] & 192) != 128 || (e[n] & 254) == 192) {
          return false;
        }
        n += 2;
      } else if ((e[n] & 240) == 224) {
        if (n + 2 >= t || (e[n + 1] & 192) != 128 || (e[n + 2] & 192) != 128 || e[n] === 224 && (e[n + 1] & 224) == 128 || e[n] === 237 && (e[n + 1] & 224) == 160) {
          return false;
        }
        n += 3;
      } else {
        if ((e[n] & 248) != 240) {
          return false;
        }
        if (n + 3 >= t || (e[n + 1] & 192) != 128 || (e[n + 2] & 192) != 128 || (e[n + 3] & 192) != 128 || e[n] === 240 && (e[n + 1] & 240) == 128 || e[n] === 244 && e[n + 1] > 143 || e[n] > 244) {
          return false;
        }
        n += 4;
      }
    } else {
      n++;
    }
  }
  return true;
};