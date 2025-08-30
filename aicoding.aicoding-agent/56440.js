(function (e) {
  "use strict";

  var t = {
    1: "1",
    2: "2",
    3: "3",
    4: "4",
    5: "5",
    6: "6",
    7: "7",
    8: "8",
    9: "9",
    0: "0"
  };
  function n(e) {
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
  var r = {
    s: ["أقل من ثانية", "ثانية واحدة", ["ثانيتان", "ثانيتين"], "%d ثوان", "%d ثانية", "%d ثانية"],
    m: ["أقل من دقيقة", "دقيقة واحدة", ["دقيقتان", "دقيقتين"], "%d دقائق", "%d دقيقة", "%d دقيقة"],
    h: ["أقل من ساعة", "ساعة واحدة", ["ساعتان", "ساعتين"], "%d ساعات", "%d ساعة", "%d ساعة"],
    d: ["أقل من يوم", "يوم واحد", ["يومان", "يومين"], "%d أيام", "%d يومًا", "%d يوم"],
    M: ["أقل من شهر", "شهر واحد", ["شهران", "شهرين"], "%d أشهر", "%d شهرا", "%d شهر"],
    y: ["أقل من عام", "عام واحد", ["عامان", "عامين"], "%d أعوام", "%d عامًا", "%d عام"]
  };
  function i(e) {
    return function (t, i, s, o) {
      var a = n(t);
      var l = r[e][n(t)];
      if (a === 2) {
        l = l[i ? 0 : 1];
      }
      return l.replace(/%d/i, t);
    };
  }
  var s = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  e.defineLocale("ar-ly", {
    months: s,
    monthsShort: s,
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
      s: i("s"),
      ss: i("s"),
      m: i("m"),
      mm: i("m"),
      h: i("h"),
      hh: i("h"),
      d: i("d"),
      dd: i("d"),
      M: i("M"),
      MM: i("M"),
      y: i("y"),
      yy: i("y")
    },
    preparse: function (e) {
      return e.replace(/،/g, ",");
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