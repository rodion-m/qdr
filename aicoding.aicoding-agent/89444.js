(function (e) {
  "use strict";

  var t = "pagh_wa’_cha’_wej_loS_vagh_jav_Soch_chorgh_Hut".split("_");
  function n(e, n, r, i) {
    var s = function (e) {
      var n = Math.floor(e % 1000 / 100);
      var r = Math.floor(e % 100 / 10);
      var i = e % 10;
      var s = "";
      if (n > 0) {
        s += t[n] + "vatlh";
      }
      if (r > 0) {
        s += (s !== "" ? " " : "") + t[r] + "maH";
      }
      if (i > 0) {
        s += (s !== "" ? " " : "") + t[i];
      }
      if (s === "") {
        return "pagh";
      } else {
        return s;
      }
    }(e);
    switch (r) {
      case "ss":
        return s + " lup";
      case "mm":
        return s + " tup";
      case "hh":
        return s + " rep";
      case "dd":
        return s + " jaj";
      case "MM":
        return s + " jar";
      case "yy":
        return s + " DIS";
    }
  }
  e.defineLocale("tlh", {
    months: "tera’ jar wa’_tera’ jar cha’_tera’ jar wej_tera’ jar loS_tera’ jar vagh_tera’ jar jav_tera’ jar Soch_tera’ jar chorgh_tera’ jar Hut_tera’ jar wa’maH_tera’ jar wa’maH wa’_tera’ jar wa’maH cha’".split("_"),
    monthsShort: "jar wa’_jar cha’_jar wej_jar loS_jar vagh_jar jav_jar Soch_jar chorgh_jar Hut_jar wa’maH_jar wa’maH wa’_jar wa’maH cha’".split("_"),
    monthsParseExact: true,
    weekdays: "lojmItjaj_DaSjaj_povjaj_ghItlhjaj_loghjaj_buqjaj_ghInjaj".split("_"),
    weekdaysShort: "lojmItjaj_DaSjaj_povjaj_ghItlhjaj_loghjaj_buqjaj_ghInjaj".split("_"),
    weekdaysMin: "lojmItjaj_DaSjaj_povjaj_ghItlhjaj_loghjaj_buqjaj_ghInjaj".split("_"),
    longDateFormat: {
      LT: "HH:mm",
      LTS: "HH:mm:ss",
      L: "DD.MM.YYYY",
      LL: "D MMMM YYYY",
      LLL: "D MMMM YYYY HH:mm",
      LLLL: "dddd, D MMMM YYYY HH:mm"
    },
    calendar: {
      sameDay: "[DaHjaj] LT",
      nextDay: "[wa’leS] LT",
      nextWeek: "LLL",
      lastDay: "[wa’Hu’] LT",
      lastWeek: "LLL",
      sameElse: "L"
    },
    relativeTime: {
      future: function (e) {
        var t = e;
        if (e.indexOf("jaj") !== -1) {
          return t.slice(0, -3) + "leS";
        } else if (e.indexOf("jar") !== -1) {
          return t.slice(0, -3) + "waQ";
        } else if (e.indexOf("DIS") !== -1) {
          return t.slice(0, -3) + "nem";
        } else {
          return t + " pIq";
        }
      },
      past: function (e) {
        var t = e;
        if (e.indexOf("jaj") !== -1) {
          return t.slice(0, -3) + "Hu’";
        } else if (e.indexOf("jar") !== -1) {
          return t.slice(0, -3) + "wen";
        } else if (e.indexOf("DIS") !== -1) {
          return t.slice(0, -3) + "ben";
        } else {
          return t + " ret";
        }
      },
      s: "puS lup",
      ss: n,
      m: "wa’ tup",
      mm: n,
      h: "wa’ rep",
      hh: n,
      d: "wa’ jaj",
      dd: n,
      M: "wa’ jar",
      MM: n,
      y: "wa’ DIS",
      yy: n
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: "%d.",
    week: {
      dow: 1,
      doy: 4
    }
  });
})(require("./30381.js"));