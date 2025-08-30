module.exports = function (e, t) {
  var n = (t = t || process.argv || []).indexOf("--");
  var r = /^-{1,2}/.test(e) ? "" : "--";
  var i = t.indexOf(r + e);
  return i !== -1 && (n === -1 || i < n);
};