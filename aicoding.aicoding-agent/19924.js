module.exports = function (e) {
  if (typeof e == "number") {
    return e - e === 0;
  } else {
    return typeof e == "string" && e.trim() !== "" && (Number.isFinite ? Number.isFinite(+e) : isFinite(+e));
  }
};