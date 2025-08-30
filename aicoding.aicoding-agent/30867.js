(function (e) {
  "use strict";

  var t = {
    1: "١",
    2: "٢",
    3: "٣",
    4: "٤",
    5: "٥",
    6: "٦",
    7: "٧",
    8: "٨",
    9: "٩",
    0: "٠"
  };
  var n = {
    "١": "1",
    "٢": "2",
    "٣": "3",
    "٤": "4",
    "٥": "5",
    "٦": "6",
    "٧": "7",
    "٨": "8",
    "٩": "9",
    "٠": "0"
  };
  function r(e) {
    if (e === 0) {
      return 0;
    } else if (e === 1) {
      return 1;
    } else if (e === 2) {
      return 2;
    } else if (e % 100 >= 3 && e % 100 <= 10) {
      return 3;
    } else if (e % 100 >= 11) {
      return 4;
    } else {
      return 5;
    }
  }
  var i = {
    s: ["أقل من ثانية", "ثانية واحدة", ["ثانيتان", "ثانيتين"], "%d ثوان", "%d ثانية", "%d ثانية"],
    m: ["أقل من دقيقة", "دقيقة واحدة", ["دقيقتان", "دقيقتين"], "%d دقائق", "%d دقيقة", "%d دقيقة"],
    h: ["أقل من ساعة", "ساعة واحدة", ["ساعتان", "ساعتين"], "%d ساعات", "%d ساعة", "%d ساعة"],
    d: ["أقل من يوم", "يوم واحد", ["يومان", "يومين"], "%d أيام", "%d يومًا", "%d يوم"],
    M: ["أقل من شهر", "شهر واحد", ["شهران", "شهرين"], "%d أشهر", "%d شهرا", "%d شهر"],
    y: ["أقل من عام", "عام واحد", ["عامان", "عامين"], "%d أعوام", "%d عامًا", "%d عام"]
  };
  function s(e) {
    return function (t, n, s, o) {
      var a = r(t);
      var l = i[e][r(t)];
      if (a === 2) {
        l = l[n ? 0 : 1];
      }
      return l.replace(/%d/i, t);
    };
  }
  var o = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  e.defineLocale("ar", {
    months: o,
    monthsShort: o,
    weekdays: "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
    weekdaysShort: "أحد_إثنين_ثلاثاء_أربعاء_خميس_جمعة_سبت".split("_"),
    weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
    weekdaysParseExact: true,
    longDateFormat: {
      LT: "HH:mm",
      LTS: "HH:mm:ss",
      L: "D/‏M/‏YYYY",
      LL: "D MMMM YYYY",
      LLL: "D MMMM YYYY HH:mm",
      LLLL: "dddd D MMMM YYYY HH:mm"
    },
    meridiemParse: /ص|م/,
    isPM: function (e) {
      return e === "م";
    },
    meridiem: function (e, t, n) {
      if (e < 12) {
        return "ص";
      } else {
        return "م";
      }
    },
    calendar: {
      sameDay: "[اليوم عند الساعة] LT",
      nextDay: "[غدًا عند الساعة] LT",
      nextWeek: "dddd [عند الساعة] LT",
      lastDay: "[أمس عند الساعة] LT",
      lastWeek: "dddd [عند الساعة] LT",
      sameElse: "L"
    },
    relativeTime: {
      future: "بعد %s",
      past: "منذ %s",
      s: s("s"),
      ss: s("s"),
      m: s("m"),
      mm: s("m"),
      h: s("h"),
      hh: s("h"),
      d: s("d"),
      dd: s("d"),
      M: s("M"),
      MM: s("M"),
      y: s("y"),
      yy: s("y")
    },
    preparse: function (e) {
      return e.replace(/[١٢٣٤٥٦٧٨٩٠]/g, function (e) {
        return n[e];
      }).replace(/،/g, ",");
    },
    postformat: function (e) {
      return e.replace(/\d/g, function (e) {
        return t[e];
      }).replace(/,/g, "،");
    },
    week: {
      dow: 6,
      doy: 12
    }
  });
})(require("./30381.js"));