module.exports = {
  mask: (e, t, n, r, i) => {
    for (var s = 0; s < i; s++) {
      n[r + s] = e[s] ^ t[s & 3];
    }
  },
  unmask: (e, t) => {
    const n = e.length;
    for (var r = 0; r < n; r++) {
      e[r] ^= t[r & 3];
    }
  }
};