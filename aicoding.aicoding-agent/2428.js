module.exports = function (e) {
  if (typeof e != "string" || e === "") {
    return false;
  }
  for (var t; t = /(\\).|([@?!+*]\(.*\))/g.exec(e);) {
    if (t[2]) {
      return true;
    }
    e = e.slice(t.index + t[0].length);
  }
  return false;
};