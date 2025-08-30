const r = require("./71017.js");
const i = process.platform === "win32";
const {
  REGEX_BACKSLASH: s,
  REGEX_REMOVE_BACKSLASH: o,
  REGEX_SPECIAL_CHARS: a,
  REGEX_SPECIAL_CHARS_GLOBAL: l
} = require("./61006.js");
exports.isObject = e => e !== null && typeof e == "object" && !Array.isArray(e);
exports.hasRegexChars = e => a.test(e);
exports.isRegexChar = e => e.length === 1 && exports.hasRegexChars(e);
exports.escapeRegex = e => e.replace(l, "\\$1");
exports.toPosixSlashes = e => e.replace(s, "/");
exports.removeBackslashes = e => e.replace(o, e => e === "\\" ? "" : e);
exports.supportsLookbehinds = () => {
  const e = process.version.slice(1).split(".").map(Number);
  return e.length === 3 && e[0] >= 9 || e[0] === 8 && e[1] >= 10;
};
exports.isWindows = e => e && typeof e.windows == "boolean" ? e.windows : i === true || r.sep === "\\";
exports.escapeLast = (e, n, r) => {
  const i = e.lastIndexOf(n, r);
  if (i === -1) {
    return e;
  } else if (e[i - 1] === "\\") {
    return exports.escapeLast(e, n, i - 1);
  } else {
    return `${e.slice(0, i)}\\${e.slice(i)}`;
  }
};
exports.removePrefix = (e, t = {}) => {
  let n = e;
  if (n.startsWith("./")) {
    n = n.slice(2);
    t.prefix = "./";
  }
  return n;
};
exports.wrapOutput = (e, t = {}, n = {}) => {
  let r = `${n.contains ? "" : "^"}(?:${e})${n.contains ? "" : "$"}`;
  if (t.negated === true) {
    r = `(?:^(?!${r}).*$)`;
  }
  return r;
};