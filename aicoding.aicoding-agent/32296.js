var t = Object.prototype.toString;
module.exports = function (e) {
  if (typeof e.displayName == "string" && e.constructor.name) {
    return e.displayName;
  }
  if (typeof e.name == "string" && e.name) {
    return e.name;
  }
  if (typeof e == "object" && e.constructor && typeof e.constructor.name == "string") {
    return e.constructor.name;
  }
  var n = e.toString();
  var r = t.call(e).slice(8, -1);
  return (n = r === "Function" ? n.substring(n.indexOf("(") + 1, n.indexOf(")")) : r) || "anonymous";
};