var r = /d{1,4}|M{1,4}|YY(?:YY)?|S{1,3}|Do|ZZ|Z|([HhMsDm])\1?|[aA]|"[^"]*"|'[^']*'/g;
var i = "\\d\\d?";
var s = "\\d\\d";
var o = "[^\\s]+";
var a = /\[([^]*?)\]/gm;
function l(e, t) {
  var n = [];
  for (var r = 0, i = e.length; r < i; r++) {
    n.push(e[r].substr(0, t));
  }
  return n;
}
function c(e) {
  return function (t, n) {
    var r = n[e].map(function (e) {
      return e.toLowerCase();
    });
    var i = r.indexOf(t.toLowerCase());
    if (i > -1) {
      return i;
    } else {
      return null;
    }
  };
}
export function assign(e) {
  var t = [];
  for (var n = 1; n < arguments.length; n++) {
    t[n - 1] = arguments[n];
  }
  for (var r = 0, i = t; r < i.length; r++) {
    var s = i[r];
    for (var o in s) {
      e[o] = s[o];
    }
  }
  return e;
}
var d = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var _ = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var h = l(_, 3);
export var defaultI18n = {
  dayNamesShort: l(d, 3),
  dayNames: d,
  monthNamesShort: h,
  monthNames: _,
  amPm: ["am", "pm"],
  DoFn: function (e) {
    return e + ["th", "st", "nd", "rd"][e % 10 > 3 ? 0 : (e - e % 10 != 10 ? 1 : 0) * e % 10];
  }
};
var p = assign({}, defaultI18n);
export function setGlobalDateI18n(e) {
  return p = assign(p, e);
}
function g(e) {
  return e.replace(/[|\\{()[^$+*?.-]/g, "\\$&");
}
function y(e, t = 2) {
  e = String(e);
  while (e.length < t) {
    e = "0" + e;
  }
  return e;
}
var b = {
  D: function (e) {
    return String(e.getDate());
  },
  DD: function (e) {
    return y(e.getDate());
  },
  Do: function (e, t) {
    return t.DoFn(e.getDate());
  },
  d: function (e) {
    return String(e.getDay());
  },
  dd: function (e) {
    return y(e.getDay());
  },
  ddd: function (e, t) {
    return t.dayNamesShort[e.getDay()];
  },
  dddd: function (e, t) {
    return t.dayNames[e.getDay()];
  },
  M: function (e) {
    return String(e.getMonth() + 1);
  },
  MM: function (e) {
    return y(e.getMonth() + 1);
  },
  MMM: function (e, t) {
    return t.monthNamesShort[e.getMonth()];
  },
  MMMM: function (e, t) {
    return t.monthNames[e.getMonth()];
  },
  YY: function (e) {
    return y(String(e.getFullYear()), 4).substr(2);
  },
  YYYY: function (e) {
    return y(e.getFullYear(), 4);
  },
  h: function (e) {
    return String(e.getHours() % 12 || 12);
  },
  hh: function (e) {
    return y(e.getHours() % 12 || 12);
  },
  H: function (e) {
    return String(e.getHours());
  },
  HH: function (e) {
    return y(e.getHours());
  },
  m: function (e) {
    return String(e.getMinutes());
  },
  mm: function (e) {
    return y(e.getMinutes());
  },
  s: function (e) {
    return String(e.getSeconds());
  },
  ss: function (e) {
    return y(e.getSeconds());
  },
  S: function (e) {
    return String(Math.round(e.getMilliseconds() / 100));
  },
  SS: function (e) {
    return y(Math.round(e.getMilliseconds() / 10), 2);
  },
  SSS: function (e) {
    return y(e.getMilliseconds(), 3);
  },
  a: function (e, t) {
    if (e.getHours() < 12) {
      return t.amPm[0];
    } else {
      return t.amPm[1];
    }
  },
  A: function (e, t) {
    if (e.getHours() < 12) {
      return t.amPm[0].toUpperCase();
    } else {
      return t.amPm[1].toUpperCase();
    }
  },
  ZZ: function (e) {
    var t = e.getTimezoneOffset();
    return (t > 0 ? "-" : "+") + y(Math.floor(Math.abs(t) / 60) * 100 + Math.abs(t) % 60, 4);
  },
  Z: function (e) {
    var t = e.getTimezoneOffset();
    return (t > 0 ? "-" : "+") + y(Math.floor(Math.abs(t) / 60), 2) + ":" + y(Math.abs(t) % 60, 2);
  }
};
function w(e) {
  return +e - 1;
}
var T = [null, i];
var E = [null, o];
var M = ["isPm", o, function (e, t) {
  var n = e.toLowerCase();
  if (n === t.amPm[0]) {
    return 0;
  } else if (n === t.amPm[1]) {
    return 1;
  } else {
    return null;
  }
}];
var v = ["timezoneOffset", "[^\\s]*?[\\+\\-]\\d\\d:?\\d\\d|[^\\s]*?Z?", function (e) {
  var t = (e + "").match(/([+-]|\d\d)/gi);
  if (t) {
    var n = +t[1] * 60 + parseInt(t[2], 10);
    if (t[0] === "+") {
      return n;
    } else {
      return -n;
    }
  }
  return 0;
}];
var S = {
  D: ["day", i],
  DD: ["day", s],
  Do: ["day", i + o, function (e) {
    return parseInt(e, 10);
  }],
  M: ["month", i, w],
  MM: ["month", s, w],
  YY: ["year", s, function (e) {
    var t = +("" + new Date().getFullYear()).substr(0, 2);
    return +("" + (+e > 68 ? t - 1 : t) + e);
  }],
  h: ["hour", i, undefined, "isPm"],
  hh: ["hour", s, undefined, "isPm"],
  H: ["hour", i],
  HH: ["hour", s],
  m: ["minute", i],
  mm: ["minute", s],
  s: ["second", i],
  ss: ["second", s],
  YYYY: ["year", "\\d{4}"],
  S: ["millisecond", "\\d", function (e) {
    return +e * 100;
  }],
  SS: ["millisecond", s, function (e) {
    return +e * 10;
  }],
  SSS: ["millisecond", "\\d{3}"],
  d: T,
  dd: T,
  ddd: E,
  dddd: E,
  MMM: ["month", o, c("monthNamesShort")],
  MMMM: ["month", o, c("monthNames")],
  a: M,
  A: M,
  ZZ: v,
  Z: v
};
var C = {
  default: "ddd MMM DD YYYY HH:mm:ss",
  shortDate: "M/D/YY",
  mediumDate: "MMM D, YYYY",
  longDate: "MMMM D, YYYY",
  fullDate: "dddd, MMMM D, YYYY",
  isoDate: "YYYY-MM-DD",
  isoDateTime: "YYYY-MM-DDTHH:mm:ssZ",
  shortTime: "HH:mm",
  mediumTime: "HH:mm:ss",
  longTime: "HH:mm:ss.SSS"
};
export function setGlobalDateMasks(e) {
  return assign(C, e);
}
export function format(e, t = C.default, n = {}) {
  if (typeof e == "number") {
    e = new Date(e);
  }
  if (Object.prototype.toString.call(e) !== "[object Date]" || isNaN(e.getTime())) {
    throw new Error("Invalid Date pass to format");
  }
  t = C[t] || t;
  var i = [];
  t = t.replace(a, function (e, t) {
    i.push(t);
    return "@@@";
  });
  var s = assign(assign({}, p), n);
  return (t = t.replace(r, function (t) {
    return b[t](e, s);
  })).replace(/@@@/g, function () {
    return i.shift();
  });
}
export function parse(e, t, n = {}) {
  if (typeof t != "string") {
    throw new Error("Invalid format in fecha parse");
  }
  t = C[t] || t;
  if (e.length > 1000) {
    return null;
  }
  var i = {
    year: new Date().getFullYear(),
    month: 0,
    day: 1,
    hour: 0,
    minute: 0,
    second: 0,
    millisecond: 0,
    isPm: null,
    timezoneOffset: null
  };
  var s = [];
  var o = [];
  var l = t.replace(a, function (e, t) {
    o.push(g(t));
    return "@@@";
  });
  var c = {};
  var d = {};
  l = g(l).replace(r, function (e) {
    var t = S[e];
    var n = t[0];
    var r = t[1];
    var i = t[3];
    if (c[n]) {
      throw new Error("Invalid format. " + n + " specified twice in format");
    }
    c[n] = true;
    if (i) {
      d[i] = true;
    }
    s.push(t);
    return "(" + r + ")";
  });
  Object.keys(d).forEach(function (e) {
    if (!c[e]) {
      throw new Error("Invalid format. " + e + " is required in specified format");
    }
  });
  l = l.replace(/@@@/g, function () {
    return o.shift();
  });
  var _ = e.match(new RegExp(l, "i"));
  if (!_) {
    return null;
  }
  var h;
  var f = assign(assign({}, p), n);
  for (var m = 1; m < _.length; m++) {
    var y = s[m - 1];
    var b = y[0];
    var w = y[2];
    var T = w ? w(_[m], f) : +_[m];
    if (T == null) {
      return null;
    }
    i[b] = T;
  }
  if (i.isPm === 1 && i.hour != null && +i.hour !== 12) {
    i.hour = +i.hour + 12;
  } else if (i.isPm === 0 && +i.hour === 12) {
    i.hour = 0;
  }
  if (i.timezoneOffset == null) {
    h = new Date(i.year, i.month, i.day, i.hour, i.minute, i.second, i.millisecond);
    var E = [["month", "getMonth"], ["day", "getDate"], ["hour", "getHours"], ["minute", "getMinutes"], ["second", "getSeconds"]];
    for (var M = (m = 0, E.length); m < M; m++) {
      if (c[E[m][0]] && i[E[m][0]] !== h[E[m][1]]()) {
        return null;
      }
    }
  } else {
    h = new Date(Date.UTC(i.year, i.month, i.day, i.hour, i.minute - i.timezoneOffset, i.second, i.millisecond));
    if (i.month > 11 || i.month < 0 || i.day > 31 || i.day < 1 || i.hour > 23 || i.hour < 0 || i.minute > 59 || i.minute < 0 || i.second > 59 || i.second < 0) {
      return null;
    }
  }
  return h;
}
export default {
  format: format,
  parse: parse,
  defaultI18n: defaultI18n,
  setGlobalDateI18n: setGlobalDateI18n,
  setGlobalDateMasks: setGlobalDateMasks
};