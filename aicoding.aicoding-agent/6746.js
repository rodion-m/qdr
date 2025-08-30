const {
  isUtf8: r
} = require("./14300.js");
const {
  hasBlob: i
} = require("./41872.js");
function s(e) {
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
}
module.exports = {
  isBlob: function (e) {
    return i && typeof e == "object" && typeof e.arrayBuffer == "function" && typeof e.type == "string" && typeof e.stream == "function" && (e[Symbol.toStringTag] === "Blob" || e[Symbol.toStringTag] === "File");
  },
  isValidStatusCode: function (e) {
    return e >= 1000 && e <= 1014 && e !== 1004 && e !== 1005 && e !== 1006 || e >= 3000 && e <= 4999;
  },
  isValidUTF8: s,
  tokenChars: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0]
};
if (r) {
  module.exports.isValidUTF8 = function (e) {
    if (e.length < 24) {
      return s(e);
    } else {
      return r(e);
    }
  };
} else if (!process.env.WS_NO_UTF_8_VALIDATE) {
  try {
    const t = require("./70311.js");
    module.exports.isValidUTF8 = function (e) {
      if (e.length < 32) {
        return s(e);
      } else {
        return t(e);
      }
    };
  } catch (e) {}
}